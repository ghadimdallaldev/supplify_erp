import express from 'express'
import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const clientQuery = vi.fn()

vi.mock('../lib/db.js', () => ({
  query: vi.fn().mockResolvedValue({ rows: [] }),
  withTransaction: (fn) => fn({ query: (...args) => clientQuery(...args) }),
  pool: { query: vi.fn() },
}))

vi.mock('../lib/rbac.js', () => ({
  requireAuth: (req, _res, next) => {
    req.userData = { id: 'user-1', role: 'RESTAURANT' }
    next()
  },
  resolveTenantContext: (_req, _res, next) => next(),
  requireRole: () => (_req, _res, next) => next(),
  requirePermission: () => (_req, _res, next) => next(),
  getRestaurantIdForRequest: vi.fn().mockResolvedValue('restaurant-1'),
}))

vi.mock('../lib/route-permissions.js', async (importOriginal) => {
  const actual = await importOriginal()
  const pass = (_req, _res, next) => next()
  return Object.fromEntries(
    Object.entries(actual).map(([key, value]) => [key, /Guard$/.test(key) ? pass : value])
  )
})

vi.mock('../lib/tenant-feature-gate.js', () => {
  const pass = () => (_req, _res, next) => next()
  return { tenantFeatureGate: pass, publicTenantFeatureGate: pass, platformFeatureGate: pass }
})

vi.mock('../lib/subscription.js', async () => {
  const { mockSubscriptionModule } = await import('../test/feature-gate-mock.js')
  return mockSubscriptionModule()
})

import { restaurantInventoryRoutes } from './restaurant-inventory.routes.js'

describe('PATCH /api/restaurant-inventory/:productId', () => {
  let app

  beforeEach(() => {
    clientQuery.mockReset().mockImplementation(async (sql) => {
      if (sql.includes('FOR UPDATE OF ri')) {
        return { rows: [{ quantity: '10', low_stock_threshold: '0', product_name: 'Rice' }] }
      }
      return { rows: [{ product_id: 'product-1', quantity: '4' }] }
    })
    app = express()
    app.use(express.json())
    app.use('/api/restaurant-inventory', restaurantInventoryRoutes)
  })

  const movements = () =>
    clientQuery.mock.calls.filter(([sql]) => sql.includes('INSERT INTO inventory_movement_log'))

  it('records a stock count as a movement', async () => {
    await request(app)
      .patch('/api/restaurant-inventory/product-1')
      .send({ quantity: 4 })
      .expect(200)
    expect(movements()).toHaveLength(1)
    expect(movements()[0][1].slice(0, 5)).toEqual(['restaurant-1', 'product-1', -6, 10, 4])
  })

  it('records nothing when only the threshold changes', async () => {
    await request(app)
      .patch('/api/restaurant-inventory/product-1')
      .send({ lowStockThreshold: 2 })
      .expect(200)
    expect(movements()).toHaveLength(0)
  })
})
