/**
 * Mobile bearer auth integration: requireAuth, CSRF bypass, RBAC, driver isolation.
 */
import express from 'express'
import cookieParser from 'cookie-parser'
import request from 'supertest'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PERMISSION_KEYS as P } from './permission-keys.js'

vi.mock('../config/env.js', () => ({
  config: {
    NODE_ENV: 'development',
    WEB_ORIGINS: ['http://localhost:5173'],
  },
}))

vi.mock('./db.js', () => ({
  query: vi.fn(),
}))

vi.mock('./auth.js', () => ({
  verifyToken: vi.fn(),
  refreshAccessToken: vi.fn(),
  refreshAccessTokenSingleFlight: vi.fn(),
  getAccessTokenExpiresAtMs: vi.fn().mockReturnValue(Date.now() + 1_200_000),
}))

vi.mock('./auth-session-events.js', () => ({
  emitAuthSessionEvent: vi.fn(),
}))

vi.mock('./logger.js', () => ({
  logger: { info: vi.fn(), error: vi.fn(), warn: vi.fn(), debug: vi.fn() },
}))

vi.mock('./cache.js', () => ({
  getCache: vi.fn().mockResolvedValue(null),
  setCache: vi.fn().mockResolvedValue(undefined),
  deleteCache: vi.fn().mockResolvedValue(undefined),
}))

import { csrfProtection } from '../middlewares/csrf.js'
import { requireAuth, requireRole, requirePermission } from './rbac.js'

describe('mobile bearer auth integration', () => {
  let app
  let verifyToken
  let query

  beforeEach(async () => {
    vi.clearAllMocks()

    verifyToken = (await import('./auth.js')).verifyToken
    query = (await import('./db.js')).query
    query.mockImplementation(async () => ({ rows: [] }))

    app = express()
    app.use(cookieParser())
    app.use(express.json())
    app.use((req, res, next) => {
      req.requestId = 'mobile-auth-int'
      next()
    })
    app.use(csrfProtection)

    app.get('/api/protected', requireAuth, (req, res) => {
      res.json({ ok: true, data: { userId: req.userData.id, authMethod: req.authMethod } })
    })

    app.post('/api/protected-mutation', requireAuth, (req, res) => {
      res.json({ ok: true, data: { mutated: true, authMethod: req.authMethod } })
    })

    app.get('/api/supplier-only', requireAuth, requireRole(['SUPPLIER']), (req, res) => {
      res.json({ ok: true, data: { role: req.userData.role } })
    })

    app.get(
      '/api/fulfillment-board',
      requireAuth,
      requirePermission(P.FULFILLMENT_VIEW),
      (req, res) => {
        res.json({ ok: true, data: { board: true } })
      }
    )
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  function mockUserLookup(
    role = 'RESTAURANT',
    {
      userId = 'user-1',
      email = 'user@test.com',
      sub = 'sub-1',
      displayName = 'Test User',
      tenantId = role === 'SUPPLIER' ? 'supplier-1' : 'restaurant-1',
      tenantName = role === 'SUPPLIER' ? 'Test Supplier' : 'Test Restaurant',
      roleName = 'Owner',
      withTenant = true,
      subscription = {
        id: 'sub-1',
        tenant_id: tenantId,
        tenant_type: role,
        plan_id: 'plan-1',
        plan_code: role === 'SUPPLIER' ? 'gold' : 'silver',
        plan_name: role === 'SUPPLIER' ? 'Supplier Growth' : 'Restaurant Growth',
        status: 'ACTIVE',
        billing_cycle: 'MONTHLY',
        price_per_month: role === 'SUPPLIER' ? 149 : 49,
        price_per_year: role === 'SUPPLIER' ? 1490 : 490,
        account_locked_at: null,
        lock_reason: null,
        grace_period_ends_at: null,
        past_due_since: null,
        free_sandbox_expires_at: null,
        auto_renew: true,
      },
    } = {}
  ) {
    query.mockImplementation(async (sql) => {
      const text = String(sql)
      if (text.includes('FROM app_user WHERE keycloak_sub')) {
        return {
          rows: [
            {
              id: userId,
              email,
              keycloak_sub: sub,
              role,
              display_name: displayName,
            },
          ],
        }
      }
      if (!withTenant) {
        return { rows: [] }
      }
      if (text.includes('FROM tenant_user_roles tur')) {
        return {
          rows: [
            {
              tenant_id: tenantId,
              tenant_type: role,
              tenant_name: tenantName,
              role_name: roleName,
            },
          ],
        }
      }
      if (text.includes('t.is_branch_active')) {
        return { rows: [{ is_branch_active: true }] }
      }
      if (text.includes('FROM user_role') || text.includes('FROM tenant_user_roles')) {
        return { rows: [{ '?column?': 1 }] }
      }
      if (text.includes('SELECT organization_id FROM')) {
        return { rows: [{ organization_id: null }] }
      }
      if (text.includes('FROM subscription s')) {
        return { rows: subscription ? [subscription] : [] }
      }
      return { rows: [] }
    })
  }

  it('cookie auth still works on protected GET', async () => {
    verifyToken.mockResolvedValueOnce({ sub: 'sub-1' })
    mockUserLookup('RESTAURANT')

    const res = await request(app).get('/api/protected').set('Cookie', 'access_token=cookie-jwt')

    expect(res.status).toBe(200)
    expect(res.body.data.authMethod).toBe('cookie')
    expect(res.body.data.userId).toBe('user-1')
  })

  it('bearer auth works on protected GET', async () => {
    verifyToken.mockResolvedValueOnce({ sub: 'sub-1' })
    mockUserLookup('SUPPLIER')

    const res = await request(app).get('/api/protected').set('Authorization', 'Bearer valid.jwt')

    expect(res.status).toBe(200)
    expect(res.body.data.authMethod).toBe('bearer')
  })

  it('rejects invalid bearer token on protected GET', async () => {
    verifyToken.mockRejectedValueOnce(new Error('invalid'))

    const res = await request(app).get('/api/protected').set('Authorization', 'Bearer invalid.jwt')

    expect(res.status).toBe(401)
    expect(res.body.error.name).toBe('JWT_EXPIRED')
  })

  it('bearer mutations skip CSRF and succeed', async () => {
    verifyToken.mockResolvedValue({ sub: 'sub-1' })
    mockUserLookup('RESTAURANT')

    const res = await request(app)
      .post('/api/protected-mutation')
      .set('Authorization', 'Bearer valid.jwt')
      .send({ test: true })

    expect(res.status).toBe(200)
    expect(res.body.data.mutated).toBe(true)
    expect(res.body.data.authMethod).toBe('bearer')
  })

  it('cookie mutations still require CSRF', async () => {
    verifyToken.mockResolvedValueOnce({ sub: 'sub-1' })

    const res = await request(app)
      .post('/api/protected-mutation')
      .set('Cookie', 'access_token=cookie-jwt')
      .set('Origin', 'http://localhost:5173')
      .send({})

    expect(res.status).toBe(403)
    expect(res.body.error.name).toBe('CSRF_FORBIDDEN')
  })

  it('RBAC works with bearer auth — restaurant blocked from supplier route', async () => {
    verifyToken.mockResolvedValueOnce({ sub: 'sub-1' })
    mockUserLookup('RESTAURANT')

    const res = await request(app)
      .get('/api/supplier-only')
      .set('Authorization', 'Bearer valid.jwt')

    expect(res.status).toBe(403)
    expect(res.body.error.name).toBe('FORBIDDEN')
  })

  it('driver bearer token cannot access supplier fulfillment routes', async () => {
    verifyToken.mockResolvedValueOnce({ sub: 'sub-driver' })
    mockUserLookup('SUPPLIER', {
      userId: 'driver-user',
      email: 'driver@test.com',
      sub: 'sub-driver',
      displayName: 'Driver User',
      tenantId: 'supplier-1',
      roleName: 'Driver',
    })

    const driverOnly = requirePermission(P.FULFILLMENT_VIEW)
    const driverApp = express()
    driverApp.use(express.json())
    driverApp.use((req, res, next) => {
      req.requestId = 'driver-rbac'
      next()
    })
    driverApp.get(
      '/api/fulfillment-board',
      requireAuth,
      (req, res, next) => {
        req.tenantContext = {
          permissions: [P.DRIVER_DELIVERIES_VIEW, P.DRIVER_DELIVERIES_MANAGE],
          tenantId: 'supplier-1',
          tenantType: 'SUPPLIER',
        }
        next()
      },
      driverOnly,
      (_req, res) => {
        res.json({ ok: true, data: { board: true } })
      }
    )

    const res = await request(driverApp)
      .get('/api/fulfillment-board')
      .set('Authorization', 'Bearer driver.jwt')

    expect(res.status).toBe(403)
    expect(res.body.error.name).toBe('FORBIDDEN')
  })

  it('allows bearer GET for an authenticated user with no tenant assignment yet', async () => {
    verifyToken.mockResolvedValueOnce({ sub: 'sub-1' })
    mockUserLookup('RESTAURANT', { withTenant: false })

    const res = await request(app).get('/api/protected').set('Authorization', 'Bearer valid.jwt')

    expect(res.status).toBe(200)
    expect(res.body.data.authMethod).toBe('bearer')
  })

  it('post-auth billing guard enforces expired Free Trial on bearer GET vs POST', async () => {
    verifyToken.mockResolvedValue({ sub: 'sub-1' })
    mockUserLookup('RESTAURANT', {
      subscription: {
        id: 'sub-trial',
        tenant_id: 'restaurant-1',
        tenant_type: 'RESTAURANT',
        plan_id: 'plan-free',
        plan_code: 'free',
        plan_name: 'Free Trial',
        status: 'ACTIVE',
        billing_cycle: 'MONTHLY',
        price_per_month: 0,
        price_per_year: 0,
        account_locked_at: new Date(Date.now() - 3_600_000).toISOString(),
        lock_reason: 'free_sandbox_expired',
        grace_period_ends_at: null,
        past_due_since: null,
        free_sandbox_expires_at: new Date(Date.now() - 3_600_000).toISOString(),
        auto_renew: false,
      },
    })

    const getRes = await request(app).get('/api/protected').set('Authorization', 'Bearer valid.jwt')
    expect(getRes.status).toBe(200)

    const postRes = await request(app)
      .post('/api/protected-mutation')
      .set('Authorization', 'Bearer valid.jwt')
      .send({ test: true })
    expect(postRes.status).toBe(402)
    expect(postRes.body.error.name).toBe('ACCOUNT_LOCKED')
    expect(postRes.body.error.code).toBe('freeTrialExpired')
  })

  it('post-auth billing guard blocks SUSPENDED and pending_activation bearer sessions', async () => {
    verifyToken.mockResolvedValue({ sub: 'sub-1' })
    mockUserLookup('SUPPLIER', {
      subscription: {
        id: 'sub-susp',
        tenant_id: 'supplier-1',
        tenant_type: 'SUPPLIER',
        plan_id: 'plan-gold',
        plan_code: 'gold',
        plan_name: 'Supplier Growth',
        status: 'SUSPENDED',
        account_locked_at: null,
        lock_reason: null,
      },
    })

    const suspRes = await request(app)
      .get('/api/protected')
      .set('Authorization', 'Bearer valid.jwt')
    expect(suspRes.status).toBe(403)
    expect(suspRes.body.error.name).toBe('SUBSCRIPTION_SUSPENDED')

    mockUserLookup('RESTAURANT', {
      subscription: {
        id: 'sub-pending',
        tenant_id: 'restaurant-1',
        tenant_type: 'RESTAURANT',
        plan_id: 'plan-free',
        plan_code: 'free',
        plan_name: 'Free Trial',
        status: 'ACTIVE',
        account_locked_at: new Date(Date.now() - 3_600_000).toISOString(),
        lock_reason: 'pending_activation',
      },
    })

    const lockedRes = await request(app)
      .get('/api/protected')
      .set('Authorization', 'Bearer valid.jwt')
    expect(lockedRes.status).toBe(402)
    expect(lockedRes.body.error.name).toBe('ACCOUNT_LOCKED')
    expect(lockedRes.body.error.code).toBe('pendingActivation')
  })
})
