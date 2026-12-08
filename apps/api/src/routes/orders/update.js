import express from 'express'
import PDFDocument from 'pdfkit'
import {
  requireAuth,
  requireRole,
  getRequestTenant,
  getRestaurantIdForRequest,
  getSupplierIdForRequest,
  resolveTenantContext,
  requirePermission,
} from '../../lib/rbac.js'
import { query, withTransaction } from '../../lib/db.js'
import { logger } from '../../lib/logger.js'
import { ValidationError, NotFoundError, sendClientError } from '../../middlewares/errorHandler.js'
import {
  DailyUsageLimitExceededError,
  resolveDailyMeterEnforcementFromSubscription,
  getTenantSubscription,
  getRecommendedPlanNames,
  buildLimitExceededPayload,
  isFeatureEnabled,
} from '../../lib/subscription.js'
import { z } from 'zod'
import { notifyOrderStatusChange } from '../../services/notification.service.js'
import {
  applyBestPromotionToOrder,
  hasActiveSupplierOrderPromotions,
  releasePromotionUsageForOrder,
} from '../../services/promotions.service.js'
import { reverseSupplierLoyaltyRedeemOnOrderCancel } from '../../services/loyalty.service.js'
import {
  applyPromotionByIdToOrder,
  validateCouponForOrder,
} from '../../services/deal-promotions.service.js'
import { writeAuditLog } from '../../lib/audit.js'
import { orderAmendmentsRouter } from '../order-amendments.routes.js'
import { ordersDriverRoutes } from '../orders-driver.routes.js'
import { assignWarehousesToOrder } from '../../services/warehouseRouting.js'
import { syncWarehouseFulfillmentOnOrderStatus } from '../../services/warehouseInventory.js'
import { getEffectiveTenant } from '../../lib/impersonation.js'
import { hasPermission } from '../../lib/permissions.js'
import {
  updateDriverDeliveryStatus,
  getSupplierIdForOrder,
  getActiveDriverAssignment,
} from '../../lib/driver-delivery.js'
import { assertPodPresentWhenRequired, resolveDeliveryPodFlags } from '../../lib/pod-requirement.js'
import {
  resolveProductPricesBatch,
  getDefaultCatalogPricesBatch,
} from '../../services/resolve-product-price.service.js'
import { createRestaurantOrdersInTransaction } from '../../services/restaurant-order-create.service.js'
import {
  assertAndDeductSupplierStock,
  restoreSupplierStockForOrder,
} from '../../services/supplier-inventory.service.js'
import { ordersRouterMutationGuard } from '../../lib/route-permissions.js'
import { releaseOrderFromPlannedRoutes } from '../../services/delivery-routes.service.js'
import { reserveStockForPlacedOrder } from '../../services/supplier-order-stock.service.js'
import { invalidateDispatchCacheForSupplier } from '../../lib/dispatch-cache.js'

import {
  orderCreateSchema,
  supplierOrderCreateSchema,
  deliveryStatusSchema,
  orderUpdateSchema,
  orderListSchema,
  scheduleOrderStatusNotification,
  scheduleOrderPlacedNotification,
  handleOrderDelivery,
  assertOrderReadAccess,
} from './orders.helpers.js'
import { scheduleOrdersCalendarCacheInvalidation } from '../../lib/orders-calendar-cache.js'
import { invalidateDashboardSummaryCache } from '../../services/dashboard-summary.service.js'
import { RelationshipError } from '../../lib/relationship.js'
import { lockAndAssertOrderRelationships } from '../../services/order-relationship-guard.service.js'
import {
  assertValidOrderStatusTransition,
  requiresDriverAssignment,
} from '../../lib/order-status-transitions.js'

/**
 * Reserve stock for an existing order that is being placed (DRAFT -> PLACED).
 * Mirrors the direct-place path (restaurant-order-create.service.js / orders/create.js):
 * same reserveStockForPlacedOrder arguments, inside the caller's transaction, so an
 * insufficient-stock ValidationError rolls the status change back.
 */
async function reserveStockForDraftPlacement(client, order) {
  const { rows: orderItems } = await client.query(
    `SELECT oi.*, p.sku
     FROM order_item oi
     LEFT JOIN product p ON p.id = oi.product_id
     WHERE oi.order_id = $1`,
    [order.id]
  )
  if (!orderItems.length) return null
  const supplierId = orderItems[0].supplier_id
  if (!supplierId) return null

  const { rows: supplierRows } = await client.query(`SELECT * FROM supplier WHERE id = $1`, [
    supplierId,
  ])
  const multiWarehouseActive = await isFeatureEnabled(supplierId, 'SUPPLIER', 'multi_warehouse', {
    dbQuery: (sql, params) => client.query(sql, params),
  })

  return reserveStockForPlacedOrder(client, {
    supplierId,
    supplier: supplierRows[0] || { id: supplierId },
    order: { ...order, restaurant_id: order.restaurant_id },
    orderItems,
    multiWarehouseActive,
    // reserveLegacy: true so the legacy cancel path (reserved_qty decrement) stays symmetric.
    reserveLegacy: true,
    legacyLineItems: orderItems.map((oi) => ({
      productId: oi.product_id,
      quantity: oi.quantity,
      sku: oi.sku,
      reserve: true,
    })),
  })
}

const router = express.Router()

router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params
    logger.info('Order update request', {
      id,
      body: req.body,
      contentType: req.headers['content-type'],
    })
    let updateData
    try {
      updateData = orderUpdateSchema.parse(req.body)
    } catch (validationError) {
      logger.error('Validation error', {
        error: validationError.message,
        errors: validationError.issues?.map((e) => ({ path: e.path, message: e.message })),
      })
      throw validationError
    }

    // Get order
    const { rows: orders } = await query(
      `
      SELECT *, requested_delivery_date::text AS requested_delivery_date FROM customer_order WHERE id = $1
    `,
      [id]
    )

    if (orders.length === 0) {
      throw new NotFoundError('Order not found')
    }

    const order = orders[0]

    if (updateData.delivery_status) {
      if (!hasPermission(req.tenantContext?.permissions ?? [], 'FULFILLMENT_MANAGE')) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Missing permission: FULFILLMENT_MANAGE',
          },
          requestId: req.requestId,
        })
      }
      const supplierId = (await getSupplierIdForRequest(req)) || (await getSupplierIdForOrder(id))
      if (!supplierId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Supplier not found' },
          requestId: req.requestId,
        })
      }
      const assignment = await updateDriverDeliveryStatus({
        orderId: id,
        supplierId,
        status: updateData.delivery_status,
        notes: updateData.notes,
        failureReason: updateData.failure_reason,
        actorUserId: req.userData.id,
      })
      const { rows: refreshed } = await query(
        `SELECT *, requested_delivery_date::text AS requested_delivery_date FROM customer_order WHERE id = $1`,
        [id]
      )
      const { podRequired, hasPod } = await resolveDeliveryPodFlags({
        supplierId,
        orderId: id,
        deliveryStatus: updateData.delivery_status,
        driverAssignmentId: assignment?.id ?? null,
      })
      return res.json({
        ok: true,
        data: {
          order: refreshed[0],
          assignment,
          podRequired,
          hasPod,
        },
        error: null,
        requestId: req.requestId,
      })
    }

    // Get supplier_id from order items (first item's supplier)
    const { rows: firstItem } = await query(
      `
      SELECT supplier_id FROM order_item WHERE order_id = $1 LIMIT 1
    `,
      [id]
    )

    const supplier_id = firstItem.length > 0 ? firstItem[0].supplier_id : null

    // Add supplier_id to order object for notification logic
    order.supplier_id = supplier_id

    if (
      requiresDriverAssignment(updateData.status) &&
      String(order.requested_delivery_method || '').toUpperCase() !== 'PICKUP'
    ) {
      const assignment = await getActiveDriverAssignment(id)
      if (!assignment) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: {
            name: 'DRIVER_REQUIRED',
            message: 'Assign a driver before marking this order shipped or delivered.',
          },
          requestId: req.requestId,
        })
      }
    }
    if (req.userData.role === 'RESTAURANT') {
      // Restaurants can only cancel their own orders
      if (updateData.status && updateData.status !== 'CANCELLED') {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Restaurants can only cancel orders',
          },
          requestId: req.requestId,
        })
      }

      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId || restaurantId !== order.restaurant_id) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Access denied',
          },
          requestId: req.requestId,
        })
      }
    } else if (req.userData.role === 'SUPPLIER') {
      const supplierPerms = req.tenantContext?.permissions ?? []
      const supplierId = await getSupplierIdForRequest(req)
      if (!supplierId || supplierId !== supplier_id) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Access denied',
          },
          requestId: req.requestId,
        })
      }

      if (updateData.status === 'CANCELLED') {
        if (!hasPermission(supplierPerms, 'ORDERS_MANAGE')) {
          return res.status(403).json({
            ok: false,
            data: null,
            error: {
              name: 'FORBIDDEN',
              message: 'Missing permission: ORDERS_MANAGE',
            },
            requestId: req.requestId,
          })
        }
        const declineReason = (updateData.decline_reason || updateData.cancel_reason || '').trim()
        if (declineReason.length < 3) {
          return res.status(400).json({
            ok: false,
            data: null,
            error: {
              name: 'DECLINE_REASON_REQUIRED',
              message: 'A reason is required when declining an order (at least 3 characters).',
            },
            requestId: req.requestId,
          })
        }
        updateData.cancel_reason = declineReason
      } else if (!hasPermission(supplierPerms, 'ORDERS_EDIT')) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Missing permission: ORDERS_EDIT',
          },
          requestId: req.requestId,
        })
      } else if (
        updateData.status &&
        !['ACKNOWLEDGED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'COMPLETED'].includes(
          updateData.status
        )
      ) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Suppliers can only confirm, fulfill, deliver, or decline orders',
          },
          requestId: req.requestId,
        })
      }

      // Legacy COMPLETED → DELIVERED only (inventory applies on receiving)
      if (updateData.status === 'COMPLETED') {
        try {
          assertValidOrderStatusTransition({
            role: req.userData.role,
            from: order.status,
            to: 'DELIVERED',
            legacyCompleted: true,
          })
        } catch (transitionError) {
          if (transitionError instanceof ValidationError) {
            return res.status(400).json({
              ok: false,
              data: null,
              error: {
                name: 'VALIDATION_ERROR',
                message: transitionError.message,
              },
              requestId: req.requestId,
            })
          }
          throw transitionError
        }
        return await handleOrderDelivery(id, req.userData, res, req, order.status)
      }
    } else {
      const allowed = await assertOrderReadAccess(req, order, id)
      if (!allowed) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Access denied',
          },
          requestId: req.requestId,
        })
      }
      const effective = getEffectiveTenant(req)
      if (
        effective?.tenantType === 'RESTAURANT' &&
        updateData.status &&
        updateData.status !== 'CANCELLED'
      ) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Restaurants can only cancel orders',
          },
          requestId: req.requestId,
        })
      }
    }

    if (updateData.status && updateData.status !== order.status) {
      try {
        assertValidOrderStatusTransition({
          role: req.userData.role,
          from: order.status,
          to: updateData.status,
        })
      } catch (transitionError) {
        if (transitionError instanceof ValidationError) {
          return res.status(400).json({
            ok: false,
            data: null,
            error: {
              name: 'VALIDATION_ERROR',
              message: transitionError.message,
            },
            requestId: req.requestId,
          })
        }
        throw transitionError
      }
    }

    // Build update query
    const updateFields = []
    const updateValues = []
    let paramIndex = 1

    if (updateData.status) {
      updateFields.push(`status = $${paramIndex}`)
      updateValues.push(updateData.status)
      paramIndex++
    }

    if (updateData.notes !== undefined) {
      updateFields.push(`notes = $${paramIndex}`)
      updateValues.push(updateData.notes)
      paramIndex++
    }

    if (updateData.status === 'CANCELLED' && updateData.status !== order.status) {
      const cancelledBy = req.userData.role === 'SUPPLIER' ? 'SUPPLIER' : 'RESTAURANT'
      const cancelReason =
        (updateData.cancel_reason || updateData.decline_reason || updateData.notes || '').trim() ||
        null

      updateFields.push(`cancelled_by = $${paramIndex}`)
      updateValues.push(cancelledBy)
      paramIndex++

      if (cancelReason) {
        updateFields.push(`cancel_reason = $${paramIndex}`)
        updateValues.push(cancelReason)
        paramIndex++
      }
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: {
          name: 'VALIDATION_ERROR',
          message: 'No fields to update',
        },
        requestId: req.requestId,
      })
    }

    if (order.status === 'DRAFT' && updateData.status === 'PLACED') {
      updateFields.push(`placed_at = now()`)
    }

    updateFields.push(`updated_at = now()`)

    // Now add the WHERE clause with the order id
    updateValues.push(id)

    const rows = await withTransaction(async (client) => {
      const { rows: lockedOrders } = await client.query(
        `SELECT *, requested_delivery_date::text AS requested_delivery_date FROM customer_order WHERE id = $1 FOR UPDATE`,
        [id]
      )
      if (!lockedOrders.length) throw new NotFoundError('Order not found')
      const lockedOrder = lockedOrders[0]
      if (lockedOrder.status !== order.status) {
        const stateError = new ValidationError(
          `Order state changed from ${order.status} to ${lockedOrder.status}; refresh and retry`
        )
        stateError.code = 'ORDER_STATE_CHANGED'
        stateError.status = 409
        throw stateError
      }
      // M2: TOCTOU guard — re-check driver assignment under the FOR UPDATE lock.
      if (
        updateData.status &&
        requiresDriverAssignment(updateData.status) &&
        String(lockedOrder.requested_delivery_method || '').toUpperCase() !== 'PICKUP'
      ) {
        const lockedAssignment = await getActiveDriverAssignment(id)
        if (!lockedAssignment) {
          const driverErr = new ValidationError(
            'Assign a driver before marking this order shipped or delivered.'
          )
          driverErr.code = 'DRIVER_REQUIRED'
          driverErr.status = 400
          throw driverErr
        }
      }
      if (updateData.status && updateData.status !== lockedOrder.status) {
        assertValidOrderStatusTransition({
          role: req.userData.role,
          from: lockedOrder.status,
          to: updateData.status,
        })
      }
      if (updateData.status === 'CANCELLED' && lockedOrder.status === 'SHIPPED') {
        const { rows: deliveredLegs } = await client.query(
          `SELECT 1 FROM driver_assignments WHERE order_id = $1 AND status = 'delivered'
           UNION ALL
           SELECT 1 FROM order_warehouse_assignment WHERE order_id = $1 AND status = 'delivered'
           LIMIT 1`,
          [id]
        )
        if (deliveredLegs.length) {
          const deliveredErr = new ValidationError(
            'Part of this order has already been delivered, so it can no longer be cancelled.'
          )
          deliveredErr.code = 'ORDER_PARTLY_DELIVERED'
          deliveredErr.status = 409
          throw deliveredErr
        }
      }

      const markingDelivered =
        updateData.status &&
        ['DELIVERED', 'COMPLETED'].includes(String(updateData.status).toUpperCase()) &&
        updateData.status !== lockedOrder.status
      const isPickup =
        String(lockedOrder.requested_delivery_method || '').toUpperCase() === 'PICKUP'

      if (
        requiresDriverAssignment(updateData.status) &&
        !isPickup &&
        updateData.status !== lockedOrder.status
      ) {
        const { rows: activeAssign } = await client.query(
          `SELECT id FROM driver_assignments
           WHERE order_id = $1
             AND status IN ('assigned', 'picked_up', 'out_for_delivery')
           LIMIT 1
           FOR UPDATE`,
          [id]
        )
        if (!activeAssign.length) {
          throw new ValidationError(
            'Assign a driver before marking this order shipped or delivered.'
          )
        }
      }

      if (markingDelivered && !isPickup && supplier_id) {
        const dbQuery = (text, params) => client.query(text, params)
        await assertPodPresentWhenRequired({
          supplierId: supplier_id,
          orderId: id,
          status: 'delivered',
          dbQuery,
        })
      }

      // Placing a draft creates a new live order: follow required (spec §11.2), checked under
      // the shared relationship locks in this transaction.
      if (lockedOrder.status === 'DRAFT' && updateData.status === 'PLACED') {
        const { rows: draftSuppliers } = await client.query(
          'SELECT DISTINCT supplier_id FROM order_item WHERE order_id = $1',
          [id]
        )
        await lockAndAssertOrderRelationships(
          client,
          lockedOrder.restaurant_id,
          draftSuppliers.map((r) => r.supplier_id)
        )
      }

      const { rows: updated } = await client.query(
        `
        UPDATE customer_order
        SET ${updateFields.join(', ')}
        WHERE id = $${updateValues.length}
        RETURNING *, requested_delivery_date::text AS requested_delivery_date
      `,
        updateValues
      )

      // DRAFT -> PLACED reserves stock exactly like a direct place. A ValidationError
      // (insufficient stock) aborts this transaction, so the order stays DRAFT.
      if (lockedOrder.status === 'DRAFT' && updateData.status === 'PLACED') {
        await reserveStockForDraftPlacement(client, updated[0])
      }

      if (markingDelivered && !isPickup) {
        await client.query(
          `
          UPDATE driver_assignments
          SET status = 'delivered',
              delivered_at = COALESCE(delivered_at, now()),
              updated_at = now()
          WHERE order_id = $1
            AND status IN ('assigned', 'picked_up', 'out_for_delivery')
          `,
          [id]
        )
      }

      if (updateData.status && updateData.status !== order.status) {
        await syncWarehouseFulfillmentOnOrderStatus(
          client,
          id,
          updateData.status,
          lockedOrder.status
        )
      }

      // Unified release: WH-assigned → release reservations; legacy-only → restore inventory.
      // syncWarehouse already releases WH on CANCELLED (idempotent).
      // L2: REJECTED is a dead transition — not in orderUpdateSchema enum and never
      // set by any current code path. The DB enum retains it for legacy rows; this
      // branch is kept as a safety net but will never trigger in normal operation.
      if (
        (updateData.status === 'CANCELLED' || updateData.status === 'REJECTED') &&
        lockedOrder.status !== updateData.status &&
        // Stock is only reserved when an order is PLACED. A DRAFT never reserved
        // anything, so releasing here would mint inventory out of thin air.
        lockedOrder.status !== 'DRAFT'
      ) {
        await restoreSupplierStockForOrder(client, id)
      }

      // Cancelling gives back what checkout consumed: redeemed loyalty points (compensating
      // REVERSAL ledger entry) and promotion redemptions (usage_count). Both are idempotent
      // and run in this transaction, so a failure rolls the cancel back instead of leaving
      // the restaurant out of points.
      if (
        updateData.status === 'CANCELLED' &&
        lockedOrder.status !== 'CANCELLED' &&
        lockedOrder.status !== 'DRAFT'
      ) {
        await reverseSupplierLoyaltyRedeemOnOrderCancel(client, {
          orderId: id,
          createdBy: req.userData?.id,
        })
        await releasePromotionUsageForOrder(client, id)
      }

      if (
        updateData.status === 'CANCELLED' &&
        lockedOrder.status !== 'CANCELLED' &&
        order.supplier_id
      ) {
        await releaseOrderFromPlannedRoutes(id, order.supplier_id, client)
      }

      return updated
    })

    logger.info('Order updated', {
      orderId: rows[0].id,
      status: rows[0].status,
      actor: req.userData.id,
    })

    if (updateData.status === 'CANCELLED' && order.status !== 'CANCELLED' && order.supplier_id) {
      await invalidateDispatchCacheForSupplier(order.supplier_id)
    }

    if (updateData.status && updateData.status !== order.status) {
      scheduleOrderStatusNotification(rows[0], updateData.status, order.supplier_id)
    }

    if (updateData.status && updateData.status !== order.status) {
      scheduleOrdersCalendarCacheInvalidation(
        [rows[0].restaurant_id, order.supplier_id].filter(Boolean),
        {
          reason: 'order.updated',
          requestId: req.requestId,
        }
      )
      void invalidateDashboardSummaryCache(
        [
          rows[0].restaurant_id
            ? { tenantType: 'RESTAURANT', tenantId: rows[0].restaurant_id }
            : null,
          order.supplier_id ? { tenantType: 'SUPPLIER', tenantId: order.supplier_id } : null,
        ].filter(Boolean)
      )
    }

    res.json({
      ok: true,
      data: { order: rows[0] },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: {
          name: 'VALIDATION_ERROR',
          message: 'Invalid update data',
          details: error.issues,
        },
        requestId: req.requestId,
      })
    }

    if (error instanceof RelationshipError) {
      return res.status(error.statusCode).json({
        ok: false,
        data: null,
        error: { name: error.code, message: error.message, details: error.details },
        requestId: req.requestId,
      })
    }

    // Must precede the ValidationError branch: the concurrent-state error is a
    // ValidationError subclass instance, and its intended status is 409, not 400.
    if (error?.code === 'ORDER_STATE_CHANGED') {
      return res.status(409).json({
        ok: false,
        data: null,
        error: { name: 'ORDER_STATE_CHANGED', message: error.message },
        requestId: req.requestId,
      })
    }

    if (error instanceof ValidationError) {
      const isDriver = /assign a driver/i.test(error.message || '')
      return res.status(400).json({
        ok: false,
        data: null,
        error: {
          name: isDriver ? 'DRIVER_REQUIRED' : 'VALIDATION_ERROR',
          message: error.message,
        },
        requestId: req.requestId,
      })
    }

    if (error instanceof NotFoundError) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: error.message },
        requestId: req.requestId,
      })
    }

    if (error?.code === 'ORDER_STATE_CHANGED' || error?.status === 409) {
      return res.status(409).json({
        ok: false,
        data: null,
        error: { name: 'ORDER_STATE_CHANGED', message: error.message },
        requestId: req.requestId,
      })
    }

    logger.error('Update order error', { error: error.message, code: error.code })
    if (sendClientError(req, res, error)) return
    const status = error.status || 500
    res.status(status).json({
      ok: false,
      data: null,
      error: {
        name: error.code || 'INTERNAL_ERROR',
        message: status === 500 ? 'Failed to update order' : error.message,
        details: status === 500 ? error.message : undefined,
      },
      requestId: req.requestId,
    })
  }
})

export default router
