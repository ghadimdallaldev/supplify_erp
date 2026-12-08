import express from 'express'
import { resolveRequestLocale } from '../i18n/index.js'
import {
  requireAuth,
  requireRole,
  getRestaurantIdForRequest,
  resolveTenantContext,
  requirePermission,
} from '../lib/rbac.js'
import {
  requireFeature,
  checkLimit,
  buildLimitExceededPayload,
  getTenantSubscription,
  getRecommendedPlanNames,
} from '../lib/subscription.js'
import { isFeatureEnabledForTenant } from '../lib/feature-flags.js'
import { query, withTransaction } from '../lib/db.js'
import { categoryFilterSql, leafCategoryJoinSql } from '../lib/category-sql.js'

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
import { startStage, mark } from '../middlewares/request-timing.js'
import { logger } from '../lib/logger.js'
import {
  ForbiddenError,
  NotFoundError,
  ValidationError,
  sendClientError,
} from '../middlewares/errorHandler.js'
import { z } from 'zod'
import { assertLegacyBranchOwnedByRestaurant } from '../lib/branch-scope.js'
import {
  listExpiryLots,
  getExpirySummary,
  createExpiryLot,
  updateExpiryLot,
  archiveExpiryLot,
  getExpirySettings,
  updateExpirySettings,
  runExpiryReminderCheck,
} from '../services/inventory-expiry.service.js'
import {
  listRestaurantReminders,
  recomputeCadencePatterns,
} from '../services/reorder-cadence.service.js'
import {
  getReorderAssistance,
  suppressReorderSuggestion,
  applyReorderAssistance,
  getReorderAiRecommendations,
  recordReorderRecommendationFeedback,
} from '../services/restaurant-reorder-assistance.service.js'
import { computeSuggestedReorderQty } from '../lib/reorder-quantity.js'
import {
  getCachedForecasts,
  refreshRestaurantForecasts,
  markReorderForecastDirty,
} from '../services/reorder-forecast-cache.service.js'
import {
  resolveSmartReorderCapabilities,
  hasSmartReorderCapability,
} from '../lib/smart-reorder-tier.js'
import { explainReorderSuggestions, parseReorderIntent } from '../services/reorder-ai.service.js'
import {
  previewRestaurantInventoryImport,
  executeRestaurantInventoryImport,
} from '../services/restaurant-inventory-import.service.js'
import { writeAuditLog } from '../lib/audit.js'
import { notifyLowStock } from '../services/notification.service.js'

const router = express.Router()

async function maybeNotifyRestaurantLowStock({
  restaurantId,
  productId,
  currentQty,
  threshold,
  productName,
}) {
  if (threshold == null || Number(threshold) <= 0) return
  if (Number(currentQty) > Number(threshold)) return

  notifyLowStock(
    { restaurant_id: restaurantId, product_id: productId, name: productName || 'Product' },
    currentQty,
    threshold
  ).catch(() => {})
}

async function getSmartReorderFeatureValue(req) {
  const tenant = req.tenantContext
  if (!tenant?.tenantId) return false
  const sub = await getTenantSubscription(tenant.tenantId, tenant.tenantType)
  return sub?.features?.smart_reorder
}

const inventoryManagementGate = requireFeature(
  'inventory_management',
  (req) => req.tenantContext?.tenantId,
  (req) => req.tenantContext?.tenantType
)

router.use(
  requireAuth,
  resolveTenantContext,
  inventoryManagementGate,
  requirePermission('INVENTORY_VIEW')
)

// Validation schemas
const adjustInventorySchema = z.object({
  adjustmentType: z.enum(['WASTAGE', 'SPOILAGE', 'COUNT_CORRECTION', 'OTHER']),
  quantity: z.number().positive(),
  reason: z.string().optional(),
  unitCost: z.number().optional(),
  wasteCategory: z
    .enum(['OVER_PRODUCTION', 'SPOILAGE', 'BREAKAGE', 'EXPIRED', 'OVERPORTIONING', 'OTHER'])
    .optional(),
})

const updateInventorySchema = z.object({
  quantity: z.number().min(0).optional(),
  lowStockThreshold: z.number().positive().optional(),
})

const inventoryImportSchema = z.object({
  csv: z.string().min(1),
})

// Get restaurant inventory with products
router.get('/', requireRole(['RESTAURANT', 'ADMIN']), async (req, res) => {
  startStage(req, 'handler')
  try {
    const restaurantId = await getRestaurantIdForRequest(req)
    if (!restaurantId) {
      throw new ValidationError('Restaurant not found')
    }

    const limit = Math.min(Math.max(parseInt(String(req.query.limit ?? '100'), 10) || 100, 1), 500)
    const offset = Math.max(parseInt(String(req.query.offset ?? '0'), 10) || 0, 0)
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''
    const status =
      typeof req.query.status === 'string' &&
      ['IN_STOCK', 'LOW_STOCK', 'OUT_OF_STOCK'].includes(req.query.status)
        ? req.query.status
        : null
    const supplierId =
      typeof req.query.supplierId === 'string' && req.query.supplierId.length > 0
        ? req.query.supplierId
        : null
    // Platform category filter: a department id (all its categories) or a category id.
    const rawCategoryId = req.query.categoryId ?? req.query.category_id
    const categoryId =
      typeof rawCategoryId === 'string' && UUID_PATTERN.test(rawCategoryId) ? rawCategoryId : null

    const baseClauses = ['ri.restaurant_id = $1']
    const baseParams = [restaurantId]
    let paramIndex = 2

    if (q) {
      baseClauses.push(
        `(p.name ILIKE $${paramIndex} OR p.sku ILIKE $${paramIndex} OR pc.name ILIKE $${paramIndex}
          OR COALESCE(pc.name_ar, '') ILIKE $${paramIndex})`
      )
      baseParams.push(`%${q}%`)
      paramIndex++
    }
    if (supplierId) {
      baseClauses.push(`s.id = $${paramIndex}`)
      baseParams.push(supplierId)
      paramIndex++
    }
    if (categoryId) {
      baseClauses.push(categoryFilterSql(`$${paramIndex}`, 'pc'))
      baseParams.push(categoryId)
      paramIndex++
    }

    const filterClauses = [...baseClauses]
    const filterParams = [...baseParams]
    let listParamIndex = paramIndex
    if (status === 'OUT_OF_STOCK') {
      filterClauses.push(`ri.quantity = 0`)
    } else if (status === 'LOW_STOCK') {
      filterClauses.push(
        `ri.quantity > 0 AND COALESCE(ri.low_stock_threshold, 0) > 0 AND ri.quantity <= ri.low_stock_threshold`
      )
    } else if (status === 'IN_STOCK') {
      filterClauses.push(
        `(ri.quantity > 0 AND (COALESCE(ri.low_stock_threshold, 0) = 0 OR ri.quantity > ri.low_stock_threshold))`
      )
    }

    const filterWhere = filterClauses.join(' AND ')
    const summaryWhere = baseClauses.join(' AND ')
    const listParams = [...filterParams, limit, offset]
    const limitParam = listParamIndex
    const offsetParam = listParamIndex + 1

    const [{ rows }, { rows: countRows }, { rows: summaryRows }] = await Promise.all([
      query(
        `
      WITH filtered AS (
        SELECT
          ri.product_id,
          ri.updated_at,
          ri.created_at
        FROM restaurant_inventory ri
        JOIN product p ON p.id = ri.product_id
        ${leafCategoryJoinSql('p', 'pc')}
        JOIN supplier s ON s.id = p.supplier_id
        WHERE ${filterWhere}
        ORDER BY ri.updated_at DESC, ri.created_at DESC
        LIMIT $${limitParam} OFFSET $${offsetParam}
      ),
      usage AS (
        SELECT
          iml.restaurant_id,
          iml.product_id,
          COALESCE(SUM(ABS(iml.quantity)), 0) / 30.0 AS avg_daily_usage
        FROM inventory_movement_log iml
        INNER JOIN filtered f ON f.product_id = iml.product_id
        WHERE iml.restaurant_id = $1
          AND iml.type = 'SUBTRACT'
          AND iml.created_at >= NOW() - INTERVAL '30 days'
        GROUP BY iml.restaurant_id, iml.product_id
      )
      SELECT
        ri.*,
        p.name AS product_name,
        p.sku AS product_sku,
        p.unit AS product_unit,
        pc.name AS product_category,
        pc.id AS product_category_id,
        pc.name_ar AS product_category_name_ar,
        pc.parent_category_id AS product_department_id,
        p.supplier_id,
        s.name AS supplier_name,
        COALESCE(ri.low_stock_threshold, 0) AS low_stock_threshold,
        b.name AS branch_name,
        COALESCE(pis.lead_time_days, 7) AS lead_time_days,
        COALESCE(pis.moq, 1) AS moq,
        COALESCE(pis.order_multiple, 1) AS order_multiple,
        COALESCE(u.avg_daily_usage, 0) AS avg_daily_usage,
        CASE
          WHEN COALESCE(u.avg_daily_usage, 0) > 0
          THEN ROUND(ri.quantity / NULLIF(u.avg_daily_usage, 0))
          ELSE NULL
        END AS days_of_stock
      FROM restaurant_inventory ri
      INNER JOIN filtered f ON f.product_id = ri.product_id
      JOIN product p ON p.id = ri.product_id
      ${leafCategoryJoinSql('p', 'pc')}
      JOIN supplier s ON s.id = p.supplier_id
      LEFT JOIN product_inventory_settings pis ON pis.product_id = p.id
      LEFT JOIN branch b ON b.id = ri.branch_id AND b.tenant_id = ri.restaurant_id
      LEFT JOIN usage u
        ON u.restaurant_id = ri.restaurant_id AND u.product_id = ri.product_id
      WHERE ri.restaurant_id = $1
      ORDER BY ri.updated_at DESC, ri.created_at DESC
    `,
        listParams,
        req
      ),
      query(
        `
        SELECT COUNT(*)::int AS total
        FROM restaurant_inventory ri
        JOIN product p ON p.id = ri.product_id
        ${leafCategoryJoinSql('p', 'pc')}
        JOIN supplier s ON s.id = p.supplier_id
        WHERE ${filterWhere}
        `,
        filterParams,
        req
      ),
      query(
        `
        SELECT
          COUNT(*) FILTER (WHERE ri.quantity = 0)::int AS out_of_stock,
          COUNT(*) FILTER (
            WHERE ri.quantity > 0
              AND COALESCE(ri.low_stock_threshold, 0) > 0
              AND ri.quantity <= ri.low_stock_threshold
          )::int AS low_stock,
          COUNT(*) FILTER (
            WHERE ri.quantity > 0
              AND (COALESCE(ri.low_stock_threshold, 0) = 0 OR ri.quantity > ri.low_stock_threshold)
          )::int AS in_stock
        FROM restaurant_inventory ri
        JOIN product p ON p.id = ri.product_id
        ${leafCategoryJoinSql('p', 'pc')}
        JOIN supplier s ON s.id = p.supplier_id
        WHERE ${summaryWhere}
        `,
        baseParams,
        req
      ),
    ])

    const total = countRows[0]?.total ?? 0
    const summary = {
      inStock: summaryRows[0]?.in_stock ?? 0,
      lowStock: summaryRows[0]?.low_stock ?? 0,
      outOfStock: summaryRows[0]?.out_of_stock ?? 0,
    }

    // Compute reorder suggestion via the shared canonical formula so the list,
    // the assistance panel and the dashboard widget all agree.
    const inventory = rows.map((row) => {
      const belowThreshold = Number(row.quantity) <= Number(row.low_stock_threshold || 0)
      const suggested = computeSuggestedReorderQty({
        currentQty: row.quantity,
        avgDailyUsage: row.avg_daily_usage,
        leadTimeDays: row.lead_time_days,
        moq: row.moq,
        orderMultiple: row.order_multiple,
        belowThreshold,
        unit: row.product_unit,
      })
      return { ...row, suggested_reorder_qty: suggested }
    })

    mark(req, 'handler')
    res.json({
      ok: true,
      data: { inventory, total, limit, offset, summary },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    mark(req, 'handler')
    logger.error({
      message: 'Get restaurant inventory error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to get inventory',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

// Get all inventory movement history
router.get('/history', requireAuth, requireRole(['RESTAURANT', 'ADMIN']), async (req, res) => {
  try {
    const restaurantId = await getRestaurantIdForRequest(req)
    if (!restaurantId) {
      throw new ValidationError('Restaurant not found')
    }
    const { limit = '100' } = req.query

    const { rows } = await query(
      `
      SELECT 
        iml.*,
        p.name as product_name,
        p.sku as product_sku
      FROM inventory_movement_log iml
      JOIN product p ON p.id = iml.product_id
      WHERE iml.restaurant_id = $1
      ORDER BY iml.created_at DESC
      LIMIT $2
    `,
      [restaurantId, limit]
    )

    res.json({
      ok: true,
      data: { history: rows },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error({
      message: 'Get inventory history error',
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to get inventory history',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

// Get inventory history for a specific product
router.get(
  '/history/:productId',
  requireAuth,
  requireRole(['RESTAURANT', 'ADMIN']),
  async (req, res) => {
    try {
      const { productId } = req.params

      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        throw new ValidationError('Restaurant not found')
      }

      const { rows } = await query(
        `
      SELECT 
        iml.*
      FROM inventory_movement_log iml
      WHERE iml.restaurant_id = $1 AND iml.product_id = $2
      ORDER BY iml.created_at DESC
      LIMIT 100
    `,
        [restaurantId, productId]
      )

      res.json({
        ok: true,
        data: { history: rows },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Get inventory history error',
        error: error.message,
        stack: error.stack,
      })
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to get history',
          details: error.message,
        },
        requestId: req.requestId,
      })
    }
  }
)

// Adjust inventory (for wastage, spoilage, etc.)
router.post(
  '/adjust',
  requireAuth,
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_EDIT'),
  async (req, res) => {
    try {
      const { productId, ...data } = req.body
      const adjustmentData = adjustInventorySchema.parse(data)

      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        throw new ValidationError('Restaurant not found')
      }

      if (
        adjustmentData.adjustmentType === 'WASTAGE' ||
        adjustmentData.adjustmentType === 'SPOILAGE'
      ) {
        const wasteEnabled = await isFeatureEnabledForTenant(
          restaurantId,
          'RESTAURANT',
          'waste_tracking'
        )
        if (!wasteEnabled) {
          return res.status(403).json({
            ok: false,
            data: null,
            error: {
              name: 'FEATURE_DISABLED',
              message: 'Waste tracking is not included in your current plan',
            },
            requestId: req.requestId,
          })
        }
      }

      const result = await withTransaction(async (client) => {
        // Get current inventory
        const { rows: inventory } = await client.query(
          `
        SELECT quantity, low_stock_threshold FROM restaurant_inventory
        WHERE restaurant_id = $1 AND product_id = $2
        FOR UPDATE
      `,
          [restaurantId, productId]
        )

        if (inventory.length === 0) {
          throw new NotFoundError('Product not found in inventory')
        }

        const balanceBefore = Number(inventory[0].quantity)
        if (adjustmentData.quantity > balanceBefore) {
          throw new ValidationError(
            `Adjustment quantity (${adjustmentData.quantity}) exceeds available stock (${balanceBefore})`
          )
        }
        const balanceAfter = balanceBefore - adjustmentData.quantity
        const lowStockThreshold = Number(inventory[0].low_stock_threshold || 0)

        // Calculate unit cost and total cost if provided
        const unitCost = adjustmentData.unitCost ?? null
        const totalCost = unitCost != null ? unitCost * adjustmentData.quantity : null

        // Create adjustment record
        const {
          rows: [adjustment],
        } = await client.query(
          `
        INSERT INTO inventory_adjustment (
          restaurant_id, product_id, adjustment_type, quantity, reason, 
          unit_cost, total_cost, waste_category, created_by
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
      `,
          [
            restaurantId,
            productId,
            adjustmentData.adjustmentType,
            adjustmentData.quantity,
            adjustmentData.reason || null,
            unitCost,
            totalCost,
            adjustmentData.wasteCategory || null,
            req.userData.id,
          ]
        )

        // Update inventory
        await client.query(
          `
        UPDATE restaurant_inventory
        SET quantity = $1, updated_at = now()
        WHERE restaurant_id = $2 AND product_id = $3
      `,
          [balanceAfter, restaurantId, productId]
        )

        // Log movement
        await client.query(
          `
        INSERT INTO inventory_movement_log (
          restaurant_id, product_id, type, quantity, 
          balance_before, balance_after, reason,
          reference_id, reference_type
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      `,
          [
            restaurantId,
            productId,
            adjustmentData.adjustmentType,
            -adjustmentData.quantity,
            balanceBefore,
            balanceAfter,
            adjustmentData.reason || null,
            adjustment.id,
            'ADJUSTMENT',
          ]
        )

        return { adjustment, balanceAfter, lowStockThreshold }
      })

      const { rows: productNameRow } = await query(`SELECT p.name FROM product p WHERE p.id = $1`, [
        productId,
      ])
      await maybeNotifyRestaurantLowStock({
        restaurantId,
        productId,
        currentQty: result.balanceAfter,
        threshold: result.lowStockThreshold,
        productName: productNameRow[0]?.name,
      })

      await markReorderForecastDirty(restaurantId, {
        productId,
        reason: 'inventory_adjustment',
      })

      logger.info('Inventory adjusted', {
        productId,
        adjustmentType: adjustmentData.adjustmentType,
        quantity: adjustmentData.quantity,
        actor: req.userData.id,
      })

      res.status(201).json({
        ok: true,
        data: { adjustment: result.adjustment },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Adjust inventory error',
        error: error.message,
        stack: error.stack,
      })
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to adjust inventory',
          details: error.message,
        },
        requestId: req.requestId,
      })
    }
  }
)

router.patch(
  '/:productId',
  requireAuth,
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_EDIT'),
  async (req, res) => {
    try {
      const { productId } = req.params
      const payload = updateInventorySchema.parse(req.body)
      if (payload.quantity === undefined && payload.lowStockThreshold === undefined) {
        throw new ValidationError('Provide quantity and/or lowStockThreshold to update')
      }

      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        throw new ValidationError('Restaurant not found')
      }

      const { existing, updated } = await withTransaction(async (client) => {
        const { rows: existing } = await client.query(
          `SELECT ri.quantity, ri.low_stock_threshold, p.name AS product_name
           FROM restaurant_inventory ri
           JOIN product p ON p.id = ri.product_id
           WHERE ri.restaurant_id = $1 AND ri.product_id = $2
           FOR UPDATE OF ri`,
          [restaurantId, productId]
        )
        if (!existing.length) {
          throw new NotFoundError('Product not found in inventory')
        }

        const { rows: updated } = await client.query(
          `UPDATE restaurant_inventory
           SET quantity = COALESCE($3, quantity),
               low_stock_threshold = COALESCE($4, low_stock_threshold),
               updated_at = now()
           WHERE restaurant_id = $1 AND product_id = $2
           RETURNING *`,
          [restaurantId, productId, payload.quantity ?? null, payload.lowStockThreshold ?? null]
        )

        const balanceBefore = Number(existing[0].quantity)
        if (payload.quantity !== undefined && payload.quantity !== balanceBefore) {
          await client.query(
            `INSERT INTO inventory_movement_log (
               restaurant_id, product_id, type, quantity,
               balance_before, balance_after, reason, reference_type
             ) VALUES ($1, $2, 'COUNT', $3, $4, $5, $6, 'COUNT')`,
            [
              restaurantId,
              productId,
              payload.quantity - balanceBefore,
              balanceBefore,
              payload.quantity,
              `Stock count set by user ${req.userData.id}`,
            ]
          )
        }
        return { existing, updated }
      })

      const nextQty =
        payload.quantity !== undefined ? payload.quantity : Number(existing[0].quantity)
      const nextThreshold =
        payload.lowStockThreshold !== undefined
          ? payload.lowStockThreshold
          : Number(existing[0].low_stock_threshold || 0)

      await maybeNotifyRestaurantLowStock({
        restaurantId,
        productId,
        currentQty: nextQty,
        threshold: nextThreshold,
        productName: existing[0].product_name,
      })

      await markReorderForecastDirty(restaurantId, {
        productId,
        reason: 'inventory_patch',
      })

      res.json({
        ok: true,
        data: { inventory: updated[0] },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Patch restaurant inventory error',
        error: error.message,
        stack: error.stack,
      })
      if (sendClientError(req, res, error)) return
      const status =
        error.name === 'VALIDATION_ERROR' || error.name === 'ValidationError'
          ? 400
          : error.name === 'NOT_FOUND' || error.name === 'NotFoundError'
            ? 404
            : 500
      res.status(status).json({
        ok: false,
        data: null,
        error: {
          name: status === 500 ? 'INVENTORY_PATCH_ERROR' : error.name,
          message: status === 500 ? 'Failed to update inventory' : error.message,
        },
        requestId: req.requestId,
      })
    }
  }
)

// Manually add inventory
router.post(
  '/add',
  requireAuth,
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_EDIT'),
  async (req, res) => {
    try {
      const { productId, quantity, reason } = req.body

      if (!quantity || quantity <= 0) {
        throw new ValidationError('Quantity must be positive')
      }

      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        throw new ValidationError('Restaurant not found')
      }

      // Enforce restaurant_inventory_skus limit when adding a new tracked SKU
      const { rows: existingSku } = await query(
        `SELECT 1 FROM restaurant_inventory WHERE restaurant_id = $1 AND product_id = $2 LIMIT 1`,
        [restaurantId, productId]
      )
      if (existingSku.length === 0) {
        const limitCheck = await checkLimit(restaurantId, 'RESTAURANT', 'restaurant_inventory_skus')
        if (limitCheck.isOverLimit && !limitCheck.isUnlimited) {
          const [subscription, recommendedPlans] = await Promise.all([
            getTenantSubscription(restaurantId, 'RESTAURANT'),
            getRecommendedPlanNames('RESTAURANT'),
          ])
          const err = buildLimitExceededPayload(
            limitCheck,
            'restaurant_inventory_skus',
            subscription?.plan_name || subscription?.plan_display_name,
            recommendedPlans,
            'Restaurant inventory SKU limit reached for your plan'
          )
          return res.status(403).json({
            ok: false,
            data: null,
            error: err,
            requestId: req.requestId,
          })
        }
      }

      await withTransaction(async (client) => {
        const { rows: balances } = await client.query(
          `INSERT INTO restaurant_inventory (restaurant_id, product_id, quantity, updated_at)
           VALUES ($1, $2, $3, now())
           ON CONFLICT (restaurant_id, product_id) DO UPDATE
             SET quantity = restaurant_inventory.quantity + EXCLUDED.quantity,
                 updated_at = now()
           RETURNING quantity - $3::numeric AS "balanceBefore", quantity AS "balanceAfter"`,
          [restaurantId, productId, quantity]
        )
        const balanceBefore = Number(balances[0]?.balanceBefore ?? 0)
        const balanceAfter = Number(balances[0]?.balanceAfter ?? quantity)

        // Log movement
        await client.query(
          `
        INSERT INTO inventory_movement_log (
          restaurant_id, product_id, type, quantity, 
          balance_before, balance_after, reason, reference_type
        ) VALUES ($1, $2, 'ADD', $3, $4, $5, $6, 'MANUAL_ADD')
      `,
          [restaurantId, productId, quantity, balanceBefore, balanceAfter, reason || null]
        )
      })

      await markReorderForecastDirty(restaurantId, {
        productId,
        reason: 'inventory_add',
      })

      logger.info('Inventory added', {
        productId,
        quantity,
        actor: req.userData.id,
      })

      res.json({
        ok: true,
        data: { message: 'Inventory updated successfully' },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Add inventory error',
        error: error.message,
        stack: error.stack,
      })
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to add inventory',
          details: error.message,
        },
        requestId: req.requestId,
      })
    }
  }
)

router.post(
  '/import/preview',
  requireAuth,
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_EDIT'),
  async (req, res) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        throw new ValidationError('Restaurant not found')
      }
      const body = inventoryImportSchema.parse(req.body)
      const preview = await previewRestaurantInventoryImport(restaurantId, body.csv)
      res.json({
        ok: true,
        data: preview,
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Restaurant inventory import preview error',
        error: error.message,
        stack: error.stack,
      })
      if (sendClientError(req, res, error)) return
      const status =
        error.name === 'VALIDATION_ERROR' || error.name === 'ValidationError' ? 400 : 500
      res.status(status).json({
        ok: false,
        data: null,
        error: {
          name: status === 400 ? 'VALIDATION_ERROR' : 'INVENTORY_IMPORT_PREVIEW_ERROR',
          message: status === 400 ? error.message : 'Failed to preview inventory import',
        },
        requestId: req.requestId,
      })
    }
  }
)

router.post(
  '/import',
  requireAuth,
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_EDIT'),
  async (req, res) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        throw new ValidationError('Restaurant not found')
      }
      const body = inventoryImportSchema.parse(req.body)
      const result = await executeRestaurantInventoryImport(restaurantId, body.csv)
      await writeAuditLog(req, {
        action_type: 'inventory.import.completed',
        tenant_type: 'RESTAURANT',
        tenant_id: restaurantId,
        payload_json: {
          resource_type: 'restaurant_inventory_import',
          summary: result.summary,
        },
      })
      res.json({
        ok: true,
        data: result,
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Restaurant inventory import error',
        error: error.message,
        stack: error.stack,
      })
      if (sendClientError(req, res, error)) return
      const status =
        error.name === 'VALIDATION_ERROR' || error.name === 'ValidationError' ? 400 : 500
      res.status(status).json({
        ok: false,
        data: null,
        error: {
          name: status === 400 ? 'VALIDATION_ERROR' : 'INVENTORY_IMPORT_ERROR',
          message: status === 400 ? error.message : 'Failed to import inventory',
        },
        requestId: req.requestId,
      })
    }
  }
)

/**
 * GET /api/restaurant-inventory/reorder-suggestions
 *
 * Compute smart reorder suggestions for restaurant inventory based on:
 * - Historical usage rates (1/3/7/10/30/60/90 days)
 * - Average consumption between restocks
 * - Usage trends and seasonality detection
 * - Supplier lead times
 * - Last order size and frequency
 *
 * Returns items that need reordering with suggested quantities and urgency levels
 */
router.get(
  '/reorder-suggestions',
  requireRole(['RESTAURANT', 'ADMIN']),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        throw new ValidationError('Restaurant not found')
      }

      // Aggregate movement stats once per SKU (no per-row correlated subqueries).
      const { rows } = await query(
        `
      WITH candidates AS (
        SELECT
          ri.id,
          ri.restaurant_id,
          ri.product_id,
          ri.quantity,
          ri.low_stock_threshold,
          ri.branch_id
        FROM restaurant_inventory ri
        WHERE ri.restaurant_id = $1
          AND COALESCE(ri.low_stock_threshold, 0) > 0
          AND ri.quantity < ri.low_stock_threshold * 3
      ),
      usage_stats AS (
        SELECT
          iml.product_id,
          iml.restaurant_id,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '1 day'
          ), 0) AS usage_1day,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '3 days'
          ), 0) AS usage_3day,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '7 days'
          ), 0) AS usage_7day,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '10 days'
          ), 0) AS usage_10day,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '30 days'
          ), 0) AS usage_30day,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '60 days'
          ), 0) AS usage_60day,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '90 days'
          ), 0) AS usage_90day,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '30 days'
          ), 0) / 30.0 AS avg_daily_usage_30day,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT' AND iml.created_at >= NOW() - INTERVAL '15 days'
          ), 0) AS usage_recent_15,
          COALESCE(SUM(ABS(iml.quantity)) FILTER (
            WHERE iml.type = 'SUBTRACT'
              AND iml.created_at >= NOW() - INTERVAL '30 days'
              AND iml.created_at < NOW() - INTERVAL '15 days'
          ), 0) AS usage_prior_15,
          COALESCE(COUNT(*) FILTER (
            WHERE iml.type = 'ADD' AND iml.created_at >= NOW() - INTERVAL '90 days'
          ), 0) AS restock_count_90day
        FROM inventory_movement_log iml
        WHERE iml.restaurant_id = $1
          AND iml.created_at >= NOW() - INTERVAL '90 days'
          AND iml.product_id IN (SELECT product_id FROM candidates)
        GROUP BY iml.product_id, iml.restaurant_id
      ),
      restock_gaps AS (
        SELECT
          product_id,
          AVG(EXTRACT(EPOCH FROM (created_at - prev_at)) / 86400.0) AS avg_days_between_restocks
        FROM (
          SELECT
            product_id,
            created_at,
            LAG(created_at) OVER (PARTITION BY product_id ORDER BY created_at) AS prev_at
          FROM inventory_movement_log
          WHERE restaurant_id = $1
            AND type = 'ADD'
            AND created_at >= NOW() - INTERVAL '90 days'
            AND product_id IN (SELECT product_id FROM candidates)
        ) sequenced
        WHERE prev_at IS NOT NULL
        GROUP BY product_id
      ),
      last_add AS (
        SELECT DISTINCT ON (product_id)
          product_id,
          quantity AS last_order_qty,
          EXTRACT(DAY FROM NOW() - created_at) AS days_since_last_restock
        FROM inventory_movement_log
        WHERE restaurant_id = $1
          AND type = 'ADD'
          AND product_id IN (SELECT product_id FROM candidates)
        ORDER BY product_id, created_at DESC
      ),
      order_stats AS (
        SELECT DISTINCT ON (oi.product_id)
          oi.product_id,
          oi.quantity AS order_qty
        FROM order_item oi
        JOIN customer_order co ON co.id = oi.order_id
        WHERE co.restaurant_id = $1
          AND co.placed_at IS NOT NULL
          AND oi.product_id IN (SELECT product_id FROM candidates)
        ORDER BY oi.product_id, co.placed_at DESC
      )
      SELECT
        c.id,
        c.restaurant_id,
        c.product_id,
        c.quantity AS current_qty,
        c.low_stock_threshold,
        c.branch_id,
        p.name AS product_name,
        p.sku AS product_sku,
        p.unit AS product_unit,
        s.name AS supplier_name,
        s.id AS supplier_id,
        pis.lead_time_days,
        pis.moq,
        pis.order_multiple,
        b.name AS branch_name,
        COALESCE(us.usage_1day, 0) AS usage_1day,
        COALESCE(us.usage_3day, 0) AS usage_3day,
        COALESCE(us.usage_7day, 0) AS usage_7day,
        COALESCE(us.usage_10day, 0) AS usage_10day,
        COALESCE(us.usage_30day, 0) AS usage_30day,
        COALESCE(us.usage_60day, 0) AS usage_60day,
        COALESCE(us.usage_90day, 0) AS usage_90day,
        COALESCE(us.avg_daily_usage_30day, 0) AS avg_daily_usage_30day,
        COALESCE(rg.avg_days_between_restocks, 30) AS avg_days_between_restocks,
        COALESCE(la.last_order_qty, 0) AS last_order_qty,
        COALESCE(la.days_since_last_restock, 999) AS days_since_last_restock,
        COALESCE(us.restock_count_90day, 0) AS restock_count_90day,
        CASE
          WHEN COALESCE(us.usage_recent_15, 0) > 0 AND COALESCE(us.usage_prior_15, 0) > 0
          THEN (us.usage_recent_15 / us.usage_prior_15) - 1
          ELSE 0
        END AS usage_trend,
        COALESCE(os.order_qty, 0) AS last_order_item_qty,
        CASE
          WHEN COALESCE(us.avg_daily_usage_30day, 0) > 0
          THEN c.quantity / NULLIF(us.avg_daily_usage_30day, 0)
          ELSE NULL
        END AS days_of_stock_remaining,
        CASE
          WHEN c.quantity <= COALESCE(c.low_stock_threshold, 0) THEN
            GREATEST(
              us.avg_daily_usage_30day * (COALESCE(pis.lead_time_days, 7) + 14),
              la.last_order_qty,
              pis.moq
            )
          WHEN COALESCE(us.avg_daily_usage_30day, 0) > 0
            AND c.quantity / us.avg_daily_usage_30day < (COALESCE(pis.lead_time_days, 7) + 14) THEN
            GREATEST(
              us.avg_daily_usage_30day * (COALESCE(pis.lead_time_days, 7) + 14) - c.quantity,
              COALESCE(la.last_order_qty, 0) * 0.8,
              pis.moq
            )
          ELSE NULL
        END AS suggested_reorder_qty,
        CASE
          WHEN c.quantity <= COALESCE(c.low_stock_threshold, 0) THEN 'URGENT'
          WHEN COALESCE(us.avg_daily_usage_30day, 0) > 0
            AND c.quantity / us.avg_daily_usage_30day < (COALESCE(pis.lead_time_days, 7) + 7) THEN 'HIGH'
          WHEN COALESCE(us.avg_daily_usage_30day, 0) > 0
            AND c.quantity / us.avg_daily_usage_30day < (COALESCE(pis.lead_time_days, 7) + 21) THEN 'MEDIUM'
          ELSE 'LOW'
        END AS urgency_level,
        LEAST(100,
          CASE WHEN COALESCE(us.usage_30day, 0) > 0 THEN 30 ELSE 0 END +
          CASE WHEN COALESCE(us.usage_60day, 0) > 0 THEN 30 ELSE 0 END +
          CASE WHEN COALESCE(us.restock_count_90day, 0) >= 2 THEN 20 ELSE 0 END +
          CASE WHEN COALESCE(la.last_order_qty, 0) > 0 THEN 20 ELSE 0 END
        ) AS confidence_score
      FROM candidates c
      JOIN product p ON p.id = c.product_id
      JOIN supplier s ON s.id = p.supplier_id
      LEFT JOIN product_inventory_settings pis ON pis.product_id = p.id
      LEFT JOIN branch b ON b.id = c.branch_id AND b.tenant_id = c.restaurant_id
      LEFT JOIN usage_stats us ON us.product_id = c.product_id AND us.restaurant_id = c.restaurant_id
      LEFT JOIN restock_gaps rg ON rg.product_id = c.product_id
      LEFT JOIN last_add la ON la.product_id = c.product_id
      LEFT JOIN order_stats os ON os.product_id = c.product_id
      ORDER BY
        CASE
          WHEN c.quantity <= COALESCE(c.low_stock_threshold, 0) THEN 1
          WHEN COALESCE(us.avg_daily_usage_30day, 0) > 0
            AND c.quantity / us.avg_daily_usage_30day < (COALESCE(pis.lead_time_days, 7) + 14) THEN 2
          ELSE 3
        END,
        c.quantity ASC
      LIMIT 50
    `,
        [restaurantId]
      )

      // Override the SQL-side suggested qty with the shared canonical formula
      // (order-up-to minus on-hand + supplier MOQ/pack rounding) so numbers match
      // the unified reorder-assistance panel and the inventory list.
      const suggestions = rows.map((row) => {
        const belowThreshold = Number(row.current_qty) <= Number(row.low_stock_threshold || 0)
        const suggested = computeSuggestedReorderQty({
          currentQty: row.current_qty,
          avgDailyUsage: row.avg_daily_usage_30day,
          leadTimeDays: row.lead_time_days,
          lastOrderQty: row.last_order_item_qty || row.last_order_qty,
          moq: row.moq,
          orderMultiple: row.order_multiple,
          belowThreshold,
          unit: row.product_unit,
        })
        return { ...row, suggested_reorder_qty: suggested }
      })

      res.json({
        ok: true,
        data: { suggestions },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.warn('Reorder suggestions unavailable, returning empty set:', error.message)
      return res.json({
        ok: true,
        data: { suggestions: [] },
        error: null,
        requestId: req.requestId,
      })
    }
  }
)

// Get waste analytics for the restaurant
const wasteTrackingGate = requireFeature(
  'waste_tracking',
  (req) => req.tenantContext?.tenantId,
  (req) => req.tenantContext?.tenantType
)

router.get(
  '/waste-analytics',
  requireRole(['RESTAURANT', 'ADMIN']),
  wasteTrackingGate,
  async (req, res) => {
    try {
      const periodRaw = parseInt(String(req.query.period || '30'), 10)
      const period = Number.isFinite(periodRaw) ? Math.min(Math.max(periodRaw, 7), 90) : 30

      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        throw new ValidationError('Restaurant not found')
      }

      // Get waste analytics
      const { rows: analytics } = await query(
        `
      SELECT 
        p.id as product_id,
        p.name as product_name,
        p.sku as product_sku,
        p.unit as product_unit,
        s.name as supplier_name,
        COUNT(ia.id) as waste_incidents,
        SUM(CASE WHEN ia.adjustment_type = 'WASTAGE' THEN ia.quantity ELSE 0 END) as total_wastage,
        SUM(CASE WHEN ia.adjustment_type = 'SPOILAGE' THEN ia.quantity ELSE 0 END) as total_spoilage,
        SUM(ia.quantity) as total_waste_qty,
        COALESCE(SUM(ia.total_cost), 
          SUM(ia.unit_cost * ia.quantity)) as total_waste_cost,
        COALESCE(
          SUM(CASE WHEN ia.adjustment_type = 'WASTAGE' THEN ia.total_cost END),
          SUM(CASE WHEN ia.adjustment_type = 'WASTAGE' THEN ia.unit_cost * ia.quantity END),
          0
        ) as wastage_cost,
        COALESCE(
          SUM(CASE WHEN ia.adjustment_type = 'SPOILAGE' THEN ia.total_cost END),
          SUM(CASE WHEN ia.adjustment_type = 'SPOILAGE' THEN ia.unit_cost * ia.quantity END),
          0
        ) as spoilage_cost,
        -- Average waste per incident
        COALESCE(AVG(ia.quantity), 0) as avg_waste_per_incident,
        -- Category breakdown
        jsonb_object_agg(
          ia.waste_category,
          COALESCE(ia.quantity, 0)
        ) FILTER (WHERE ia.waste_category IS NOT NULL) as category_breakdown,
        -- First and last incident
        MIN(ia.created_at) as first_incident,
        MAX(ia.created_at) as last_incident,
        -- Current stock
        ri.quantity as current_stock
      FROM inventory_adjustment ia
      JOIN product p ON p.id = ia.product_id
      JOIN supplier s ON s.id = p.supplier_id
      LEFT JOIN restaurant_inventory ri ON ri.restaurant_id = ia.restaurant_id 
        AND ri.product_id = ia.product_id
      WHERE ia.restaurant_id = $1
        AND ia.adjustment_type IN ('WASTAGE', 'SPOILAGE')
        AND ia.created_at >= NOW() - ($2::int * INTERVAL '1 day')
      GROUP BY p.id, p.name, p.sku, p.unit, s.name, ri.quantity
      HAVING SUM(ia.quantity) > 0
      ORDER BY total_waste_cost DESC NULLS LAST, total_waste_qty DESC
      LIMIT 50
    `,
        [restaurantId, period]
      )

      // Get summary totals
      const { rows: summary } = await query(
        `
      SELECT 
        COUNT(*) as total_incidents,
        SUM(quantity) as total_waste_qty,
        COALESCE(SUM(total_cost), SUM(unit_cost * quantity)) as total_waste_cost,
        COUNT(DISTINCT product_id) as products_affected,
        SUM(CASE WHEN adjustment_type = 'WASTAGE' THEN quantity ELSE 0 END) as total_wastage_qty,
        SUM(CASE WHEN adjustment_type = 'SPOILAGE' THEN quantity ELSE 0 END) as total_spoilage_qty
      FROM inventory_adjustment
      WHERE restaurant_id = $1
        AND adjustment_type IN ('WASTAGE', 'SPOILAGE')
        AND created_at >= NOW() - ($2::int * INTERVAL '1 day')
    `,
        [restaurantId, period]
      )

      // Get waste trend (last 7 days daily breakdown)
      const { rows: trend } = await query(
        `
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as incidents,
        SUM(quantity) as waste_qty,
        COALESCE(SUM(total_cost), SUM(unit_cost * quantity)) as waste_cost
      FROM inventory_adjustment
      WHERE restaurant_id = $1
        AND adjustment_type IN ('WASTAGE', 'SPOILAGE')
        AND created_at >= NOW() - INTERVAL '7 days'
      GROUP BY DATE(created_at)
      ORDER BY DATE(created_at) ASC
    `,
        [restaurantId]
      )

      res.json({
        ok: true,
        data: {
          analytics,
          summary: summary[0] || {},
          trend,
          period: parseInt(period),
        },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Get waste analytics error',
        error: error.message,
        stack: error.stack,
      })
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to get waste analytics',
          details: error.message,
        },
        requestId: req.requestId,
      })
    }
  }
)

const expiryLotSchema = z.object({
  itemName: z.string().min(1),
  productId: z.string().guid().optional().nullable(),
  supplierId: z.string().guid().optional().nullable(),
  branchId: z.string().guid().optional().nullable(),
  orderId: z.string().guid().optional().nullable(),
  orderItemId: z.string().guid().optional().nullable(),
  productSku: z.string().optional().nullable(),
  quantity: z.number().min(0).optional(),
  unit: z.string().optional(),
  batchLotNumber: z.string().optional().nullable(),
  receivedDate: z.string().optional().nullable(),
  expiryDate: z.string().min(1),
  storageLocation: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
})

router.get('/expiry', requireRole(['RESTAURANT', 'ADMIN']), async (req, res, next) => {
  try {
    const restaurantId = await getRestaurantIdForRequest(req)
    if (!restaurantId) throw new ValidationError('Restaurant not found')
    const data = await listExpiryLots(restaurantId, {
      status: req.query.status,
      supplierId: req.query.supplier_id || req.query.supplierId,
      storageLocation: req.query.storage_location || req.query.storageLocation,
      categoryId: req.query.category_id || req.query.categoryId,
    })
    res.json({ ok: true, data, error: null, requestId: req.requestId })
  } catch (err) {
    next(err)
  }
})

router.get('/expiry/summary', requireRole(['RESTAURANT', 'ADMIN']), async (req, res, next) => {
  try {
    const restaurantId = await getRestaurantIdForRequest(req)
    if (!restaurantId) throw new ValidationError('Restaurant not found')
    const summary = await getExpirySummary(restaurantId)
    res.json({ ok: true, data: { summary }, error: null, requestId: req.requestId })
  } catch (err) {
    next(err)
  }
})

router.get('/expiry/settings', requireRole(['RESTAURANT', 'ADMIN']), async (req, res, next) => {
  try {
    const restaurantId = await getRestaurantIdForRequest(req)
    if (!restaurantId) throw new ValidationError('Restaurant not found')
    const settings = await getExpirySettings(restaurantId)
    res.json({ ok: true, data: { settings }, error: null, requestId: req.requestId })
  } catch (err) {
    next(err)
  }
})

router.patch(
  '/expiry/settings',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const settings = await updateExpirySettings(restaurantId, {
        expiringSoonDays: req.body.expiringSoonDays ?? req.body.expiring_soon_days,
      })
      res.json({ ok: true, data: { settings }, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/expiry',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const body = expiryLotSchema.parse(req.body)
      const lot = await createExpiryLot(restaurantId, body)
      res.status(201).json({ ok: true, data: { lot }, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.patch(
  '/expiry/:lotId',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const lot = await updateExpiryLot(restaurantId, req.params.lotId, req.body)
      res.json({ ok: true, data: { lot }, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.delete(
  '/expiry/:lotId',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const result = await archiveExpiryLot(restaurantId, req.params.lotId)
      res.json({ ok: true, data: result, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/expiry/check-reminders',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const { runManualCronJob, CRON_JOBS } = await import('../lib/cron-runner.js')
      const { result } = await runManualCronJob(CRON_JOBS.OPERATIONAL_REMINDERS, () =>
        runExpiryReminderCheck({ restaurantId })
      )
      res.json({ ok: true, data: result ?? {}, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.get(
  '/reorder-reminders',
  requireRole(['RESTAURANT', 'ADMIN']),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const reminders = await listRestaurantReminders(restaurantId, {
        locale: resolveRequestLocale(req),
      })
      res.json({ ok: true, data: { reminders }, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/reorder-cadence/recompute',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const result = await recomputeCadencePatterns({ restaurantId })
      res.json({ ok: true, data: result, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

const suppressSchema = z.object({
  scopeType: z.enum(['product', 'cadence', 'supplier_product']),
  scopeId: z.string().min(1),
  action: z.enum(['snooze', 'not_needed']),
  snoozeDays: z.number().int().min(1).max(90).optional(),
})

router.get(
  '/reorder-assistance',
  requireRole(['RESTAURANT', 'ADMIN']),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const smartReorderFeatureValue = await getSmartReorderFeatureValue(req)
      const branchId = req.query.branchId ? String(req.query.branchId) : null
      await assertLegacyBranchOwnedByRestaurant(branchId, restaurantId)
      const data = await getReorderAssistance(restaurantId, {
        smartReorderFeatureValue,
        branchId,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.get(
  '/reorder-forecasts',
  requireRole(['RESTAURANT', 'ADMIN']),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const branchId = req.query.branchId ? String(req.query.branchId) : null
      await assertLegacyBranchOwnedByRestaurant(branchId, restaurantId)
      const featureValue = await getSmartReorderFeatureValue(req)
      const caps = resolveSmartReorderCapabilities(featureValue)
      if (!caps.capabilities.forecast) {
        return res.json({
          ok: true,
          data: { forecasts: [], smartReorder: caps },
          error: null,
          requestId: req.requestId,
        })
      }
      const forecasts = await getCachedForecasts(restaurantId, { branchId })
      res.json({
        ok: true,
        data: { forecasts, smartReorder: caps },
        error: null,
        requestId: req.requestId,
      })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/reorder-forecasts/refresh',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const featureValue = await getSmartReorderFeatureValue(req)
      const branchId = req.body?.branchId ?? req.query?.branchId ?? null
      await assertLegacyBranchOwnedByRestaurant(branchId ? String(branchId) : null, restaurantId)
      const result = await refreshRestaurantForecasts(restaurantId, {
        featureValue,
        branchId: branchId ? String(branchId) : null,
        force: true,
      })
      const forecasts = await getCachedForecasts(restaurantId, {
        branchId: branchId ? String(branchId) : null,
      })
      res.json({
        ok: true,
        data: { ...result, forecasts },
        error: null,
        requestId: req.requestId,
      })
    } catch (err) {
      next(err)
    }
  }
)

const reorderExplainSchema = z.object({
  branchId: z.string().guid().optional(),
})

const reorderAskSchema = z.object({
  query: z.string().min(1).max(500),
  branchId: z.string().guid().optional(),
})

const reorderApplySchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().guid(),
        qty: z.number().positive(),
        supplierId: z.string().guid().optional(),
      })
    )
    .min(1)
    .max(50),
  branchId: z.string().guid().optional(),
})

router.post(
  '/reorder-assistance/explain',
  requireRole(['RESTAURANT', 'ADMIN']),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const smartReorderFeatureValue = await getSmartReorderFeatureValue(req)
      if (!hasSmartReorderCapability(smartReorderFeatureValue, 'forecast')) {
        throw new ForbiddenError(
          'AI reorder explanations require a Growth or Scale smart reorder plan'
        )
      }
      const body = reorderExplainSchema.parse(req.body ?? {})
      await assertLegacyBranchOwnedByRestaurant(body.branchId ?? null, restaurantId)
      const data = await explainReorderSuggestions(restaurantId, {
        smartReorderFeatureValue,
        branchId: body.branchId ?? null,
        userId: req.userData?.id,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/reorder-assistance/ask',
  requireRole(['RESTAURANT', 'ADMIN']),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const smartReorderFeatureValue = await getSmartReorderFeatureValue(req)
      if (!hasSmartReorderCapability(smartReorderFeatureValue, 'seasonality')) {
        throw new ForbiddenError('Natural-language reorder ask requires a Scale smart reorder plan')
      }
      const body = reorderAskSchema.parse(req.body)
      await assertLegacyBranchOwnedByRestaurant(body.branchId ?? null, restaurantId)
      const data = await parseReorderIntent(restaurantId, {
        query: body.query,
        smartReorderFeatureValue,
        branchId: body.branchId ?? null,
        userId: req.userData?.id,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/reorder-assistance/suppress',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const body = suppressSchema.parse(req.body)
      const result = await suppressReorderSuggestion(restaurantId, body)
      res.json({ ok: true, data: result, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/reorder-assistance/apply',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const body = reorderApplySchema.parse(req.body ?? {})
      await assertLegacyBranchOwnedByRestaurant(body.branchId ?? null, restaurantId)
      const smartReorderFeatureValue = await getSmartReorderFeatureValue(req)
      const data = await applyReorderAssistance(restaurantId, {
        items: body.items,
        branchId: body.branchId ?? null,
        smartReorderFeatureValue,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

const reorderAiRecommendSchema = z.object({
  branchId: z.string().guid().optional(),
  productIds: z.array(z.string().guid()).max(15).optional(),
  limit: z.number().int().min(1).max(15).optional(),
})

const reorderFeedbackSchema = z.object({
  productId: z.string().guid(),
  source: z.enum(['ai', 'forecast', 'rule_based']),
  actionTaken: z.enum(['accepted', 'adjusted', 'rejected', 'not_needed', 'incorrect', 'snoozed']),
  recommendedQuantity: z.number().nonnegative().nullable().optional(),
  finalQuantity: z.number().nonnegative().nullable().optional(),
  selectedSupplierId: z.string().guid().nullable().optional(),
  feedbackReason: z.string().max(500).nullable().optional(),
})

router.post(
  '/reorder-assistance/ai-recommend',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_VIEW'),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const smartReorderFeatureValue = await getSmartReorderFeatureValue(req)
      if (!hasSmartReorderCapability(smartReorderFeatureValue, 'forecast')) {
        throw new ForbiddenError(
          'AI reorder recommendations require a Growth or Scale smart reorder plan'
        )
      }
      const body = reorderAiRecommendSchema.parse(req.body ?? {})
      await assertLegacyBranchOwnedByRestaurant(body.branchId ?? null, restaurantId)
      const data = await getReorderAiRecommendations(restaurantId, {
        smartReorderFeatureValue,
        branchId: body.branchId ?? null,
        productIds: body.productIds,
        limit: body.limit,
        userId: req.userData?.id,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.post(
  '/reorder-assistance/feedback',
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('INVENTORY_MANAGE'),
  requireFeature(
    'smart_reorder',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new ValidationError('Restaurant not found')
      const body = reorderFeedbackSchema.parse(req.body ?? {})
      const data = await recordReorderRecommendationFeedback(restaurantId, {
        ...body,
        userId: req.user?.id,
      })
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

export { router as restaurantInventoryRoutes }
