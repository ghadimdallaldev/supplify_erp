import { query, withTransaction, withSavepoint } from '../lib/db.js'
import { logger } from '../lib/logger.js'
import { isFeatureEnabledForTenant } from '../lib/feature-flags.js'
import { normalizeDaysOfWeek } from '../lib/quick-list-schedule.js'
import {
  evaluateScheduledOrderLimit,
  incrementUsage,
  isFeatureEnabled,
} from '../lib/subscription.js'
import {
  notifyScheduledOrderEvent,
  notifyOrderStatusChange,
  notifyScheduledOrderSkippedUnfollowed,
} from './notification.service.js'
import { lockAndPartitionOrderSuppliers } from './order-relationship-guard.service.js'
import { applySmartQuantitiesToItems } from './quick-list-ai.service.js'
import { resolveProductPricesBatch } from './resolve-product-price.service.js'
import { reserveStockForPlacedOrder } from './supplier-order-stock.service.js'
import { getDefaultTenantTimezone } from '../lib/tenant-timezone.js'
import { assertLineQuantityRules } from '../lib/order-quantity-rules.js'
import { resolveSupplierDeliveryDate } from '../lib/supplier-last-order.js'
import { getZonedParts } from '../lib/delivery-rollover-time.js'

const DUE_LISTS_BATCH_SIZE = 50

// Due-ness is evaluated on each restaurant's own clock (restaurant.timezone, falling back to
// the platform default $2), the same convention as invoices and reorder cadence. A list set for
// 09:00 therefore fires at 09:00 restaurant-local, and "today" is the local calendar day.
const DUE_LISTS_SQL = `
  SELECT ql.*, r.id AS restaurant_id,
         tz.name AS schedule_timezone,
         to_char(tz.local_now, 'YYYY-MM-DD') AS local_today
  FROM quick_list ql
  JOIN restaurant r ON r.id = ql.restaurant_id
  CROSS JOIN LATERAL (
    SELECT COALESCE(NULLIF(TRIM(r.timezone), ''), $2) AS name,
           (CURRENT_TIMESTAMP AT TIME ZONE COALESCE(NULLIF(TRIM(r.timezone), ''), $2)) AS local_now
  ) tz
  WHERE ql.is_scheduled = true
    AND ql.status = 'ACTIVE'
    AND NOT EXISTS (
      SELECT 1
      FROM subscription sub
      WHERE sub.tenant_id = r.id
        AND sub.tenant_type = 'RESTAURANT'
        AND sub.status IN ('TRIALING', 'ACTIVE', 'PAST_DUE')
        AND sub.account_locked_at IS NOT NULL
    )
    AND ql.next_execution_date <= tz.local_now::date
    AND (
      ql.next_execution_date < tz.local_now::date
      OR (
        ql.next_execution_date = tz.local_now::date
        AND (
          ql.preferred_time IS NULL
          OR ql.preferred_time <= tz.local_now::time
        )
      )
    )
  ORDER BY ql.next_execution_date ASC, ql.preferred_time ASC NULLS LAST, ql.created_at ASC
  LIMIT $1
  FOR UPDATE OF ql SKIP LOCKED
`

/**
 * Execute scheduled quick lists and create orders if auto_create_order is true.
 * Due-date matching uses each restaurant's timezone; row locks and a per-list daily
 * execution ledger (keyed by that local date) make execution idempotent.
 */
export async function executeScheduledOrders() {
  try {
    logger.info('Checking for scheduled orders to execute (restaurant-local time)...')

    let executed = 0
    let errors = 0
    let skipped = 0

    for (;;) {
      const batchResult = await withTransaction(async (client) => {
        const { rows: scheduledLists } = await client.query(DUE_LISTS_SQL, [
          DUE_LISTS_BATCH_SIZE,
          getDefaultTenantTimezone(),
        ])
        if (scheduledLists.length === 0) {
          return { done: true, executed: 0, errors: 0, skipped: 0 }
        }

        let batchExecuted = 0
        let batchErrors = 0
        let batchSkipped = 0
        const postCommitNotifications = []

        for (const quickList of scheduledLists) {
          // Local calendar day of this restaurant (computed in SQL with the due check).
          const executionDate = quickList.local_today
          const nextExecutionDate = computeNextExecutionDate(quickList)

          const { rows: ledgerRows } = await client.query(
            `
            INSERT INTO quick_list_execution (
              quick_list_id, restaurant_id, execution_date, outcome
            ) VALUES ($1, $2, $3, 'skipped')
            ON CONFLICT (quick_list_id, execution_date) DO NOTHING
            RETURNING id
          `,
            [quickList.id, quickList.restaurant_id, executionDate]
          )

          if (ledgerRows.length === 0) {
            batchSkipped++
            await client.query(
              `
              UPDATE quick_list
              SET next_execution_date = $1,
                  last_execution_date = $2,
                  updated_at = now()
              WHERE id = $3
            `,
              [nextExecutionDate, executionDate, quickList.id]
            )
            continue
          }

          const ledgerId = ledgerRows[0].id

          await client.query(
            `
            UPDATE quick_list
            SET next_execution_date = $1,
                last_execution_date = $2,
                updated_at = now()
            WHERE id = $3
          `,
            [nextExecutionDate, executionDate, quickList.id]
          )

          let outcome = 'reminder'
          let errorMessage = null
          let aiAdjustments = null

          try {
            // Admin kill switch: with `ordering` off for this restaurant, a due list only
            // reminds instead of placing an order.
            const orderingEnabled = quickList.auto_create_order
              ? await isFeatureEnabledForTenant(quickList.restaurant_id, 'RESTAURANT', 'ordering')
              : false
            if (quickList.auto_create_order && orderingEnabled) {
              // Savepoint per list: a failed list must not abort the shared transaction,
              // otherwise the ledger/outcome writes below and every later list roll back too.
              const result = await withSavepoint(client, () =>
                createOrderFromQuickList(quickList, client, executionDate)
              )
              const orders = result?.orders
              aiAdjustments = result?.aiAdjustments ?? null
              if (result?.skippedUnfollowed?.length) {
                postCommitNotifications.push({
                  quickList,
                  notifyType: 'SKIPPED_UNFOLLOWED',
                  skipped: result.skippedUnfollowed,
                })
              }
              outcome = 'executed'
              if (orders?.length) {
                postCommitNotifications.push({
                  quickList,
                  notifyType: 'EXECUTED',
                  createdOrders: orders,
                })
              } else if (!result?.skippedUnfollowed?.length) {
                // Nothing placed only because every supplier was skipped: the skip notice
                // above is the whole story, so no "order created" message.
                postCommitNotifications.push({ quickList, notifyType: 'EXECUTED' })
              }
            } else {
              postCommitNotifications.push({ quickList, notifyType: 'REMINDER' })
            }
            batchExecuted++
          } catch (error) {
            outcome = 'failed'
            errorMessage = error.message
            batchErrors++
            logger.error(`Failed to execute scheduled quick list ${quickList.id}:`, error)
          }

          await client.query(
            `
            UPDATE quick_list_execution
            SET outcome = $1, error_message = $2, ai_adjustments = COALESCE($4::jsonb, ai_adjustments)
            WHERE id = $3
          `,
            [
              outcome,
              errorMessage,
              ledgerId,
              typeof aiAdjustments !== 'undefined' && aiAdjustments
                ? JSON.stringify(aiAdjustments)
                : null,
            ]
          )

          if (outcome === 'failed') {
            postCommitNotifications.push({ quickList, notifyType: 'FAILED' })
          }
        }

        return {
          done: scheduledLists.length < DUE_LISTS_BATCH_SIZE,
          executed: batchExecuted,
          errors: batchErrors,
          skipped: batchSkipped,
          postCommitNotifications,
        }
      })

      executed += batchResult.executed
      errors += batchResult.errors
      skipped += batchResult.skipped

      for (const entry of batchResult.postCommitNotifications ?? []) {
        const { quickList, notifyType, createdOrders, skipped } = entry
        try {
          if (notifyType === 'SKIPPED_UNFOLLOWED') {
            await notifyScheduledOrderSkippedUnfollowed(quickList, skipped)
            continue
          }
          await notifyScheduledOrderEvent(quickList, notifyType)
          if (createdOrders?.length) {
            for (const order of createdOrders) {
              await notifyOrderStatusChange(order, 'PLACED')
            }
          }
        } catch (notifyError) {
          logger.warn('Failed to send scheduled order notification', {
            error: notifyError.message,
            quickListId: quickList.id,
          })
        }
      }

      if (batchResult.done) break
    }

    if (executed === 0 && errors === 0 && skipped === 0) {
      logger.info('No scheduled orders to execute today')
    } else {
      logger.info('Scheduled orders execution completed', { executed, errors, skipped })
    }

    return { executed, errors, skipped }
  } catch (error) {
    logger.error('Error executing scheduled orders:', error)
    throw error
  }
}

/**
 * Create order from quick list items (within an open transaction when client is passed).
 * Unit prices come from resolveProductPricesBatch so restaurant contract prices win over catalog.
 */
export async function createOrderFromQuickList(quickList, client, executionDate = null) {
  const q = client ? client.query.bind(client) : query

  const { rows: items } = await q(
    `
    SELECT qli.*, p.name as product_name, p.sku
    FROM quick_list_item qli
    JOIN product p ON p.id = qli.product_id
    WHERE qli.quick_list_id = $1
    ORDER BY qli.created_at
  `,
    [quickList.id]
  )

  if (items.length === 0) {
    logger.warn(`Quick list ${quickList.id} has no items, skipping order creation`)
    return { orders: [], aiAdjustments: null }
  }

  const restaurantId = quickList.restaurant_id

  const smartResult = await applySmartQuantitiesToItems(restaurantId, quickList, items)
  const workingItems = smartResult.items
  const aiAdjustments = smartResult.adjustments

  const ordersToCreate = new Set(workingItems.map((item) => item.supplier_id)).size
  const scheduleLimit = await evaluateScheduledOrderLimit(restaurantId, ordersToCreate)

  if (!scheduleLimit.allowed) {
    const { limitCheck } = scheduleLimit
    const errorMessage = `Order limit exceeded: Cannot create ${ordersToCreate} order(s) as it would exceed your daily limit of ${limitCheck.limit} orders. Current usage: ${limitCheck.current}/${limitCheck.limit}. Please upgrade your subscription to obtain more features and higher order limits.`
    logger.warn(`Order limit exceeded for restaurant ${restaurantId}: ${errorMessage}`)
    throw new Error(errorMessage)
  }

  if (scheduleLimit.usesGrace) {
    logger.info('Scheduled order using daily grace slot', {
      restaurantId,
      excess: scheduleLimit.excess,
      graceUsed: scheduleLimit.graceUsed,
      graceLimit: scheduleLimit.graceLimit,
      quickListId: quickList.id,
    })
  }

  const supplierGroups = new Map()
  for (const item of workingItems) {
    if (!supplierGroups.has(item.supplier_id)) {
      supplierGroups.set(item.supplier_id, [])
    }
    supplierGroups.get(item.supplier_id).push(item)
  }

  // Follow required (spec §11.4): lock each supplier org shared and re-check in this
  // transaction. Unfollowed or blocked suppliers are skipped and the restaurant is told;
  // the other suppliers in the same run still get their orders.
  const { allowed, missing } = await lockAndPartitionOrderSuppliers(
    client || { query: q },
    restaurantId,
    [...supplierGroups.keys()]
  )
  const skippedUnfollowed = missing.map((m) => ({
    quickListId: quickList.id,
    supplierId: m.id,
    supplierName: m.name ?? null,
  }))
  if (skippedUnfollowed.length) {
    logger.info('Scheduled order skipped unfollowed suppliers', {
      quickListId: quickList.id,
      restaurantId,
      supplierIds: skippedUnfollowed.map((m) => m.supplierId),
    })
  }

  const createdOrders = []

  for (const [supplierId, supplierItems] of supplierGroups) {
    if (!allowed.has(supplierId)) continue
    const productIds = supplierItems.map((item) => item.product_id)

    const { rows: products } = await q(
      `
      SELECT p.id, p.sku, p.unit,
             COALESCE(pis.moq, 1) AS moq,
             COALESCE(pis.order_multiple, 1) AS order_multiple
      FROM product p
      LEFT JOIN product_inventory_settings pis ON pis.product_id = p.id
      WHERE p.id = ANY($1::uuid[])
    `,
      [productIds]
    )

    const productMap = new Map(products.map((p) => [p.id, p]))

    const resolvedPrices = await resolveProductPricesBatch(
      {
        restaurantId,
        items: supplierItems.map((item) => ({
          productId: item.product_id,
          supplierId,
          quantity: Number(item.quantity),
        })),
        date: executionDate || undefined,
      },
      q
    )
    const resolvedMap = new Map(resolvedPrices.map((r) => [r.productId, r]))

    let totalAmount = 0
    const orderItems = []

    for (const item of supplierItems) {
      const product = productMap.get(item.product_id)
      const resolved = resolvedMap.get(item.product_id)
      if (!product || resolved?.unitPrice == null) {
        logger.warn(`No valid price for product ${item.product_id}, skipping`)
        continue
      }

      const unitPrice = Number(resolved.unitPrice)
      const quantity = Number(item.quantity)
      try {
        // Same quantity rules as checkout; a line that breaks them would never be receivable.
        assertLineQuantityRules({
          quantity,
          moq: product.moq,
          orderMultiple: product.order_multiple,
          sku: product.sku,
          productId: product.id,
          unit: product.unit ?? null,
        })
      } catch (ruleError) {
        logger.warn('Scheduled order line skipped', {
          productId: item.product_id,
          reason: ruleError.message,
        })
        continue
      }
      const lineTotal = unitPrice * quantity
      totalAmount += lineTotal

      orderItems.push({
        productId: item.product_id,
        quantity,
        unitPrice,
        lineTotal,
        notes: item.notes || '',
        pricingSource: resolved.source || 'DEFAULT_PRICE',
        contractPriceId: resolved.contractPriceId || null,
        defaultCatalogPrice: resolved.defaultPrice ?? null,
        currency: resolved.currency || 'USD',
      })
    }

    if (orderItems.length === 0) {
      logger.warn(`No valid items for supplier ${supplierId}, skipping order`)
      continue
    }
    const currencies = [...new Set(orderItems.map((line) => line.currency))]
    if (currencies.length > 1) {
      throw new Error(
        `Mixed currencies in one supplier order are not supported (${currencies.join(', ')})`
      )
    }
    const {
      rows: [supplierProfile],
    } = await q(
      `SELECT id, organization_id, last_order_mode, last_order_cutoff_type, last_order_cutoff_time,
              last_order_cutoff_minutes, last_order_rollover_days, last_order_timezone
       FROM supplier WHERE id = $1`,
      [supplierId]
    )
    const deliveryResolution = resolveSupplierDeliveryDate(supplierProfile ?? {}, null)

    const {
      rows: [order],
    } = await q(
      `
      INSERT INTO customer_order (
        restaurant_id, status, total_amount, placed_at, placement_source,
        supplier_organization_id, branch_id, currency, requested_delivery_date
      ) VALUES ($1, 'PLACED', $2, now(), 'scheduled_quick_list', $3, $4, $5, $6::date)
      RETURNING *
    `,
      [
        restaurantId,
        totalAmount,
        supplierProfile?.organization_id || null,
        quickList.branch_id || null,
        currencies[0] || 'USD',
        deliveryResolution.deliveryDate,
      ]
    )

    const insertedItems = []
    for (const item of orderItems) {
      const {
        rows: [orderItem],
      } = await q(
        `
        INSERT INTO order_item (
          order_id, product_id, supplier_id, quantity, unit_price, line_total, notes,
          pricing_source, contract_price_id, default_catalog_price
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *
      `,
        [
          order.id,
          item.productId,
          supplierId,
          item.quantity,
          item.unitPrice,
          item.lineTotal,
          item.notes,
          item.pricingSource,
          item.contractPriceId,
          item.defaultCatalogPrice,
        ]
      )
      insertedItems.push(orderItem)
    }

    const { rows: supplierRows } = await q(`SELECT * FROM supplier WHERE id = $1`, [supplierId])
    const multiActive = await isFeatureEnabled(supplierId, 'SUPPLIER', 'multi_warehouse')
    await reserveStockForPlacedOrder(
      { query: q },
      {
        supplierId,
        supplier: supplierRows[0] || { id: supplierId },
        order: { ...order, restaurant_id: restaurantId },
        orderItems: insertedItems,
        multiWarehouseActive: multiActive,
        // Reserve like every other placement path so the shipped-order commit and a later
        // cancel stay symmetric for legacy (non-warehouse) suppliers.
        reserveLegacy: true,
        legacyLineItems: orderItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          reserve: true,
        })),
      }
    )

    createdOrders.push(order)
    logger.info(
      `Created order ${order.id} from quick list ${quickList.id} for supplier ${supplierId}`
    )
  }

  if (scheduleLimit.usesGrace && scheduleLimit.excess > 0) {
    await incrementUsage(
      restaurantId,
      'RESTAURANT',
      'scheduled_order_grace_per_day',
      scheduleLimit.excess
    )
  }

  return { orders: createdOrders, aiAdjustments, skippedUnfollowed }
}

/**
 * Compute next execution date based on frequency. The calendar math runs on a UTC-midnight
 * Date that stands for the restaurant-local calendar day, so "today" is the local day
 * (default: the list's schedule_timezone from the due query, else UTC).
 */
export function computeNextExecutionDate(
  quickList,
  timeZone = quickList?.schedule_timezone ?? null
) {
  let utcToday
  if (timeZone) {
    const [y, m, d] = getZonedParts(new Date(), timeZone).calendarDate.split('-').map(Number)
    utcToday = new Date(Date.UTC(y, m - 1, d))
  } else {
    const today = new Date()
    utcToday = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()))
  }
  let cursor = new Date(utcToday)
  let nextExecutionDate

  switch (quickList.frequency) {
    case 'DAILY': {
      cursor.setUTCDate(cursor.getUTCDate() + 1)
      nextExecutionDate = formatUtcDate(cursor)
      break
    }

    case 'WEEKLY': {
      cursor.setUTCDate(cursor.getUTCDate() + 7)
      nextExecutionDate = formatUtcDate(cursor)
      break
    }

    case 'WEEKLY_3X': {
      const dayNames = [
        'SUNDAY',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
      ]
      const currentDay = cursor.getUTCDay()
      const scheduledDays = normalizeDaysOfWeek(quickList.days_of_week) || []

      for (let i = 1; i <= 7; i++) {
        const nextDay = (currentDay + i) % 7
        const nextDayName = dayNames[nextDay]
        if (scheduledDays.includes(nextDayName)) {
          cursor.setUTCDate(cursor.getUTCDate() + i)
          nextExecutionDate = formatUtcDate(cursor)
          break
        }
      }

      if (!nextExecutionDate) {
        cursor.setUTCDate(cursor.getUTCDate() + 7)
        nextExecutionDate = formatUtcDate(cursor)
      }
      break
    }

    case 'BIWEEKLY': {
      cursor.setUTCDate(cursor.getUTCDate() + 14)
      nextExecutionDate = formatUtcDate(cursor)
      break
    }

    case 'MONTHLY': {
      cursor.setUTCMonth(cursor.getUTCMonth() + 1)
      nextExecutionDate = formatUtcDate(cursor)
      break
    }

    default: {
      cursor.setUTCDate(cursor.getUTCDate() + 7)
      nextExecutionDate = formatUtcDate(cursor)
    }
  }

  return nextExecutionDate
}

function formatUtcDate(date) {
  const y = date.getUTCFullYear()
  const m = String(date.getUTCMonth() + 1).padStart(2, '0')
  const d = String(date.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
