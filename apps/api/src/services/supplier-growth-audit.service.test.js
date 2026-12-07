import { beforeEach, describe, expect, it, vi } from 'vitest'

const { query, notify } = vi.hoisted(() => ({ query: vi.fn(), notify: vi.fn() }))
vi.mock('../lib/db.js', () => ({
  query,
  pool: { query },
  withTransaction: (run) => run({ query }),
  withSavepoint: (_client, run) => run(),
}))
vi.mock('../lib/cache.js', () => ({
  getCache: async () => null,
  setCache: async () => {},
  deleteCache: async () => {},
  getRedisClient: () => null,
}))
vi.mock('../lib/platform-settings.js', () => ({
  getReferralProgramConfig: async () => ({ referralValidityDays: 30 }),
  getFreeSandboxDays: async () => 30,
}))
vi.mock('../lib/subscription.js', () => ({
  assertSupplierActiveCustomerLocationCapacity: async () => {},
}))
vi.mock('./notification/in-app.js', () => ({ notifyTenantUsers: notify }))
vi.mock('../jobs/prospect-invite.job.js', () => ({ enqueueProspectInvite: vi.fn() }))
vi.mock('./relationship-writes.service.js', () => ({
  followSupplier: vi.fn(),
  SupplierBlockedError: class extends Error {},
  SupplierFollowLimitError: class extends Error {},
}))

import { createGrowthInvitation } from './supplier-growth-invitation.service.js'
import { respondToConnectionRequest } from './supplier-connection-request.service.js'
import { declineSponsorship } from './supplier-sponsorship.service.js'

const req = {
  requestId: 'qa-growth-audit',
  userData: { id: 'owner', role: 'SUPPLIER' },
  tenantContext: { tenantId: 'supplier', tenantType: 'SUPPLIER' },
}

beforeEach(() => {
  query.mockReset().mockImplementation(async (sql) => {
    if (sql.includes('SELECT * FROM supplier_customer_prospect'))
      return { rows: [{ id: 'prospect' }] }
    if (sql.includes('INSERT INTO supplier_growth_invitation'))
      return { rows: [{ id: 'invitation', channel: 'link' }] }
    if (sql.includes('SELECT name FROM supplier')) return { rows: [{ name: 'QA Supplier' }] }
    if (sql.includes('SELECT * FROM supplier_connection_request')) {
      return { rows: [{ id: 'connection', supplier_id: 'supplier', prospect_id: 'prospect' }] }
    }
    if (sql.includes('SELECT * FROM supplier_sponsorship')) {
      return {
        rows: [
          {
            id: 'sponsorship',
            restaurant_id: 'restaurant',
            supplier_id: 'supplier',
            status: 'offered',
          },
        ],
      }
    }
    return { rows: [] }
  })
  notify.mockReset().mockResolvedValue([])
})

function auditInsert() {
  const call = query.mock.calls.find(([sql]) => sql.includes('INSERT INTO audit_logs'))
  expect(call, 'business mutation must persist an audit entry').toBeDefined()
  return { values: call[1], payload: JSON.parse(call[1][6]) }
}

describe('growth audit persistence contract', () => {
  it('persists invitation action, tenant, resource and channel using the real audit writer', async () => {
    await createGrowthInvitation('supplier', 'prospect', { channel: 'link', req })
    const { values, payload } = auditInsert()
    expect(values.slice(0, 6)).toEqual([
      'growth.invite_sent',
      'owner',
      null,
      'SUPPLIER',
      'supplier',
      'invitation',
    ])
    expect(payload).toMatchObject({
      resource_type: 'supplier_growth_invitation',
      prospectId: 'prospect',
      channel: 'link',
    })
  })

  it.each([true, false])(
    'persists connection response accept=%s for its restaurant',
    async (accept) => {
      const restaurantReq = {
        ...req,
        tenantContext: { tenantId: 'restaurant', tenantType: 'RESTAURANT' },
      }
      await respondToConnectionRequest('connection', 'restaurant', accept, { req: restaurantReq })
      const { values, payload } = auditInsert()
      expect(values.slice(0, 6)).toEqual([
        accept ? 'growth.connection_accepted' : 'growth.connection_declined',
        'owner',
        null,
        'RESTAURANT',
        'restaurant',
        'connection',
      ])
      expect(payload.resource_type).toBe('supplier_connection_request')
    }
  )

  it('persists sponsorship lifecycle actions and metadata', async () => {
    await declineSponsorship('restaurant', 'sponsorship', { reason: 'qa-declined', req })
    const { values, payload } = auditInsert()
    expect(values[0]).toBe('growth.sponsorship.declined')
    expect(values[5]).toBe('sponsorship')
    expect(payload).toMatchObject({
      resource_type: 'supplier_sponsorship',
      restaurantId: 'restaurant',
      reason: 'qa-declined',
    })
  })
})
