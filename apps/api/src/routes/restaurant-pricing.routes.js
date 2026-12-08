import express from 'express'
import { tenantFeatureGate } from '../lib/tenant-feature-gate.js'
import {
  requireAuth,
  requireRole,
  resolveTenantContext,
  resolveAdminContext,
  requirePermission,
  requireAnyPermission,
  getSupplierIdForRequest,
  getRestaurantIdForRequest,
} from '../lib/rbac.js'
import { query, withTransaction } from '../lib/db.js'
import {
  RelationshipError,
  RestaurantNotAvailableError,
  canSeeRestaurant,
  followExistsSql,
  blockedExistsSql,
  lockAndAssertRestaurantVisible,
} from '../lib/relationship.js'
import { getRestaurantTimezone, getSupplierTimezone } from '../lib/tenant-timezone.js'
import { logger } from '../lib/logger.js'
import { NotFoundError, ValidationError, sendClientError } from '../middlewares/errorHandler.js'
import {
  resolveProductPricesBatch,
  getDefaultCatalogPricesBatch,
} from '../services/resolve-product-price.service.js'
import { z } from 'zod'

const router = express.Router()

router.use(
  requireAuth,
  resolveTenantContext,
  resolveAdminContext,
  tenantFeatureGate('contract_pricing')
)

async function fireContractRecipeHook(pricing) {
  if (pricing?.price == null) return
  const { hookRecipeCostingAfterCatalogPriceChange } = await import(
    '../services/recipe-purchasing-hooks.service.js'
  )
  hookRecipeCostingAfterCatalogPriceChange(
    pricing.product_id,
    Number(pricing.price),
    'CONTRACT',
    pricing.restaurant_id
  )
}

const supplierRead = requireAnyPermission('CATALOG_VIEW', 'INVOICES_VIEW', 'ORDERS_VIEW')
const supplierWrite = requireAnyPermission('CATALOG_MANAGE', 'CATALOG_EDIT')
const restaurantRead = requirePermission('CATALOG_VIEW')

const pricingItemFields = {
  price: z.number().positive().optional(),
  currency: z.string().optional(),
  contractDiscountPercentage: z.number().min(0).max(100).optional(),
  contractStartDate: z.string().optional(),
  contractEndDate: z.string().optional(),
  agreementType: z.enum(['VOLUME', 'RELATIONSHIP', 'CUSTOM', 'SPECIAL']).optional(),
  minOrderQuantity: z.number().nonnegative().optional(),
  notes: z.string().optional(),
}

const requirePriceOrDiscount = (data, ctx) => {
  if (data.price == null && data.contractDiscountPercentage == null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Either price or contractDiscountPercentage is required',
    })
  }
}

const createPricingSchema = z
  .object({
    restaurantId: z.string().guid(),
    productId: z.string().guid(),
    ...pricingItemFields,
    currency: z.string().default('USD'),
    agreementType: z.enum(['VOLUME', 'RELATIONSHIP', 'CUSTOM', 'SPECIAL']).default('CUSTOM'),
  })
  .superRefine(requirePriceOrDiscount)

const updatePricingSchema = z.object({
  price: z.number().positive().optional(),
  contractDiscountPercentage: z.number().min(0).max(100).optional().nullable(),
  contractStartDate: z.string().optional().nullable(),
  contractEndDate: z.string().optional().nullable(),
  agreementType: z.enum(['VOLUME', 'RELATIONSHIP', 'CUSTOM', 'SPECIAL']).optional(),
  minOrderQuantity: z.number().nonnegative().optional().nullable(),
  isActive: z.boolean().optional(),
  notes: z.string().optional().nullable(),
})

const resolveSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().guid(),
        supplierId: z.string().guid(),
        quantity: z.number().positive().default(1),
      })
    )
    .min(1)
    .max(200),
})

const bulkCreateSchema = z.object({
  restaurantId: z.string().guid(),
  items: z
    .array(
      z
        .object({
          productId: z.string().guid(),
          ...pricingItemFields,
        })
        .superRefine(requirePriceOrDiscount)
    )
    .min(1)
    .max(500),
})

function calendarDateKey(value) {
  if (value == null || value === '') return null
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getFullYear()
    const month = String(value.getMonth() + 1).padStart(2, '0')
    const day = String(value.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }
  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/)
  return match ? match[1] : null
}

function mapPricingRow(row) {
  return {
    ...row,
    price: row.price != null ? Number(row.price) : null,
    contract_discount_percentage:
      row.contract_discount_percentage != null ? Number(row.contract_discount_percentage) : null,
    min_order_quantity: row.min_order_quantity != null ? Number(row.min_order_quantity) : null,
    contract_start_date: calendarDateKey(row.contract_start_date),
    contract_end_date: calendarDateKey(row.contract_end_date),
  }
}

function validateContractDateRange(startDate, endDate) {
  const start = calendarDateKey(startDate)
  const end = calendarDateKey(endDate)
  if (!start || !end) return
  if (end < start) {
    throw new ValidationError('contractEndDate must be on or after contractStartDate')
  }
}

/** When price is omitted, derive from catalog × (1 − discount/100). Explicit price always wins. */
function computePriceFromCatalogDiscount(catalogAmount, discountPercent) {
  const catalog = Number(catalogAmount)
  const pct = Number(discountPercent)
  if (!Number.isFinite(catalog) || catalog <= 0) {
    throw new ValidationError('Cannot derive contract price: product has no catalog price')
  }
  return Math.round(catalog * (1 - pct / 100) * 100) / 100
}

async function resolveContractUpsertPrice(productId, price, contractDiscountPercentage) {
  if (price != null) {
    return {
      price,
      contractDiscountPercentage: contractDiscountPercentage ?? null,
    }
  }
  if (contractDiscountPercentage == null) {
    throw new ValidationError('Either price or contractDiscountPercentage is required')
  }
  const catalogMap = await getDefaultCatalogPricesBatch([productId])
  const catalog = catalogMap.get(productId)
  return {
    price: computePriceFromCatalogDiscount(catalog?.amount, contractDiscountPercentage),
    contractDiscountPercentage,
  }
}

async function resolveBulkContractPrices(items) {
  const needsCatalog = items.filter(
    (item) => item.price == null && item.contractDiscountPercentage != null
  )
  const catalogMap =
    needsCatalog.length > 0
      ? await getDefaultCatalogPricesBatch(needsCatalog.map((i) => i.productId))
      : new Map()

  return items.map((item) => {
    if (item.price != null) {
      return {
        ...item,
        price: item.price,
        contractDiscountPercentage: item.contractDiscountPercentage ?? null,
      }
    }
    const catalog = catalogMap.get(item.productId)
    return {
      ...item,
      price: computePriceFromCatalogDiscount(catalog?.amount, item.contractDiscountPercentage),
      contractDiscountPercentage: item.contractDiscountPercentage ?? null,
    }
  })
}

function dedupeBulkItemsByProductId(items) {
  const byProductId = new Map()
  for (const item of items) {
    byProductId.set(item.productId, item)
  }
  return [...byProductId.values()]
}

/**
 * Contracts need a current follow and no block (spec §6.2 item 8, D9). Checked before any
 * product or restaurant lookup; unknown and not-allowed restaurants get the same 404
 * RESTAURANT_NOT_AVAILABLE. Writes re-check under the shared relationship lock.
 */
async function assertRestaurantEligibleForContract(supplierId, restaurantId) {
  if (!(await canSeeRestaurant(restaurantId, supplierId))) {
    throw new RestaurantNotAvailableError()
  }
}

function relationshipErrorResponse(res, req, error) {
  return res.status(error.statusCode).json({
    ok: false,
    data: null,
    error: { name: error.code, message: error.message },
    requestId: req.requestId,
  })
}

// Restaurant: resolve prices for cart preview (must be before /:id)
router.post('/resolve', requireRole(['RESTAURANT', 'ADMIN']), restaurantRead, async (req, res) => {
  try {
    const { items } = resolveSchema.parse(req.body)
    const restaurantId = await getRestaurantIdForRequest(req)
    if (!restaurantId) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'Restaurant workspace not found' },
        requestId: req.requestId,
      })
    }

    const resolved = await resolveProductPricesBatch({ restaurantId, items })
    res.json({
      ok: true,
      data: { items: resolved },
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
          message: 'Invalid resolve payload',
          details: error.issues,
        },
        requestId: req.requestId,
      })
    }
    logger.error({ message: 'Resolve contract prices error', error: error.message })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to resolve prices' },
      requestId: req.requestId,
    })
  }
})

// Restaurant: view own contract prices
router.get(
  '/my-pricing',
  requireRole(['RESTAURANT', 'ADMIN']),
  restaurantRead,
  async (req, res) => {
    try {
      const { supplierId, productId, q } = req.query
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Restaurant workspace not found' },
          requestId: req.requestId,
        })
      }

      const timeZone = await getRestaurantTimezone(restaurantId)
      const today = '(now() AT TIME ZONE $2)::date'
      const conditions = [
        'rp.restaurant_id = $1',
        'rp.is_active = true',
        `(rp.contract_end_date IS NULL OR rp.contract_end_date >= ${today})`,
        `(rp.contract_start_date IS NULL OR rp.contract_start_date <= ${today})`,
      ]
      const params = [restaurantId, timeZone]
      let idx = 3

      if (supplierId) {
        conditions.push(`rp.supplier_id = $${idx++}`)
        params.push(supplierId)
      }
      if (productId) {
        conditions.push(`rp.product_id = $${idx++}`)
        params.push(productId)
      }
      if (q) {
        conditions.push(`(p.name ILIKE $${idx} OR p.sku ILIKE $${idx} OR s.name ILIKE $${idx})`)
        params.push(`%${q}%`)
        idx++
      }

      const { rows } = await query(
        `
        SELECT
          rp.*,
          p.name as product_name,
          p.sku as product_sku,
          p.supplier_id,
          s.name as supplier_name,
          pr.amount as catalog_price
        FROM restaurant_pricing rp
        JOIN product p ON p.id = rp.product_id
        JOIN supplier s ON s.id = rp.supplier_id
        LEFT JOIN LATERAL (
          SELECT amount FROM price
          WHERE product_id = p.id
            AND valid_from <= now() AND (valid_to IS NULL OR valid_to >= now())
          ORDER BY (CASE WHEN COALESCE(min_qty, 1) <= 1 THEN 0 ELSE 1 END), valid_from DESC
          LIMIT 1
        ) pr ON true
        WHERE ${conditions.join(' AND ')}
        ORDER BY s.name, p.name
        LIMIT 500
        `,
        params,
        req
      )

      const pricing = rows.map(mapPricingRow)
      const bySupplier = {}
      for (const row of pricing) {
        const supplierKey = row.supplier_id || row.supplier_name
        if (!bySupplier[supplierKey]) {
          bySupplier[supplierKey] = {
            supplier_id: row.supplier_id,
            supplier_name: row.supplier_name,
            product_count: 0,
            products: [],
          }
        }
        bySupplier[supplierKey].product_count++
        bySupplier[supplierKey].products.push(row)
      }

      res.json({
        ok: true,
        data: { pricing, summary: Object.values(bySupplier) },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({ message: 'Get my pricing error', error: error.message })
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to get restaurant pricing' },
        requestId: req.requestId,
      })
    }
  }
)

// Supplier: list contract prices with filters
router.get('/', requireRole(['SUPPLIER', 'ADMIN']), supplierRead, async (req, res) => {
  try {
    const supplierId = await getSupplierIdForRequest(req)
    if (!supplierId) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'Supplier workspace not found' },
        requestId: req.requestId,
      })
    }

    const { restaurantId, productId, q, status = 'all' } = req.query
    const timeZone = await getSupplierTimezone(supplierId)
    const today = '(now() AT TIME ZONE $2)::date'
    // $2 (timezone) is bound even when no status filter uses it; keep it referenced.
    // Contracts for restaurants that no longer follow (or blocked) stay in the DB, hidden.
    const conditions = [
      'rp.supplier_id = $1',
      followExistsSql('rp.restaurant_id', 'rp_s'),
      `NOT ${blockedExistsSql('rp.restaurant_id', 'rp_s')}`,
    ]
    const params = [supplierId, timeZone]
    let idx = 3

    if (restaurantId) {
      conditions.push(`rp.restaurant_id = $${idx++}`)
      params.push(restaurantId)
    }
    if (productId) {
      conditions.push(`rp.product_id = $${idx++}`)
      params.push(productId)
    }
    if (q) {
      conditions.push(`(r.name ILIKE $${idx} OR p.name ILIKE $${idx} OR p.sku ILIKE $${idx})`)
      params.push(`%${q}%`)
      idx++
    }
    conditions.push('$2::text IS NOT NULL')
    if (status === 'active') {
      conditions.push('rp.is_active = true')
      conditions.push(`(rp.contract_end_date IS NULL OR rp.contract_end_date >= ${today})`)
      conditions.push(`(rp.contract_start_date IS NULL OR rp.contract_start_date <= ${today})`)
    } else if (status === 'inactive') {
      conditions.push('rp.is_active = false')
    } else if (status === 'expired') {
      // Date-expired only (includes inactive rows); UI labels inactive separately from expired.
      conditions.push(`rp.contract_end_date IS NOT NULL AND rp.contract_end_date < ${today}`)
    }

    const { rows } = await query(
      `
      SELECT
        rp.*,
        r.name as restaurant_name,
        r.contact_email as restaurant_email,
        p.name as product_name,
        p.sku as product_sku,
        pr.amount as catalog_price
      FROM restaurant_pricing rp
      JOIN supplier rp_s ON rp_s.id = rp.supplier_id
      JOIN restaurant r ON r.id = rp.restaurant_id
      JOIN product p ON p.id = rp.product_id
      LEFT JOIN LATERAL (
        SELECT amount FROM price
        WHERE product_id = p.id
          AND valid_from <= now() AND (valid_to IS NULL OR valid_to >= now())
        ORDER BY (CASE WHEN COALESCE(min_qty, 1) <= 1 THEN 0 ELSE 1 END), valid_from DESC
        LIMIT 1
      ) pr ON true
      WHERE ${conditions.join(' AND ')}
      ORDER BY r.name, p.name
      `,
      params
    )

    res.json({
      ok: true,
      data: { pricing: rows.map(mapPricingRow) },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    logger.error({ message: 'Get restaurant pricing error', error: error.message })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to get restaurant pricing' },
      requestId: req.requestId,
    })
  }
})

// Supplier: create or upsert contract price
router.post('/', requireRole(['SUPPLIER', 'ADMIN']), supplierWrite, async (req, res) => {
  try {
    const pricingData = createPricingSchema.parse(req.body)
    const supplierId = await getSupplierIdForRequest(req)
    if (!supplierId) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'Supplier workspace not found' },
        requestId: req.requestId,
      })
    }

    await assertRestaurantEligibleForContract(supplierId, pricingData.restaurantId)

    const { rows: products } = await query(
      'SELECT id FROM product WHERE id = $1 AND supplier_id = $2',
      [pricingData.productId, supplierId]
    )
    if (products.length === 0) {
      throw new NotFoundError('Product not found or does not belong to supplier')
    }
    validateContractDateRange(pricingData.contractStartDate, pricingData.contractEndDate)

    // Explicit price is authoritative; discount % derives from catalog only when price is omitted.
    const resolvedPrice = await resolveContractUpsertPrice(
      pricingData.productId,
      pricingData.price,
      pricingData.contractDiscountPercentage
    )
    const catalogForCurrency = await getDefaultCatalogPricesBatch([pricingData.productId])
    const catalogCurrency = catalogForCurrency.get(pricingData.productId)?.currency
    const currency =
      pricingData.currency && pricingData.currency !== 'USD'
        ? pricingData.currency
        : catalogCurrency || pricingData.currency || 'USD'

    const {
      rows: [pricing],
    } = await withTransaction(async (client) => {
      await lockAndAssertRestaurantVisible(client, pricingData.restaurantId, supplierId)
      return client.query(
        `
      INSERT INTO restaurant_pricing (
        supplier_id, restaurant_id, product_id, price, currency,
        contract_discount_percentage, contract_start_date, contract_end_date,
        agreement_type, min_order_quantity, notes, is_active
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, true)
      ON CONFLICT (supplier_id, restaurant_id, product_id)
      DO UPDATE SET
        price = EXCLUDED.price,
        currency = EXCLUDED.currency,
        contract_discount_percentage = COALESCE(EXCLUDED.contract_discount_percentage, restaurant_pricing.contract_discount_percentage),
        contract_start_date = COALESCE(EXCLUDED.contract_start_date, restaurant_pricing.contract_start_date),
        contract_end_date = COALESCE(EXCLUDED.contract_end_date, restaurant_pricing.contract_end_date),
        agreement_type = EXCLUDED.agreement_type,
        min_order_quantity = COALESCE(EXCLUDED.min_order_quantity, restaurant_pricing.min_order_quantity),
        notes = COALESCE(EXCLUDED.notes, restaurant_pricing.notes),
        is_active = true,
        updated_at = now()
      RETURNING *
      `,
        [
          supplierId,
          pricingData.restaurantId,
          pricingData.productId,
          resolvedPrice.price,
          currency,
          resolvedPrice.contractDiscountPercentage,
          pricingData.contractStartDate || null,
          pricingData.contractEndDate || null,
          pricingData.agreementType,
          pricingData.minOrderQuantity ?? null,
          pricingData.notes || null,
        ]
      )
    })

    logger.info('Restaurant pricing upserted', {
      supplierId,
      restaurantId: pricingData.restaurantId,
      productId: pricingData.productId,
    })

    await fireContractRecipeHook(pricing)

    res.json({
      ok: true,
      data: { pricing: mapPricingRow(pricing) },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof RelationshipError) return relationshipErrorResponse(res, req, error)
    if (error instanceof NotFoundError) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: error.message },
        requestId: req.requestId,
      })
    }
    if (error instanceof ValidationError) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: error.message },
        requestId: req.requestId,
      })
    }
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: {
          name: 'VALIDATION_ERROR',
          message: 'Invalid pricing data',
          details: error.issues,
        },
        requestId: req.requestId,
      })
    }
    logger.error({ message: 'Create restaurant pricing error', error: error.message })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to create restaurant pricing' },
      requestId: req.requestId,
    })
  }
})

// Supplier: bulk set prices for one restaurant
router.post('/bulk', requireRole(['SUPPLIER', 'ADMIN']), supplierWrite, async (req, res) => {
  try {
    const bulkData = bulkCreateSchema.parse(req.body)
    const supplierId = await getSupplierIdForRequest(req)
    if (!supplierId) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'Supplier workspace not found' },
        requestId: req.requestId,
      })
    }

    await assertRestaurantEligibleForContract(supplierId, bulkData.restaurantId)

    const items = dedupeBulkItemsByProductId(bulkData.items)
    for (const item of items) {
      validateContractDateRange(item.contractStartDate, item.contractEndDate)
    }

    const resolvedItems = await resolveBulkContractPrices(items)

    const productIds = resolvedItems.map((i) => i.productId)
    const { rows: ownedProducts } = await query(
      'SELECT id FROM product WHERE id = ANY($1::uuid[]) AND supplier_id = $2',
      [productIds, supplierId]
    )
    if (ownedProducts.length !== new Set(productIds).size) {
      throw new ValidationError('One or more products do not belong to this supplier')
    }

    const created = []
    if (resolvedItems.length > 0) {
      const { rows: inserted } = await withTransaction(async (client) => {
        await lockAndAssertRestaurantVisible(client, bulkData.restaurantId, supplierId)
        return client.query(
          `
        INSERT INTO restaurant_pricing (
          supplier_id, restaurant_id, product_id, price, currency,
          contract_discount_percentage, contract_start_date, contract_end_date,
          agreement_type, min_order_quantity, notes, is_active
        )
        SELECT
          $1,
          $2,
          t.product_id,
          t.price,
          t.currency,
          t.contract_discount_percentage,
          t.contract_start_date,
          t.contract_end_date,
          t.agreement_type,
          t.min_order_quantity,
          t.notes,
          true
        FROM unnest(
          $3::uuid[],
          $4::numeric[],
          $5::text[],
          $6::numeric[],
          $7::date[],
          $8::date[],
          $9::text[],
          $10::numeric[],
          $11::text[]
        ) AS t(
          product_id,
          price,
          currency,
          contract_discount_percentage,
          contract_start_date,
          contract_end_date,
          agreement_type,
          min_order_quantity,
          notes
        )
        ON CONFLICT (supplier_id, restaurant_id, product_id)
        DO UPDATE SET
          price = EXCLUDED.price,
          currency = EXCLUDED.currency,
          contract_discount_percentage = COALESCE(EXCLUDED.contract_discount_percentage, restaurant_pricing.contract_discount_percentage),
          contract_start_date = COALESCE(EXCLUDED.contract_start_date, restaurant_pricing.contract_start_date),
          contract_end_date = COALESCE(EXCLUDED.contract_end_date, restaurant_pricing.contract_end_date),
          agreement_type = EXCLUDED.agreement_type,
          min_order_quantity = COALESCE(EXCLUDED.min_order_quantity, restaurant_pricing.min_order_quantity),
          notes = COALESCE(EXCLUDED.notes, restaurant_pricing.notes),
          is_active = true,
          updated_at = now()
        RETURNING *
        `,
          [
            supplierId,
            bulkData.restaurantId,
            resolvedItems.map((i) => i.productId),
            resolvedItems.map((i) => i.price),
            resolvedItems.map((i) => i.currency || 'USD'),
            resolvedItems.map((i) => i.contractDiscountPercentage ?? null),
            resolvedItems.map((i) => i.contractStartDate || null),
            resolvedItems.map((i) => i.contractEndDate || null),
            resolvedItems.map((i) => i.agreementType || 'CUSTOM'),
            resolvedItems.map((i) => i.minOrderQuantity ?? null),
            resolvedItems.map((i) => i.notes || null),
          ]
        )
      })
      created.push(...inserted.map(mapPricingRow))
      for (const row of inserted) {
        await fireContractRecipeHook(row)
      }
    }

    res.json({
      ok: true,
      data: { pricing: created, count: created.length },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof RelationshipError) return relationshipErrorResponse(res, req, error)
    if (error instanceof NotFoundError || error instanceof ValidationError) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: { name: 'VALIDATION_ERROR', message: error.message },
        requestId: req.requestId,
      })
    }
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: {
          name: 'VALIDATION_ERROR',
          message: 'Invalid bulk pricing data',
          details: error.issues,
        },
        requestId: req.requestId,
      })
    }
    logger.error({ message: 'Bulk restaurant pricing error', error: error.message })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to bulk create pricing' },
      requestId: req.requestId,
    })
  }
})

router.patch('/:id', requireRole(['SUPPLIER', 'ADMIN']), supplierWrite, async (req, res) => {
  try {
    const { id } = req.params
    const updateData = updatePricingSchema.parse(req.body)
    const supplierId = await getSupplierIdForRequest(req)
    if (!supplierId) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'Supplier workspace not found' },
        requestId: req.requestId,
      })
    }

    const updateFields = []
    const updateValues = []
    let paramIndex = 1

    const fieldMap = {
      price: 'price',
      contractDiscountPercentage: 'contract_discount_percentage',
      contractStartDate: 'contract_start_date',
      contractEndDate: 'contract_end_date',
      agreementType: 'agreement_type',
      minOrderQuantity: 'min_order_quantity',
      isActive: 'is_active',
      notes: 'notes',
    }

    for (const [key, column] of Object.entries(fieldMap)) {
      if (updateData[key] !== undefined) {
        updateFields.push(`${column} = $${paramIndex++}`)
        updateValues.push(updateData[key])
      }
    }

    if (updateFields.length === 0) {
      throw new ValidationError('No fields to update')
    }

    // Unknown contract ids and contracts of restaurants that no longer follow (or blocked)
    // get the same 404 RESTAURANT_NOT_AVAILABLE (spec §6.2 item 8).
    const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    if (!UUID_RE.test(String(id))) throw new RestaurantNotAvailableError()
    const { rows: existingRows } = await query(
      `
      SELECT restaurant_id, product_id, contract_start_date, contract_end_date
      FROM restaurant_pricing
      WHERE id = $1 AND supplier_id = $2
      `,
      [id, supplierId]
    )
    if (!existingRows.length) throw new RestaurantNotAvailableError()
    const existing = existingRows[0]
    await assertRestaurantEligibleForContract(supplierId, existing.restaurant_id)

    if (updateData.contractDiscountPercentage !== undefined && updateData.price === undefined) {
      const resolvedPrice = await resolveContractUpsertPrice(
        existing.product_id,
        null,
        updateData.contractDiscountPercentage
      )
      updateFields.push(`price = $${paramIndex++}`)
      updateValues.push(resolvedPrice.price)
      // Derived price must still fire recipe costing (same as explicit price PATCH).
      updateData.price = resolvedPrice.price
    }

    if (updateData.contractStartDate !== undefined || updateData.contractEndDate !== undefined) {
      const mergedStart =
        updateData.contractStartDate !== undefined
          ? updateData.contractStartDate
          : existing?.contract_start_date
      const mergedEnd =
        updateData.contractEndDate !== undefined
          ? updateData.contractEndDate
          : existing?.contract_end_date
      validateContractDateRange(mergedStart, mergedEnd)
    }

    updateFields.push('updated_at = now()')
    updateValues.push(id, supplierId)

    const {
      rows: [pricing],
    } = await withTransaction(async (client) => {
      await lockAndAssertRestaurantVisible(client, existing.restaurant_id, supplierId)
      return client.query(
        `
      UPDATE restaurant_pricing
      SET ${updateFields.join(', ')}
      WHERE id = $${paramIndex} AND supplier_id = $${paramIndex + 1}
      RETURNING *
      `,
        updateValues
      )
    })

    if (!pricing) {
      throw new NotFoundError('Pricing not found')
    }

    if (updateData.price != null) {
      await fireContractRecipeHook(pricing)
    }

    res.json({
      ok: true,
      data: { pricing: mapPricingRow(pricing) },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof RelationshipError) return relationshipErrorResponse(res, req, error)
    if (error instanceof NotFoundError || error instanceof ValidationError) {
      return res.status(error instanceof NotFoundError ? 404 : 400).json({
        ok: false,
        data: null,
        error: {
          name: error instanceof NotFoundError ? 'NOT_FOUND' : 'VALIDATION_ERROR',
          message: error.message,
        },
        requestId: req.requestId,
      })
    }
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        ok: false,
        data: null,
        error: {
          name: 'VALIDATION_ERROR',
          message: 'Invalid pricing data',
          details: error.issues,
        },
        requestId: req.requestId,
      })
    }
    logger.error({ message: 'Update restaurant pricing error', error: error.message })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to update restaurant pricing' },
      requestId: req.requestId,
    })
  }
})

router.delete('/:id', requireRole(['SUPPLIER', 'ADMIN']), supplierWrite, async (req, res) => {
  try {
    const { id } = req.params
    const supplierId = await getSupplierIdForRequest(req)
    if (!supplierId) {
      return res.status(403).json({
        ok: false,
        data: null,
        error: { name: 'FORBIDDEN', message: 'Supplier workspace not found' },
        requestId: req.requestId,
      })
    }

    const {
      rows: [pricing],
    } = await query(
      `
      UPDATE restaurant_pricing
      SET is_active = false, updated_at = now()
      WHERE id = $1 AND supplier_id = $2
      RETURNING *
      `,
      [id, supplierId]
    )

    if (!pricing) {
      throw new NotFoundError('Pricing not found')
    }

    res.json({
      ok: true,
      data: { pricing: mapPricingRow(pricing) },
      error: null,
      requestId: req.requestId,
    })
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({
        ok: false,
        data: null,
        error: { name: 'NOT_FOUND', message: error.message },
        requestId: req.requestId,
      })
    }
    logger.error({ message: 'Deactivate restaurant pricing error', error: error.message })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: { name: 'INTERNAL_ERROR', message: 'Failed to deactivate pricing' },
      requestId: req.requestId,
    })
  }
})

export { router as restaurantPricingRoutes }
