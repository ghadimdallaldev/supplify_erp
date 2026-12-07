import express from 'express'
import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../lib/db.js', () => {
  const queryMock = vi.fn()
  return {
    query: queryMock,
    withTransaction: vi.fn(async (fn) => fn({ query: queryMock })),
    withSavepoint: vi.fn(async (client, fn) => {
      await client.query('SAVEPOINT sp_test')
      try {
        const result = await fn()
        await client.query('RELEASE SAVEPOINT sp_test')
        return result
      } catch (error) {
        await client.query('ROLLBACK TO SAVEPOINT sp_test')
        throw error
      }
    }),
    pool: { query: queryMock },
    __queryMock: queryMock,
  }
})

vi.mock('../lib/rbac.js', () => ({
  requireAuth: (req, res, next) => next(),
  requireRole: () => (req, res, next) => next(),
  resolveTenantContext: (req, res, next) => {
    req.tenantContext = {
      tenantId: 'rest-1',
      tenantType: 'RESTAURANT',
      permissions: ['RECEIVING_VIEW'],
    }
    req.userData = { id: 'user-1', email: 'owner@resto.com', role: 'RESTAURANT' }
    next()
  },
  requirePermission: () => (req, res, next) => next(),
  getRestaurantIdForRequest: vi.fn().mockResolvedValue('rest-1'),
  getSupplierIdForRequest: vi.fn().mockResolvedValue('sup-1'),
}))

vi.mock('../lib/subscription.js', () => ({
  requireFeature: () => (req, res, next) => next(),
}))

vi.mock('../lib/logger.js', () => ({
  logger: { info: vi.fn(), error: vi.fn(), warn: vi.fn(), debug: vi.fn() },
}))

vi.mock('../services/invoice.service.js', () => ({
  assertNoReceivingReport: vi.fn(),
  createInvoiceFromReceiving: vi.fn().mockResolvedValue(null),
  lockOrderForReceiving: vi.fn().mockResolvedValue({ id: 'order-1', status: 'DELIVERED' }),
}))

vi.mock('../services/reviews.service.js', () => ({
  notifyLeaveReviewIfEligible: vi.fn().mockResolvedValue(undefined),
}))

vi.mock('../services/notification.service.js', () => ({
  notifyInvoiceIssued: vi.fn().mockResolvedValue(undefined),
  notifyOrderStatusChange: vi.fn().mockResolvedValue(undefined),
}))

vi.mock('../services/inventory-expiry.service.js', () => ({
  createLotFromReceivingLine: vi.fn().mockResolvedValue(undefined),
}))

vi.mock('../services/loyalty.service.js', () => ({
  earnLoyaltyOnOrderReceive: vi.fn().mockResolvedValue(null),
}))

vi.mock('../services/recipe-purchasing-hooks.service.js', () => ({
  hookRecipeCostingAfterReceiving: vi.fn(),
  hookRecipeCostingAfterInvoice: vi.fn(),
}))

vi.mock('../services/reorder-forecast-cache.service.js', () => ({
  markReorderForecastDirty: vi.fn().mockResolvedValue(undefined),
}))

import { receivingRoutes } from './receiving.routes.js'

describe('receiving.routes pending-orders', () => {
  let app
  let db

  beforeEach(async () => {
    const mod = await import('../lib/db.js')
    db = mod
    db.query.mockReset()
    app = express()
    app.use((req, res, next) => {
      req.requestId = 'test'
      next()
    })
    app.use('/api/receiving', receivingRoutes)
  })

  it('includes DELIVERED orders in pending query', async () => {
    db.query
      .mockResolvedValueOnce({ rows: [{ id: 'order-delivered' }] })
      .mockResolvedValueOnce({ rows: [] })

    const res = await request(app).get('/api/receiving/pending-orders').expect(200)

    expect(res.body.data.orders).toHaveLength(1)
    const sql = db.query.mock.calls[0][0]
    const params = db.query.mock.calls[0][1]
    expect(sql).toMatch(/status::text = ANY/)
    expect(params[1]).toContain('DELIVERED')
    expect(params[1]).toContain('COMPLETED')
    expect(params[0]).toBe('rest-1')
    expect(sql).not.toMatch(/FROM restaurant WHERE[\s\S]*contact_email/)
    expect(sql).not.toMatch(/contact_email/)
  })
})

describe('receiving.routes pending-orders/supplier', () => {
  let app
  let db

  beforeEach(async () => {
    const mod = await import('../lib/db.js')
    db = mod
    db.query.mockReset()
    app = express()
    app.use((req, res, next) => {
      req.requestId = 'test'
      req.userData = { id: 'user-s', email: 'supplier@test.com', role: 'SUPPLIER' }
      next()
    })
    app.use('/api/receiving', receivingRoutes)
  })

  it('includes DELIVERED and legacy COMPLETED in supplier pending query', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 'order-legacy' }] })

    const res = await request(app).get('/api/receiving/pending-orders/supplier').expect(200)

    expect(res.body.data.orders).toHaveLength(1)
    const params = db.query.mock.calls[0][1]
    expect(params[1]).toContain('DELIVERED')
    expect(params[1]).toContain('COMPLETED')
    expect(db.query.mock.calls[0][0]).not.toMatch(/contact_email/)
  })
})

describe('receiving.routes POST /receive line completeness', () => {
  let app
  let db

  beforeEach(async () => {
    const mod = await import('../lib/db.js')
    db = mod
    db.query.mockReset()
    db.withTransaction.mockClear()
    app = express()
    app.use(express.json())
    app.use((req, res, next) => {
      req.requestId = 'test'
      next()
    })
    app.use('/api/receiving', receivingRoutes)
  })

  it('rejects partial line payloads before creating a report', async () => {
    db.query.mockResolvedValueOnce({
      rows: [
        {
          id: 'oi-1',
          quantity: 10,
          product_id: 'p-1',
          unit_price: 5,
          supplier_id: 'sup-1',
          unit: 'kg',
        },
        {
          id: 'oi-2',
          quantity: 4,
          product_id: 'p-2',
          unit_price: 12,
          supplier_id: 'sup-1',
          unit: 'case',
        },
      ],
    })

    const res = await request(app)
      .post('/api/receiving/receive')
      .send({
        orderId: 'order-1',
        lineItems: [
          {
            orderItemId: 'oi-1',
            productId: 'p-1',
            received_quantity: 10,
            quality_status: 'ACCEPTED',
          },
        ],
      })
      .expect(400)

    expect(res.body.error.name).toBe('VALIDATION_ERROR')
    expect(res.body.error.message).toMatch(/missing/i)
    expect(db.withTransaction).not.toHaveBeenCalled()
  })

  it('rejects unknown order item ids', async () => {
    db.query.mockResolvedValueOnce({
      rows: [
        {
          id: 'oi-1',
          quantity: 10,
          product_id: 'p-1',
          unit_price: 5,
          supplier_id: 'sup-1',
          unit: 'kg',
        },
      ],
    })

    const res = await request(app)
      .post('/api/receiving/receive')
      .send({
        orderId: 'order-1',
        lineItems: [
          {
            orderItemId: 'oi-1',
            productId: 'p-1',
            received_quantity: 10,
            quality_status: 'ACCEPTED',
          },
          {
            orderItemId: 'oi-unknown',
            productId: 'p-9',
            received_quantity: 1,
            quality_status: 'ACCEPTED',
          },
        ],
      })
      .expect(400)

    expect(res.body.error.message).toMatch(/unknown order item/i)
  })
})

describe('receiving.routes POST /receive ownership before line validation', () => {
  let app
  let db

  beforeEach(async () => {
    db = await import('../lib/db.js')
    db.query.mockReset()
    app = express()
    app.use(express.json())
    app.use((req, res, next) => {
      req.requestId = 'test'
      next()
    })
    app.use('/api/receiving', receivingRoutes)
  })

  it("does not leak another tenant's ordered quantities through line validation errors", async () => {
    // Order belongs to rest-OTHER; the caller is rest-1. Rows are only visible when the SQL
    // is scoped to the order's own restaurant.
    db.query.mockImplementation(async (sql, params) => {
      const text = String(sql)
      if (text.includes('FROM order_item oi')) {
        const scoped = /restaurant_id = $2/.test(text) && params?.[1] === 'rest-OTHER'
        return {
          rows: scoped
            ? [
                {
                  id: 'oi-1',
                  quantity: 7,
                  product_id: 'p-1',
                  unit_price: 5,
                  supplier_id: 's',
                  unit: 'kg',
                },
              ]
            : text.includes('restaurant_id')
              ? []
              : [
                  {
                    id: 'oi-1',
                    quantity: 7,
                    product_id: 'p-1',
                    unit_price: 5,
                    supplier_id: 's',
                    unit: 'kg',
                  },
                ],
        }
      }
      return { rows: [] }
    })

    const res = await request(app)
      .post('/api/receiving/receive')
      .send({
        orderId: 'order-of-other-tenant',
        lineItems: [
          {
            orderItemId: 'oi-1',
            productId: 'p-1',
            received_quantity: 999,
            quality_status: 'ACCEPTED',
          },
        ],
      })

    expect(res.status).toBe(404)
    expect(JSON.stringify(res.body)).not.toMatch(/ordered|exceed|7/i)
  })
})

describe('receiving.routes POST /receive best-effort steps use savepoints', () => {
  let app
  let db

  beforeEach(async () => {
    db = await import('../lib/db.js')
    db.query.mockReset()
    app = express()
    app.use(express.json())
    app.use((req, res, next) => {
      req.requestId = 'test'
      next()
    })
    app.use('/api/receiving', receivingRoutes)
  })

  it('rolls back to a savepoint when auto-invoice fails and the receive still succeeds', async () => {
    const { createInvoiceFromReceiving } = await import('../services/invoice.service.js')
    const { earnLoyaltyOnOrderReceive } = await import('../services/loyalty.service.js')
    createInvoiceFromReceiving.mockRejectedValueOnce(new Error('invoice number fn missing'))
    earnLoyaltyOnOrderReceive.mockRejectedValueOnce(new Error('loyalty down'))

    const statements = []
    db.query.mockImplementation(async (sql) => {
      const text = String(sql).trim()
      statements.push(text.split(String.fromCharCode(10))[0].trim())
      if (text.includes('FROM order_item oi')) {
        return {
          rows: [
            {
              id: 'oi-1',
              quantity: 2,
              product_id: 'p-1',
              unit_price: 5,
              supplier_id: 'sup-1',
              unit: 'case',
            },
          ],
        }
      }
      if (text.includes('INSERT INTO receiving_report')) return { rows: [{ id: 'rep-1' }] }
      if (text.includes('INSERT INTO receiving_line_item')) return { rows: [{ id: 'li-1' }] }
      return { rows: [] }
    })

    const res = await request(app)
      .post('/api/receiving/receive')
      .send({
        orderId: 'order-1',
        lineItems: [
          {
            orderItemId: 'oi-1',
            productId: 'p-1',
            received_quantity: 2,
            quality_status: 'ACCEPTED',
          },
        ],
      })

    expect(res.status).toBeLessThan(300)
    expect(statements.filter((q) => q === 'SAVEPOINT sp_test')).toHaveLength(2)
    expect(statements.filter((q) => q === 'ROLLBACK TO SAVEPOINT sp_test')).toHaveLength(2)
  })

  it('passes the issued invoice currency to recipe costing after receiving', async () => {
    const { createInvoiceFromReceiving, lockOrderForReceiving } = await import(
      '../services/invoice.service.js'
    )
    const { hookRecipeCostingAfterInvoice } = await import(
      '../services/recipe-purchasing-hooks.service.js'
    )
    hookRecipeCostingAfterInvoice.mockClear()
    lockOrderForReceiving.mockResolvedValueOnce({
      id: 'order-eur',
      status: 'DELIVERED',
      currency: 'EUR',
    })
    createInvoiceFromReceiving.mockResolvedValueOnce({
      invoice: { id: 'invoice-eur', currency: 'EUR' },
      created: true,
    })
    db.query.mockImplementation(async (sql) => {
      const text = String(sql)
      if (text.includes('FROM order_item oi')) {
        return {
          rows: [
            {
              id: 'oi-eur',
              quantity: 2,
              product_id: 'p-eur',
              unit_price: 5,
              supplier_id: 'sup-1',
              unit: 'kg',
            },
          ],
        }
      }
      if (text.includes('INSERT INTO receiving_report')) return { rows: [{ id: 'rep-eur' }] }
      if (text.includes('INSERT INTO receiving_line_item')) return { rows: [{ id: 'li-eur' }] }
      return { rows: [] }
    })

    await request(app)
      .post('/api/receiving/receive')
      .send({
        orderId: 'order-eur',
        lineItems: [
          {
            orderItemId: 'oi-eur',
            productId: 'p-eur',
            received_quantity: 2,
            quality_status: 'ACCEPTED',
          },
        ],
      })
      .expect(201)

    expect(hookRecipeCostingAfterInvoice).toHaveBeenCalledWith(
      'rest-1',
      [expect.objectContaining({ unitPrice: 5, currency: 'EUR' })],
      { currency: 'EUR' }
    )
  })
})
