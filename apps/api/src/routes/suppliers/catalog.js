import express from 'express'
import {
  requireAuth,
  requireRole,
  optionalAuth,
  resolveTenantContext,
  requirePermission,
  getSupplierIdForRequest,
  getRestaurantIdForRequest,
  getRequestTenant,
} from '../../lib/rbac.js'
import { requireFeature, isFeatureEnabled } from '../../lib/subscription.js'
import { query } from '../../lib/db.js'
import { createModuleLogger, logEvent, logQueryDebug, logger } from '../../lib/logger.js'
import { patchRequestLogTenant } from '../../lib/request-log-context.js'
import { invalidateTenantProfileCache } from '../../lib/tenant-profile-cache.js'
import { ValidationError, NotFoundError, sendClientError } from '../../middlewares/errorHandler.js'
import { createPendingActivationSubscription } from '../../lib/billing/subscription-activation.js'
import { ensureTenantSystemRoles } from '../../lib/tenant-roles.js'
import { restaurantSupplierMutationGuard } from '../../lib/route-permissions.js'
import { z } from 'zod'
import { buildWhitelistedUpdate } from '../../lib/safe-update.js'
import {
  getSupplierRatingSummary,
  getRecentReviewsForSupplier,
  getSupplierRatingSummariesBatch,
  getRecentReviewsForSuppliersBatch,
} from '../../services/reviews.service.js'
import {
  listFeaturedPackages,
  purchaseAndActivateFeaturedPlacement,
  listPlacementsForSupplier,
  listAllActivePlacementsForAdmin,
} from '../../services/featured-supplier-placement.service.js'

import {
  attachReviewFields,
  attachStoreDealFields,
  supplierCreateSchema,
  supplierUpdateSchema,
  supplierListSchema,
} from './suppliers.helpers.js'
import { presentPublicSupplier } from '../../lib/tenant-profile-redaction.js'
import { publicTenantFeatureGate } from '../../lib/tenant-feature-gate.js'

const log = createModuleLogger('suppliers.routes')

const router = express.Router()

// List suppliers - publicly available with filters for restaurants
// Use optionalAuth to get restaurant ID for follow status without requiring auth
// Admin kill switch: supplier directory off for this restaurant → 404 (guests unaffected).
const supplierDirectoryGate = publicTenantFeatureGate(
  'supplier_directory',
  'RESTAURANT',
  async (req) => (req.userData?.role === 'RESTAURANT' ? getRestaurantIdForRequest(req) : null)
)

router.get('/', optionalAuth, supplierDirectoryGate, async (req, res) => {
  try {
    const params = supplierListSchema.parse(req.query)

    const whereConditions = []
    const queryParams = []
    let paramIndex = 1

    // Text search
    if (params.q) {
      whereConditions.push(`LOWER(s.name) LIKE $${paramIndex}`)
      queryParams.push(`%${params.q.toLowerCase()}%`)
      paramIndex++
    }

    // City filter
    if (params.city) {
      whereConditions.push(`s.address_json->>'city' = $${paramIndex}`)
      queryParams.push(params.city)
      paramIndex++
    }

    // Handle restaurant-specific filtering
    let restaurantId = null

    const listFilters = {
      q: params.q ?? null,
      city: params.city ?? null,
      limit: params.limit,
      offset: params.offset,
    }

    if (req.userData?.role === 'RESTAURANT') {
      try {
        restaurantId = await getRestaurantIdForRequest(req)

        if (restaurantId) {
          patchRequestLogTenant(req, restaurantId, 'RESTAURANT')

          // Exclude blocklisted suppliers
          whereConditions.push(`
            NOT EXISTS (
              SELECT 1 FROM supplier_blocklist sb
              WHERE sb.supplier_org_id = scope.public_id AND sb.restaurant_id = $${paramIndex}
            )
          `)
          queryParams.push(restaurantId)
          paramIndex++
        }
      } catch (error) {
        logEvent(log, 'warn', 'supplier.list.restaurant_lookup_failed', {
          error: error.message,
          role: req.userData?.role,
        })
        // Continue without restaurant-specific filtering
      }
    }

    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : ''

    // Build the SELECT with joined aggregates (no per-row correlated subqueries)
    let sql = `
      WITH supplier_scopes AS (
        SELECT
          COALESCE(s0.organization_id, s0.id) AS public_id,
          ARRAY_AGG(
            s0.id
            ORDER BY
              COALESCE(s0.is_branch_active, TRUE) DESC,
              s0.is_main_branch DESC,
              s0.created_at ASC,
              s0.id ASC
          ) AS supplier_ids
        FROM supplier s0
        WHERE COALESCE(s0.is_branch_active, TRUE) = TRUE
        GROUP BY COALESCE(s0.organization_id, s0.id)
      )
      SELECT
        s.*,
        scope.public_id AS supplier_organization_id,
        COALESCE(so.name, s.name) AS organization_name,
        scope.supplier_ids,
        COALESCE(stats.product_count, 0) AS product_count,
        COALESCE(stats.avg_price, 0) AS avg_price
    `

    // Add follow status check for restaurants
    if (restaurantId) {
      sql += `,
        EXISTS (
          SELECT 1 FROM supplier_follow sf
          WHERE sf.supplier_org_id = scope.public_id
            AND sf.restaurant_id = $${paramIndex}
        ) as is_followed`
      queryParams.push(restaurantId)
      paramIndex++
    } else {
      sql += `, false as is_followed`
    }

    sql += `,
        (feat.is_featured IS TRUE) as is_featured`

    sql += `
      FROM supplier_scopes scope
      JOIN supplier s ON s.id = scope.supplier_ids[1]
      LEFT JOIN supplier_organizations so ON so.id = s.organization_id
      LEFT JOIN LATERAL (
        SELECT
          COUNT(DISTINCT p.id)::int AS product_count,
          COALESCE(AVG(pr.amount), 0) AS avg_price
        FROM product p
        LEFT JOIN price pr ON pr.product_id = p.id
          AND (pr.valid_to IS NULL OR now() BETWEEN pr.valid_from AND pr.valid_to)
        WHERE p.supplier_id = ANY(scope.supplier_ids)
      ) stats ON true
      LEFT JOIN LATERAL (
        SELECT TRUE AS is_featured
        FROM supplier_featured_placements fp
        WHERE fp.supplier_id = ANY(scope.supplier_ids)
          AND fp.status = 'active'
          AND fp.starts_at <= NOW()
          AND fp.ends_at > NOW()
        LIMIT 1
      ) feat ON true
      ${whereClause}
      ORDER BY ${params.sort === 'followed' && restaurantId ? 'is_followed DESC, ' : ''}(feat.is_featured IS TRUE) DESC,
        ${params.sort === 'followed' ? 'COALESCE(so.name, s.name), ' : ''}scope.public_id, s.created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `

    queryParams.push(params.limit, params.offset)

    logQueryDebug(log, 'supplier.list.query', sql, {
      paramCount: queryParams.length,
      filterCount: whereConditions.length,
      hasRestaurantScope: Boolean(restaurantId),
    })

    const { rows } = await query(sql, queryParams)

    const suppliersWithReviews = await attachReviewFields(rows, {
      viewerRestaurantId: restaurantId,
    })
    const suppliersWithDeals = await attachStoreDealFields(suppliersWithReviews, { restaurantId })
    const publicSuppliers = suppliersWithDeals.map(({ supplier_ids, ...supplier }) => {
      const presented = presentPublicSupplier(supplier)
      return {
        ...presented,
        id: presented.supplier_organization_id || presented.id,
        tenant_id: supplier.id,
      }
    })

    // Get total count
    // Build count params separately - exclude is_followed param and limit/offset
    // The count query uses the same whereClause but doesn't need is_followed
    const countParams = []
    let countParamIndex = 1

    // Rebuild count params from whereClause conditions only
    // Text search
    if (params.q) {
      countParams.push(`%${params.q.toLowerCase()}%`)
    }
    // City filter
    if (params.city) {
      countParams.push(params.city)
    }
    // Restaurant blocklist filter
    if (restaurantId) {
      countParams.push(restaurantId)
    }

    const countSql = `
      WITH supplier_scopes AS (
        SELECT COALESCE(s0.organization_id, s0.id) AS public_id,
               ARRAY_AGG(s0.id) AS supplier_ids
        FROM supplier s0
        WHERE COALESCE(s0.is_branch_active, TRUE) = TRUE
        GROUP BY COALESCE(s0.organization_id, s0.id)
      )
      SELECT COUNT(*) AS total
      FROM supplier_scopes scope
      JOIN supplier s ON s.id = scope.supplier_ids[1]
      LEFT JOIN supplier_organizations so ON so.id = s.organization_id
      ${whereClause}
    `
    const { rows: countRows } = await query(countSql, countParams)

    logEvent(log, 'info', 'supplier.list', {
      ...listFilters,
      authenticated: Boolean(req.userData),
      role: req.userData?.role ?? null,
      restaurantScoped: Boolean(restaurantId),
      returned: rows.length,
      total: parseInt(countRows[0].total, 10),
    })

    res.json({
      ok: true,
      data: {
        suppliers: publicSuppliers,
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

    logEvent(log, 'error', 'supplier.list.failed', {
      error: error.message,
      stack: error.stack,
    })
    if (sendClientError(req, res, error)) return
    res.status(500).json({
      ok: false,
      data: null,
      error: {
        name: 'INTERNAL_ERROR',
        message: 'Failed to list suppliers',
        details: error.message,
      },
      requestId: req.requestId,
    })
  }
})

export default router
