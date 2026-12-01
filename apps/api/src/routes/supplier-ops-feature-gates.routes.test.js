/**
 * Wiring test: default-on kill switches on /api/supplier fire on the right paths.
 * The gate stub records the key and short-circuits with 418 so handlers never run.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import express from 'express'
import request from 'supertest'
import XLSX from 'xlsx'

const hits = []
let allowCatalogImport = false

vi.mock('../lib/tenant-feature-gate.js', () => ({
  tenantFeatureGate: (key) =>
    Object.assign(
      (_req, res, next) => {
        if (allowCatalogImport && key === 'catalog_import') return next()
        hits.push(key)
        res.status(418).json({ gated: key })
      },
      { featureKey: key }
    ),
}))
vi.mock('../lib/rbac.js', () => {
  const pass = (_req, _res, next) => next()
  return {
    requireAuth: pass,
    resolveTenantContext: pass,
    requireRole: () => pass,
    requirePermission: () => pass,
    requireAnyPermission: () => pass,
    getRequestTenant: vi.fn(async () => ({ tenantId: 's1', tenantType: 'SUPPLIER' })),
  }
})
vi.mock('../lib/subscription.js', () => ({
  requireFeature: () => (_req, _res, next) => next(),
}))
vi.mock('../lib/intelligence-tier.js', () => ({
  requireIntelligenceTier: () => (_req, _res, next) => next(),
}))
vi.mock('../lib/db.js', () => ({
  query: vi.fn(async () => ({ rows: [] })),
  withTransaction: vi.fn(),
}))
vi.mock('../lib/cache.js', async (importOriginal) => ({
  ...(await importOriginal()),
  getRedisClient: () => null,
}))

async function app() {
  const { supplierOpsRoutes } = await import('./supplier-ops.routes.js')
  const { resolveHttpError } = await import('../middlewares/errorHandler.js')
  const a = express()
  a.use(express.json())
  a.use('/api/supplier', supplierOpsRoutes)
  a.use((err, _req, res, _next) => {
    const { statusCode, errorName } = resolveHttpError(err)
    res.status(statusCode).json({ error: { name: errorName } })
  })
  return a
}

describe('supplier-ops default-on feature gates', () => {
  beforeEach(() => {
    hits.length = 0
    allowCatalogImport = false
  })

  it.each([
    ['get', '/api/supplier/command-center', 'ops_dashboard'],
    ['get', '/api/supplier/run-sheet', 'ops_dashboard'],
    ['post', '/api/supplier/products/import/preview', 'catalog_import'],
    ['get', '/api/supplier/products/import/job-1', 'catalog_import'],
    ['post', '/api/supplier/products/images/import', 'catalog_import'],
    ['get', '/api/supplier/products/p1/substitutes', 'product_substitutes'],
    ['delete', '/api/supplier/products/p1/substitutes/s1', 'product_substitutes'],
    ['get', '/api/supplier/orders/o1/substitutions', 'product_substitutes'],
    ['get', '/api/supplier/orders/o1/fulfillment-issues', 'fulfillment_issues'],
    ['post', '/api/supplier/orders/o1/fulfillment-issues/shortage', 'fulfillment_issues'],
  ])('%s %s → %s', async (method, path, key) => {
    const res = await request(await app())
      [method](path)
      .send({})
    expect(res.status).toBe(418)
    expect(hits).toEqual([key])
  })
})

describe('catalog import multipart limits', () => {
  beforeEach(() => {
    allowCatalogImport = true
  })

  it.each(['csv', 'xlsx'])(
    'accepts a valid %s upload with all supported form fields',
    async (ext) => {
      const rows = [
        ['sku', 'name', 'unit', 'price'],
        ['tomato-1', 'Tomato', 'kg', 2],
      ]
      const book = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet(rows), 'Catalog')
      const payload =
        ext === 'csv'
          ? Buffer.from(rows.map((row) => row.join(',')).join('\n'))
          : XLSX.write(book, { type: 'buffer', bookType: 'xlsx' })
      const res = await request(await app())
        .post('/api/supplier/products/import/preview')
        .field('columnMapping', '{}')
        .field('categoryOverrides', '{}')
        .field('partial', 'false')
        .attach('file', payload, `catalog.${ext}`)
      expect(res.status).toBe(200)
      expect(res.body.ok).toBe(true)
    }
  )

  it('returns a normal validation response for excess form fields', async () => {
    const res = await request(await app())
      .post('/api/supplier/products/import/preview')
      .field('columnMapping', '{}')
      .field('categoryOverrides', '{}')
      .field('partial', 'false')
      .field('extra', 'ignored')
      .attach('file', Buffer.from('sku,name\ntomato-1,Tomato'), 'catalog.csv')
    expect(res.status).toBe(400)
    expect(res.body.error.name).toBe('VALIDATION_ERROR')
  })
})
