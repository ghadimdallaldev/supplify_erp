import express from 'express'
import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * QA-API-BUG-012: the router-level receiving_quality gate (a restaurant plan feature) also ran
 * for supplier tenants, so the documented supplier counterpart view
 * GET /api/receiving/pending-orders/supplier returned FEATURE_NOT_AVAILABLE on every
 * self-serve supplier plan. The gate must still apply to restaurant receiving.
 */
const state = vi.hoisted(() => ({ tenantType: 'SUPPLIER' }))

vi.mock('../lib/db.js', () => {
  const queryMock = vi.fn().mockResolvedValue({ rows: [] })
  return {
    query: queryMock,
    withTransaction: vi.fn(async (fn) => fn({ query: queryMock })),
    withSavepoint: vi.fn(async (_client, fn) => fn()),
    pool: { query: queryMock },
  }
})
vi.mock('../lib/rbac.js', () => ({
  requireAuth: (req, res, next) => next(),
  requireRole: () => (req, res, next) => next(),
  resolveTenantContext: (req, res, next) => {
    req.tenantContext = {
      tenantId: state.tenantType === 'SUPPLIER' ? 'sup-1' : 'rest-1',
      tenantType: state.tenantType,
      permissions: ['ORDERS_VIEW', 'RECEIVING_VIEW'],
    }
    req.userData = { id: 'user-1', role: state.tenantType }
    next()
  },
  requirePermission: () => (req, res, next) => next(),
  getRestaurantIdForRequest: vi.fn().mockResolvedValue('rest-1'),
  getSupplierIdForRequest: vi.fn().mockResolvedValue('sup-1'),
}))
// A plan without receiving_quality: the gate denies whoever it runs for.
vi.mock('../lib/subscription.js', () => ({
  requireFeature: () => (req, res) =>
    res.status(403).json({ ok: false, error: { name: 'FEATURE_NOT_AVAILABLE' } }),
}))
vi.mock('../lib/logger.js', () => ({
  logger: { info: vi.fn(), error: vi.fn(), warn: vi.fn(), debug: vi.fn() },
}))

const { receivingRoutes } = await import('./receiving.routes.js')

describe('receiving feature gate by tenant type', () => {
  let app
  beforeEach(() => {
    app = express()
    app.use((req, _res, next) => {
      req.requestId = 'test'
      next()
    })
    app.use('/api/receiving', receivingRoutes)
  })

  it('lets a supplier reach its counterpart pending-orders view', async () => {
    state.tenantType = 'SUPPLIER'
    const res = await request(app).get('/api/receiving/pending-orders/supplier')
    expect(res.status).toBe(200)
  })

  it('still gates restaurant receiving on the plan feature', async () => {
    state.tenantType = 'RESTAURANT'
    const res = await request(app).get('/api/receiving/pending-orders')
    expect(res.status).toBe(403)
    expect(res.body.error.name).toBe('FEATURE_NOT_AVAILABLE')
  })

  it('does not open restaurant receiving routes to suppliers', async () => {
    state.tenantType = 'SUPPLIER'
    const res = await request(app).get('/api/receiving/pending-orders')
    expect(res.status).toBe(403)
  })
})
