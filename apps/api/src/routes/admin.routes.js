import express from 'express'
import {
  requireAuth,
  requireRole,
  getRequestTenant,
  resolveTenantContext,
  resolveAdminContext,
  requireAnyPermission,
  requirePermission,
} from '../lib/rbac.js'
import { PERMISSION_KEYS as P } from '../lib/permission-keys.js'
import { getEffectiveTenant } from '../lib/impersonation.js'
import { query } from '../lib/db.js'
import { deliveredOrderStatusInSql } from '../lib/order-statuses.js'
import { logger } from '../lib/logger.js'
import { z } from 'zod'
import { getCache, setCache } from '../lib/cache.js'
import { adminCategoriesRouter, adminCategoryRequestsRouter } from './admin-catalog.routes.js'
import {
  buildDashboardSummary,
  dashboardSummaryCacheKey,
} from '../services/dashboard-summary.service.js'
import { sendClientError } from '../middlewares/errorHandler.js'

const router = express.Router()

// Category requests and platform tree edits (each router carries its own admin guard).
router.use('/category-requests', adminCategoryRequestsRouter)
router.use('/categories', adminCategoriesRouter)

// Validation schemas
const auditListSchema = z.object({
  actor: z.string().optional(),
  action: z.string().optional(),
  resource: z.string().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  limit: z
    .string()
    .transform((val) => parseInt(val, 10))
    .prefault('50'),
  offset: z
    .string()
    .transform((val) => parseInt(val, 10))
    .prefault('0'),
})

// Get audit logs (admin only)
router.get(
  '/audit',
  requireAuth,
  requireRole(['ADMIN']),
  resolveAdminContext,
  requirePermission(P.ADMIN_ACCESS),
  async (req, res) => {
    try {
      const params = auditListSchema.parse(req.query)

      const whereConditions = []
      const queryParams = []
      let paramIndex = 1

      // Actor filter
      if (params.actor) {
        whereConditions.push(`actor_sub = $${paramIndex}`)
        queryParams.push(params.actor)
        paramIndex++
      }

      // Action filter
      if (params.action) {
        whereConditions.push(`action = $${paramIndex}`)
        queryParams.push(params.action)
        paramIndex++
      }

      // Resource filter
      if (params.resource) {
        whereConditions.push(`resource = $${paramIndex}`)
        queryParams.push(params.resource)
        paramIndex++
      }

      // Date range filter
      if (params.startDate) {
        whereConditions.push(`created_at >= $${paramIndex}`)
        queryParams.push(params.startDate)
        paramIndex++
      }

      if (params.endDate) {
        whereConditions.push(`created_at <= $${paramIndex}`)
        queryParams.push(params.endDate)
        paramIndex++
      }

      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : ''

      const sql = `
      SELECT * FROM admin_audit_log
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `

      queryParams.push(params.limit, params.offset)

      const { rows } = await query(sql, queryParams)

      // Get total count
      const countSql = `SELECT COUNT(*) as total FROM admin_audit_log ${whereClause}`
      const countParams = queryParams.slice(0, -2)
      const { rows: countRows } = await query(countSql, countParams)

      res.json({
        ok: true,
        data: {
          logs: rows,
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

      logger.error('Get audit logs error:', error)
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to get audit logs',
        },
        requestId: req.requestId,
      })
    }
  }
)

// Get dashboard statistics (role-aware; respects impersonation)
router.get(
  '/dashboard',
  requireAuth,
  requireRole(['ADMIN', 'RESTAURANT', 'SUPPLIER']),
  resolveTenantContext,
  resolveAdminContext,
  requireAnyPermission(P.ADMIN_ACCESS, P.CATALOG_VIEW, P.ORDERS_VIEW),
  async (req, res) => {
    const userRole = req.userData.role
    try {
      let stats = {}
      const tenant = await getRequestTenant(req)

      if (tenant?.tenantType === 'SUPPLIER') {
        const supplierId = tenant.tenantId
        const [
          { rows: totalProducts },
          { rows: totalOrders },
          { rows: pendingOrders },
          { rows: completedOrders },
          { rows: totalRevenue },
          { rows: totalRestaurants },
        ] = await Promise.all([
          query('SELECT COUNT(*) as count FROM product WHERE supplier_id = $1', [supplierId]),
          query('SELECT COUNT(DISTINCT order_id) as count FROM order_item WHERE supplier_id = $1', [
            supplierId,
          ]),
          query(
            `
          SELECT COUNT(DISTINCT oi.order_id) as count 
          FROM order_item oi 
          JOIN customer_order o ON o.id = oi.order_id 
          WHERE oi.supplier_id = $1 AND o.status IN ('PLACED', 'ACKNOWLEDGED', 'PROCESSING', 'SHIPPED')
        `,
            [supplierId]
          ),
          query(
            `
          SELECT COUNT(DISTINCT oi.order_id) as count 
          FROM order_item oi 
          JOIN customer_order o ON o.id = oi.order_id 
          WHERE oi.supplier_id = $1 AND ${deliveredOrderStatusInSql('o.status')}
        `,
            [supplierId]
          ),
          query(
            `
          SELECT COALESCE(SUM(oi.line_total), 0) as total 
          FROM order_item oi 
          JOIN customer_order o ON o.id = oi.order_id 
          WHERE oi.supplier_id = $1 AND ${deliveredOrderStatusInSql('o.status')}
        `,
            [supplierId]
          ),
          query(
            `
          SELECT COUNT(DISTINCT o.restaurant_id) as count
          FROM order_item oi
          JOIN customer_order o ON o.id = oi.order_id
          WHERE oi.supplier_id = $1
        `,
            [supplierId]
          ),
        ])
        stats = {
          totalProducts: parseInt(totalProducts[0].count),
          totalOrders: parseInt(totalOrders[0].count),
          pendingOrders: parseInt(pendingOrders[0].count),
          completedOrders: parseInt(completedOrders[0].count),
          totalRevenue: parseFloat(totalRevenue[0].total),
          totalRestaurants: parseInt(totalRestaurants[0].count),
        }
      } else if (tenant?.tenantType === 'RESTAURANT') {
        const restaurantId = tenant.tenantId
        const [
          { rows: totalProducts },
          { rows: totalOrders },
          { rows: pendingOrders },
          { rows: completedOrders },
          { rows: totalSpent },
        ] = await Promise.all([
          query(
            `SELECT COUNT(*) as count
             FROM product p
             WHERE EXISTS (
               SELECT 1 FROM supplier_follow sf
               WHERE sf.supplier_id = p.supplier_id AND sf.restaurant_id = $1
             )
             AND NOT EXISTS (
               SELECT 1 FROM supplier_blocklist sb
               WHERE sb.supplier_id = p.supplier_id AND sb.restaurant_id = $1
             )`,
            [restaurantId]
          ),
          query('SELECT COUNT(*) as count FROM customer_order WHERE restaurant_id = $1', [
            restaurantId,
          ]),
          query(
            "SELECT COUNT(*) as count FROM customer_order WHERE restaurant_id = $1 AND status IN ('PLACED', 'ACKNOWLEDGED', 'PROCESSING', 'SHIPPED')",
            [restaurantId]
          ),
          query(
            `SELECT COUNT(*) as count FROM customer_order WHERE restaurant_id = $1 AND ${deliveredOrderStatusInSql()}`,
            [restaurantId]
          ),
          query(
            `SELECT COALESCE(SUM(total_amount), 0) as total FROM customer_order WHERE restaurant_id = $1 AND ${deliveredOrderStatusInSql()}`,
            [restaurantId]
          ),
        ])
        stats = {
          totalProducts: parseInt(totalProducts[0].count),
          totalOrders: parseInt(totalOrders[0].count),
          pendingOrders: parseInt(pendingOrders[0].count),
          completedOrders: parseInt(completedOrders[0].count),
          totalSpent: parseFloat(totalSpent[0].total),
          totalRevenue: parseFloat(totalSpent[0].total),
        }
      } else if (userRole === 'ADMIN') {
        // Admin with no impersonation: platform-wide stats
        const [
          { rows: totalSuppliers },
          { rows: totalRestaurants },
          { rows: totalProducts },
          { rows: totalOrders },
          { rows: pendingOrders },
          { rows: completedOrders },
          { rows: totalRevenue },
        ] = await Promise.all([
          query('SELECT COUNT(*) as count FROM supplier'),
          query('SELECT COUNT(*) as count FROM restaurant'),
          query('SELECT COUNT(*) as count FROM product'),

          query('SELECT COUNT(*) as count FROM customer_order'),
          query(
            "SELECT COUNT(*) as count FROM customer_order WHERE status IN ('PLACED', 'ACKNOWLEDGED', 'PROCESSING', 'SHIPPED')"
          ),
          query(
            `SELECT COUNT(*) as count FROM customer_order WHERE ${deliveredOrderStatusInSql()}`
          ),
          query(
            `SELECT COALESCE(SUM(total_amount), 0) as total FROM customer_order WHERE ${deliveredOrderStatusInSql()}`
          ),
        ])
        stats = {
          totalSuppliers: parseInt(totalSuppliers[0].count),
          totalRestaurants: parseInt(totalRestaurants[0].count),
          totalProducts: parseInt(totalProducts[0].count),
          totalOrders: parseInt(totalOrders[0].count),
          pendingOrders: parseInt(pendingOrders[0].count),
          completedOrders: parseInt(completedOrders[0].count),
          totalRevenue: parseFloat(totalRevenue[0].total),
        }
      }

      logger.debug({
        message: 'Dashboard response',
        statsKeys: Object.keys(stats),
        userRole,
        impersonating: !!getEffectiveTenant(req),
      })

      res.json({
        ok: true,
        data: { stats },
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Get dashboard stats error',
        error: error.message,
        stack: error.stack,
        userRole,
      })
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to get dashboard statistics',
          details: error.message,
        },
        requestId: req.requestId,
      })
    }
  }
)

const DASHBOARD_SUMMARY_CACHE_TTL_SECONDS = 60

// Lightweight dashboard bundle: stats + recent orders + spend trend / low-stock preview
router.get(
  '/dashboard/summary',
  requireAuth,
  requireRole(['RESTAURANT', 'SUPPLIER']),
  resolveTenantContext,
  requireAnyPermission(P.CATALOG_VIEW, P.ORDERS_VIEW),
  async (req, res) => {
    try {
      const tenant = await getRequestTenant(req)
      if (!tenant || (tenant.tenantType !== 'RESTAURANT' && tenant.tenantType !== 'SUPPLIER')) {
        return res.status(403).json({
          ok: false,
          data: null,
          error: { name: 'FORBIDDEN', message: 'Tenant context required' },
          requestId: req.requestId,
        })
      }

      const cacheKey = dashboardSummaryCacheKey(tenant.tenantType, tenant.tenantId)
      const cached = await getCache(cacheKey)
      if (cached) {
        return res.json({
          ok: true,
          data: cached,
          error: null,
          requestId: req.requestId,
        })
      }

      const data = await buildDashboardSummary(tenant)
      await setCache(cacheKey, data, DASHBOARD_SUMMARY_CACHE_TTL_SECONDS).catch(() => {})

      res.json({
        ok: true,
        data,
        error: null,
        requestId: req.requestId,
      })
    } catch (error) {
      logger.error({
        message: 'Get dashboard summary error',
        error: error.message,
        stack: error.stack,
      })
      if (sendClientError(req, res, error)) return
      res.status(500).json({
        ok: false,
        data: null,
        error: {
          name: 'INTERNAL_ERROR',
          message: 'Failed to get dashboard summary',
        },
        requestId: req.requestId,
      })
    }
  }
)

export { router as adminRoutes }
