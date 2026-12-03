import { afterEach, describe, expect, it, vi, beforeEach } from 'vitest'

vi.mock('../config/env.js', () => ({
  config: {
    SESSION_SECRET: 'test-session-secret',
  },
}))

vi.mock('./db.js', () => ({
  query: vi.fn(),
}))

vi.mock('./rbac.js', () => ({
  getSupplierIdForRequest: vi.fn(),
  getRestaurantIdForRequest: vi.fn(),
}))

import { query } from './db.js'
import {
  appendObjectAccessSignature,
  renewStoredImageUrl,
  signObjectAccessParams,
  verifyObjectAccess,
} from './object-download-auth.js'

describe('object-download-auth', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('signObjectAccessParams produces verifiable sig/exp pair', async () => {
    const key = 'uploads/user-1/file.jpg'
    const { exp, sig } = signObjectAccessParams(key, 3600)
    const req = { query: { exp, sig } }
    expect(await verifyObjectAccess(key, req)).toBe(true)
  })

  it('allows authenticated user to read own upload prefix', async () => {
    const key = 'uploads/user-1/file.jpg'
    const req = { query: {}, userData: { id: 'user-1', role: 'RESTAURANT' } }
    expect(await verifyObjectAccess(key, req)).toBe(true)
  })

  it('allows public catalog product images without auth', async () => {
    vi.mocked(query).mockResolvedValueOnce({ rows: [{ public_catalog_enabled: true }] })
    const key = 'uploads/supplier-1/products/prod-1/main.webp'
    expect(await verifyObjectAccess(key, { query: {} })).toBe(true)
  })

  it('denies unknown keys without auth or signature', async () => {
    vi.mocked(query).mockResolvedValueOnce({ rows: [{ public_catalog_enabled: false }] })
    const key = 'uploads/supplier-1/products/prod-1/main.webp'
    expect(await verifyObjectAccess(key, { query: {} })).toBe(false)
  })

  describe('renewStoredImageUrl', () => {
    const key = 'uploads/user-1/photo one.jpg'
    const base = `https://api.example.com/api/files/object?key=${encodeURIComponent(key)}`
    const readable = (value) =>
      verifyObjectAccess(key, { query: Object.fromEntries(new URL(value).searchParams) })

    afterEach(() => vi.useRealTimers())

    it('renews an expired stored URL so other tenants can still load the image', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-01T10:00:00Z'))
      const stored = appendObjectAccessSignature(base, key)
      vi.setSystemTime(new Date('2026-12-02T10:00:00Z'))
      expect(await readable(stored)).toBe(false)

      const body = JSON.parse(
        JSON.stringify({ product: { image_url: stored, url: stored } }, renewStoredImageUrl)
      )
      expect(await readable(body.product.image_url)).toBe(true)
      expect(body.product.url).toBe(stored)
    })

    it('never signs a URL this server did not issue', () => {
      const forged = `${base}&exp=9999999999&sig=${'0'.repeat(64)}`
      expect(renewStoredImageUrl('image_url', base)).toBe(base)
      expect(renewStoredImageUrl('image_url', forged)).toBe(forged)
      const other = appendObjectAccessSignature(base, key).replace('user-1', 'user-2')
      expect(renewStoredImageUrl('image_url', other)).toBe(other)
    })
  })
})
