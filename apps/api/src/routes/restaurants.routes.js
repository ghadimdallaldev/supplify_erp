import express from 'express'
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
import { requireFeature } from '../lib/subscription.js'
import { query } from '../lib/db.js'
import { logger } from '../lib/logger.js'
import {
  ValidationError,
  NotFoundError,
  ForbiddenError,
  sendClientError,
} from '../middlewares/errorHandler.js'
import { createPendingActivationSubscription } from '../lib/billing/subscription-activation.js'
import { ensureTenantSystemRoles } from '../lib/tenant-roles.js'
import { z } from 'zod'
import { buildWhitelistedUpdate } from '../lib/safe-update.js'
import { deliveredOrderStatusInSql } from '../lib/order-statuses.js'
import { invalidateTenantProfileCache } from '../lib/tenant-profile-cache.js'
import {
  getTenantBranding,
  updateTenantBranding,
  updateTenantLogo,
} from '../services/branding.service.js'
import { brandingUpdateSchema } from './suppliers/suppliers.helpers.js'
import { normalizeBusinessType } from '../lib/restaurant-targeting.js'
import { presentRestaurant, canChangeTenantContactEmail } from '../lib/tenant-profile-redaction.js'
import { tenantFeatureGate } from '../lib/tenant-feature-gate.js'
import { canSeeRestaurant, restaurantNotAvailable } from '../lib/relationship.js'
import { partialPatch } from '../lib/zod-partial.js'

const router = express.Router()

function restaurantsDirectoryGuard(req, res, next) {
  const role = req.userData?.role
  if (role === 'ADMIN') {
    return requireAnyPermission('ADMIN_TENANTS', 'ADMIN_ACCESS')(req, res, next)
  }
  if (role === 'SUPPLIER') {
    return requirePermission('ORDERS_VIEW')(req, res, next)
  }
  return next()
}

function restaurantByIdGuard(req, res, next) {
  const role = req.userData?.role
  if (role === 'ADMIN') {
    return requireAnyPermission('ADMIN_TENANTS', 'ADMIN_ACCESS')(req, res, next)
  }
  if (role === 'SUPPLIER') {
    return requirePermission('ORDERS_VIEW')(req, res, next)
  }
  return next()
}

// Validation schemas
const restaurantCreateSchema = z.object({
  name: z.string().min(1).max(200),
  slug: z
    .string()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  tradeLicenseNo: z.string().max(50).optional(),
  contactEmail: z.string().email(),
  phone: z.string().max(20).optional(),
  businessType: z.string().max(64).optional(),
  address: z
    .object({
      street: z.string().optional(),
      city: z.string().optional(),
      area: z.string().optional(),
      region: z.string().optional(),
      country: z.string().optional(),
    })
    .optional(),
})

const restaurantUpdateSchema = partialPatch(restaurantCreateSchema).extend({
  taxId: z.string().max(50).optional(),
  vatNumber: z.string().max(50).optional(),
  deliveryInstructions: z.string().max(2000).optional(),
})

const restaurantListSchema = z.object({
  q: z.string().optional(),
  city: z.string().optional(),
  limit: z
    .string()
    .transform((val) => parseInt(val, 10))
    .prefault('20'),
  offset: z
    .string()
    .transform((val) => parseInt(val, 10))
    .prefault('0'),
})

// List restaurants for a supplier: followers of its organisation that have not blocked it
// (spec §6.2 item 6). Past customers who unfollowed are not listed; their names stay on the
// supplier's own order and invoice records.
router.get(
  '/',
  requireAuth,
  resolveTenantContext,
  tenantFeatureGate('customer_directory'),
  resolveAdminContext,
  restaurantsDirectoryGuard,
  async (req, res) => {
    try {
      const params = restaurantListSchema.parse(req.query)

      const whereConditions = []
      const queryParams = []
      let paramIndex = 1
      let supplierParamIndex = null

      // Role-based filtering
      const supplierId = await getSupplierIdForRequest(req)
      if (!supplierId) {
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

      const orgOf = `(SELECT COALESCE(s_org.organization_id, s_org.id) FROM supplier s_org WHERE s_org.id = $${paramIndex})`
      whereConditions.push(`
        id IN (
          SELECT sf.restaurant_id FROM supplier_follow sf WHERE sf.supplier_org_id = ${orgOf}
        )
        AND id NOT IN (
          SELECT sb.restaurant_id FROM supplier_blocklist sb WHERE sb.supplier_org_id = ${orgOf}
        )
      `)
      queryParams.push(supplierId)
      supplierParamIndex = paramIndex
      paramIndex++

      // Text search
      if (params.q) {
        whereConditions.push(`LOWER(name) LIKE $${paramIndex}`)
        queryParams.push(`%${params.q.toLowerCase()}%`)
        paramIndex++
      }

      // City filter
      if (params.city) {
        whereConditions.push(`address_json->>'city' = $${paramIndex}`)
        queryParams.push(params.city)
        paramIndex++
      }

      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : ''

      const statsSelect =
        supplierParamIndex != null
          ? `
        (SELECT COUNT(DISTINCT o.id)::int
         FROM customer_order o
         JOIN order_item oi ON oi.order_id = o.id
         WHERE o.restaurant_id = r.id AND oi.supplier_id = $${supplierParamIndex}
        ) as total_orders,
        (SELECT COALESCE(SUM(oi.line_total), 0)
         FROM customer_order o
         JOIN order_item oi ON oi.order_id = o.id
         WHERE o.restaurant_id = r.id
           AND oi.supplier_id = $${supplierParamIndex}
           AND ${deliveredOrderStatusInSql('o.status')}
        ) as total_spent,
        (
          SELECT json_build_object(
            'id', o.id,
            'status', o.status,
            'total_amount', (
              SELECT COALESCE(SUM(oi2.line_total), 0)
              FROM order_item oi2
              WHERE oi2.order_id = o.id AND oi2.supplier_id = $${supplierParamIndex}
            ),
            'placed_at', o.placed_at,
            'created_at', o.created_at
          )
          FROM customer_order o
          WHERE o.restaurant_id = r.id
            AND EXISTS (
              SELECT 1 FROM order_item oi
              WHERE oi.order_id = o.id AND oi.supplier_id = $${supplierParamIndex}
            )
          ORDER BY COALESCE(o.placed_at, o.created_at) DESC
          LIMIT 1
        ) as latest_order`
          : `
        (SELECT COUNT(*) FROM customer_order WHERE restaurant_id = r.id) as total_orders,
        (SELECT COALESCE(SUM(total_amount), 0) FROM customer_order WHERE restaurant_id = r.id AND ${deliveredOrderStatusInSql()}) as total_spent,
        (
          SELECT json_build_object(
            'id', o.id,
            'status', o.status,
            'total_amount', o.total_amount,
            'placed_at', o.placed_at,
            'created_at', o.created_at
          )
          FROM customer_order o
          WHERE o.restaurant_id = r.id
          ORDER BY COALESCE(o.placed_at, o.created_at) DESC
          LIMIT 1
        ) as latest_order`

      const sql = `
      SELECT 
        r.*,
        ${statsSelect}
      FROM restaurant r
      ${whereClause}
      ORDER BY r.created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `

      queryParams.push(params.limit, params.offset)

      const { rows } = await query(sql, queryParams)

      // Parse latest_order JSON and format the response
      const restaurantsWithLatestOrder = rows.map((row) => {
        const restaurant = presentRestaurant(req, row)
        return {
          ...restaurant,
          totalOrders: parseInt(row.total_orders || 0),
          totalSpent: parseFloat(row.total_spent || 0),
          latestOrder: row.latest_order
            ? {
                ...row.latest_order,
                total_amount: parseFloat(row.latest_order.total_amount || 0),
              }
            : null,
        }
      })

      // Get total count
      const countSql = `SELECT COUNT(*) as total FROM restaurant ${whereClause}`
      const countParams = queryParams.slice(0, -2)
      const { rows: countRows } = await query(countSql, countParams)

      res.json({
        ok: true,
        data: {
          restaurants: restaurantsWithLatestOrder,
          pagination: {
            total: parseInt(countRows[0].total),
            limit: params.limit,
            offset: params.offset,
          },
        },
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
            message: 'Invalid query parameters',
            details: error.issues,
          },
          requestId: req.requestId,
        })
      }

      logger.error('List restaurants error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to list restaurants',
        },
        requestId: req.requestId,
      })
    }
  }
)

// Get current restaurant (for settings page) — must be before /:id so "me" is not treated as an id
router.get(
  '/me',
  requireAuth,
  resolveTenantContext,
  requireRole(['RESTAURANT']),
  async (req, res) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: {
            name: 'NOT_FOUND',
            message: 'Restaurant workspace not found for user',
          },
          requestId: req.requestId,
        })
      }
      const { rows: restaurants } = await query('SELECT * FROM restaurant WHERE id = $1', [
        restaurantId,
      ])

      if (restaurants.length === 0) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: {
            name: 'NOT_FOUND',
            message: 'Restaurant not found',
          },
          requestId: req.requestId,
        })
      }

      res.json({
        ok: true,
        data: { restaurant: presentRestaurant(req, restaurants[0]) },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error('Get restaurant error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to get restaurant',
        },
        requestId: req.requestId,
      })
    }
  }
)

router.get(
  '/me/branding',
  requireAuth,
  resolveTenantContext,
  requireRole(['RESTAURANT']),
  requirePermission('SETTINGS_VIEW'),
  requireFeature(
    'custom_branding',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new NotFoundError('Restaurant not found')
      const branding = await getTenantBranding(restaurantId, 'RESTAURANT')
      res.json({ ok: true, data: { branding }, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

router.patch(
  '/me/branding',
  requireAuth,
  resolveTenantContext,
  requireRole(['RESTAURANT']),
  requirePermission('SETTINGS_EDIT'),
  requireFeature(
    'custom_branding',
    (req) => req.tenantContext?.tenantId,
    (req) => req.tenantContext?.tenantType
  ),
  async (req, res, next) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) throw new NotFoundError('Restaurant not found')
      const body = brandingUpdateSchema.parse(req.body)
      const branding = await updateTenantBranding(restaurantId, 'RESTAURANT', body)
      invalidateTenantProfileCache(restaurantId, 'RESTAURANT')
      res.json({ ok: true, data: { branding }, error: null, requestId: req.requestId })
    } catch (err) {
      next(err)
    }
  }
)

// Delivery destination coordinates (ETA readiness)
router.get(
  '/me/delivery-locations',
  requireAuth,
  resolveTenantContext,
  tenantFeatureGate('delivery_locations'),
  requireRole(['RESTAURANT']),
  requireAnyPermission('SETTINGS_VIEW', 'ORDERS_VIEW', 'ORDERS_CREATE'),
  async (req, res) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: { name: 'NOT_FOUND', message: 'Restaurant workspace not found for user' },
          requestId: req.requestId,
        })
      }
      const { listRestaurantDeliveryLocations } = await import(
        '../services/restaurant-delivery-location.service.js'
      )
      const data = await listRestaurantDeliveryLocations(restaurantId)
      res.json({ ok: true, data, error: null, requestId: req.requestId })
    } catch (error) {
      if (error instanceof NotFoundError) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: { name: 'NOT_FOUND', message: error.message },
          requestId: req.requestId,
        })
      }
      logger.error('GET /api/restaurants/me/delivery-locations error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to load delivery locations' },
        requestId: req.requestId,
      })
    }
  }
)

router.patch(
  '/me/delivery-location',
  requireAuth,
  resolveTenantContext,
  tenantFeatureGate('delivery_locations'),
  requireRole(['RESTAURANT']),
  requirePermission('SETTINGS_EDIT'),
  async (req, res) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: { name: 'NOT_FOUND', message: 'Restaurant workspace not found for user' },
          requestId: req.requestId,
        })
      }
      const { updateRestaurantDeliveryLocation } = await import(
        '../services/restaurant-delivery-location.service.js'
      )
      const location = await updateRestaurantDeliveryLocation(restaurantId, req.body)
      res.json({ ok: true, data: { location }, error: null, requestId: req.requestId })
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: { name: 'VALIDATION_ERROR', message: error.message },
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
      logger.error('PATCH /api/restaurants/me/delivery-location error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to update delivery location' },
        requestId: req.requestId,
      })
    }
  }
)

router.patch(
  '/branches/:branchId/delivery-location',
  requireAuth,
  resolveTenantContext,
  tenantFeatureGate('delivery_locations'),
  requireRole(['RESTAURANT']),
  requirePermission('SETTINGS_EDIT'),
  async (req, res) => {
    try {
      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: { name: 'NOT_FOUND', message: 'Restaurant workspace not found for user' },
          requestId: req.requestId,
        })
      }
      const { updateBranchDeliveryLocation } = await import(
        '../services/restaurant-delivery-location.service.js'
      )
      const location = await updateBranchDeliveryLocation(
        restaurantId,
        req.params.branchId,
        req.body
      )
      res.json({ ok: true, data: { location }, error: null, requestId: req.requestId })
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({
          ok: false,
          data: null,
          error: { name: 'VALIDATION_ERROR', message: error.message },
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
      logger.error('PATCH /api/restaurants/branches/:branchId/delivery-location error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: { name: 'INTERNAL_ERROR', message: 'Failed to update branch delivery location' },
        requestId: req.requestId,
      })
    }
  }
)

// Get restaurant by ID
router.get(
  '/:id',
  requireAuth,
  resolveTenantContext,
  resolveAdminContext,
  restaurantByIdGuard,
  async (req, res) => {
    try {
      const { id } = req.params

      // Suppliers: relationship check before any restaurant lookup, so unknown, never-followed
      // and blocked restaurants get the same 404 (spec §6.2 item 6; fixes the blocklist bypass
      // through past orders).
      if (req.userData?.role === 'SUPPLIER') {
        const supplierId = await getSupplierIdForRequest(req)
        if (!supplierId) {
          return res.status(403).json({
            ok: false,
            data: null,
            error: { name: 'FORBIDDEN', message: 'Access denied' },
            requestId: req.requestId,
          })
        }
        if (!(await canSeeRestaurant(id, supplierId))) return restaurantNotAvailable(res, req)
      }

      const { rows } = await query('SELECT * FROM restaurant WHERE id = $1', [id])

      if (rows.length === 0) {
        if (req.userData?.role === 'SUPPLIER') return restaurantNotAvailable(res, req)
        return res.status(404).json({
          ok: false,
          data: null,
          error: {
            name: 'NOT_FOUND',
            message: 'Restaurant not found',
          },
          requestId: req.requestId,
        })
      }

      const restaurant = rows[0]

      const restaurantId = await getRestaurantIdForRequest(req)
      if (restaurantId) {
        if (restaurantId !== id) {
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
      } else {
        const supplierId = await getSupplierIdForRequest(req)
        if (!supplierId) {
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
        // Non-supplier, non-restaurant callers without a supplier workspace (checked above for
        // suppliers) keep the old behaviour.
      }

      res.json({
        ok: true,
        data: { restaurant: presentRestaurant(req, restaurant) },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error('Get restaurant error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to get restaurant',
        },
        requestId: req.requestId,
      })
    }
  }
)

// Create restaurant (tenant admins only)
router.post(
  '/',
  requireAuth,
  requireRole(['ADMIN']),
  resolveAdminContext,
  requirePermission('ADMIN_TENANTS'),
  async (req, res) => {
    try {
      const restaurantData = restaurantCreateSchema.parse(req.body)

      const businessType = restaurantData.businessType
        ? normalizeBusinessType(restaurantData.businessType) || restaurantData.businessType
        : null

      const { rows } = await query(
        `
      INSERT INTO restaurant (name, slug, trade_license_no, contact_email, phone, business_type, address_json)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `,
        [
          restaurantData.name,
          restaurantData.slug,
          restaurantData.tradeLicenseNo,
          restaurantData.contactEmail,
          restaurantData.phone,
          businessType,
          restaurantData.address ? JSON.stringify(restaurantData.address) : null,
        ]
      )

      await createPendingActivationSubscription(query, rows[0].id, 'RESTAURANT', 'free')
      await ensureTenantSystemRoles(rows[0].id, 'RESTAURANT')

      logger.info('Restaurant created', {
        restaurantId: rows[0].id,
        name: rows[0].name,
        actor: req.userData.id,
      })

      res.status(201).json({
        ok: true,
        data: { restaurant: rows[0] },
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
            message: 'Invalid restaurant data',
            details: error.issues,
          },
          requestId: req.requestId,
        })
      }

      logger.error('Create restaurant error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to create restaurant',
        },
        requestId: req.requestId,
      })
    }
  }
)

// Upload restaurant logo when custom branding is available
router.post(
  '/:id/logo',
  requireAuth,
  resolveTenantContext,
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('SETTINGS_EDIT'),
  requireFeature(
    'custom_branding',
    (req) => req.params.id,
    () => 'RESTAURANT'
  ),
  async (req, res, next) => {
    try {
      const { id } = req.params
      const { logoUrl } = req.body

      if (logoUrl == null) {
        throw new ValidationError('logoUrl is required')
      }

      const restaurantId = await getRestaurantIdForRequest(req)
      if (!restaurantId || restaurantId !== id) {
        throw new ForbiddenError('Access denied. You can only update your own logo')
      }

      const restaurant = await updateTenantLogo(id, 'RESTAURANT', logoUrl)

      logger.info('Restaurant logo updated', {
        restaurantId: id,
        logoUrl: restaurant.logo_url,
        actor: req.userData.id,
      })

      res.json({
        ok: true,
        data: { restaurant },
        error: null,
        requestId: req.requestId,
      })
    } catch (err) {
      next(err)
    }
  }
)

// Update restaurant
router.patch(
  '/:id',
  requireAuth,
  resolveTenantContext,
  requireRole(['RESTAURANT', 'ADMIN']),
  requirePermission('SETTINGS_EDIT'),
  async (req, res) => {
    try {
      const { id } = req.params
      const updateData = restaurantUpdateSchema.parse(req.body)

      // Check permissions
      const { rows: restaurants } = await query('SELECT * FROM restaurant WHERE id = $1', [id])

      if (restaurants.length === 0) {
        return res.status(404).json({
          ok: false,
          data: null,
          error: {
            name: 'NOT_FOUND',
            message: 'Restaurant not found',
          },
          requestId: req.requestId,
        })
      }

      const restaurant = restaurants[0]

      const tenantRestaurantId = await getRestaurantIdForRequest(req)
      if (!tenantRestaurantId || tenantRestaurantId !== id) {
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

      if (!canChangeTenantContactEmail(req, restaurant.contact_email, updateData.contactEmail)) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: {
            name: 'FORBIDDEN',
            message: 'Only a workspace owner can change the contact email',
          },
          requestId: req.requestId,
        })
      }

      const {
        fields: updateFields,
        values: updateValues,
        nextIndex: paramIndex,
      } = buildWhitelistedUpdate(
        updateData,
        {
          name: 'name',
          slug: 'slug',
          tradeLicenseNo: 'trade_license_no',
          contactEmail: 'contact_email',
          phone: 'phone',
          businessType: 'business_type',
          address: 'address_json',
          taxId: 'tax_id',
          vatNumber: 'vat_number',
          deliveryInstructions: 'delivery_instructions',
        },
        {
          valueTransform: (dbField, value) => {
            if (dbField === 'address_json') return JSON.stringify(value)
            if (dbField === 'business_type') {
              return normalizeBusinessType(value) || value
            }
            return value
          },
        }
      )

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

      updateFields.push(`updated_at = now()`)
      updateValues.push(id)

      const { rows } = await query(
        `
      UPDATE restaurant 
      SET ${updateFields.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `,
        updateValues
      )

      logger.info('Restaurant updated', {
        restaurantId: rows[0].id,
        actor: req.userData.id,
      })

      await invalidateTenantProfileCache(id, 'RESTAURANT')

      res.json({
        ok: true,
        data: { restaurant: rows[0] },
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

      logger.error('Update restaurant error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to update restaurant',
        },
        requestId: req.requestId,
      })
    }
  }
)

export { router as restaurantsRoutes }
