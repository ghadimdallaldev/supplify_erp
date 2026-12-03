import { beforeEach, describe, it, expect, vi } from 'vitest'
import { buildAccountLockedError, computeBillingAccessState } from './billing-service.js'

const mockQuery = vi.fn()

vi.mock('../db.js', () => ({
  query: (...args) => mockQuery(...args),
  withTransaction: async (fn) => fn({ query: (...args) => mockQuery(...args) }),
}))

vi.mock('../cache.js', () => ({
  getCache: vi.fn().mockResolvedValue(null),
  setCache: vi.fn().mockResolvedValue(undefined),
  deleteCache: vi.fn().mockResolvedValue(undefined),
}))

const mockResolveOrgBillingTenantId = vi.fn(async (tenantId) => tenantId)

vi.mock('../org-billing-tenant.js', () => ({
  resolveOrgBillingTenantId: (...args) => mockResolveOrgBillingTenantId(...args),
}))

vi.mock('../platform-settings.js', () => ({
  getFreeSandboxDays: vi.fn().mockResolvedValue(30),
  FREE_TRIAL_MIN_DAYS: 7,
  FREE_TRIAL_MAX_DAYS: 90,
  clampFreeTrialDays: (days, fallback = 30) => {
    const n = Number(days)
    const base = Number.isFinite(n) ? Math.round(n) : fallback
    return Math.min(90, Math.max(7, base))
  },
}))

const mockNotifyBillingTrialStarted = vi.fn().mockResolvedValue([])
const mockNotifyBillingActivated = vi.fn().mockResolvedValue([])
const mockNotifyBillingPlanChanged = vi.fn().mockResolvedValue([])
const mockNotifyBillingTrialExtended = vi.fn().mockResolvedValue([])

vi.mock('../../services/notification.service.js', () => ({
  notifyBillingTrialStarted: (...args) => mockNotifyBillingTrialStarted(...args),
  notifyBillingActivated: (...args) => mockNotifyBillingActivated(...args),
  notifyBillingPlanChanged: (...args) => mockNotifyBillingPlanChanged(...args),
  notifyBillingTrialExtended: (...args) => mockNotifyBillingTrialExtended(...args),
}))

describe('computeBillingAccessState', () => {
  it('free plan does not require payment', () => {
    const state = computeBillingAccessState({
      plan_code: 'free',
      status: 'ACTIVE',
    })
    expect(state.requiresPayment).toBe(false)
    expect(state.isLocked).toBe(false)
  })

  it('past due with grace period is not locked yet', () => {
    const graceEnd = new Date()
    graceEnd.setDate(graceEnd.getDate() + 3)
    const state = computeBillingAccessState({
      plan_code: 'gold',
      status: 'PAST_DUE',
      past_due_since: new Date().toISOString(),
      grace_period_ends_at: graceEnd.toISOString(),
      account_locked_at: null,
    })
    expect(state.isPastDue).toBe(true)
    expect(state.inGracePeriod).toBe(true)
    expect(state.isLocked).toBe(false)
    expect(state.daysUntilLock).toBeGreaterThan(0)
  })

  it('locked when account_locked_at is set', () => {
    const state = computeBillingAccessState({
      plan_code: 'gold',
      status: 'SUSPENDED',
      account_locked_at: new Date().toISOString(),
    })
    expect(state.isLocked).toBe(true)
  })

  it('pending activation is locked without past-due grace', () => {
    const state = computeBillingAccessState({
      plan_code: 'free',
      status: 'ACTIVE',
      account_locked_at: new Date().toISOString(),
      lock_reason: 'pending_activation',
    })
    expect(state.pendingActivation).toBe(true)
    expect(state.isLocked).toBe(true)
    expect(state.isPastDue).toBe(false)
    expect(state.inGracePeriod).toBe(false)
  })

  it('active paid plan is not locked', () => {
    const state = computeBillingAccessState({
      plan_id: 'plan-gold',
      plan_code: 'gold',
      status: 'ACTIVE',
      account_locked_at: null,
      lock_reason: null,
    })
    expect(state.isLocked).toBe(false)
    expect(state.requiresPayment).toBe(true)
    expect(state.pendingActivation).toBe(false)
  })

  it('active Free Trial with future expiry is not locked', () => {
    const expires = new Date()
    expires.setDate(expires.getDate() + 5)
    const state = computeBillingAccessState({
      plan_code: 'free',
      status: 'ACTIVE',
      account_locked_at: null,
      lock_reason: null,
      free_sandbox_expires_at: expires.toISOString(),
    })
    expect(state.isLocked).toBe(false)
    expect(state.freeSandboxDaysRemaining).toBeGreaterThan(0)
    expect(state.freeSandboxExpired).toBe(false)
  })

  it('expired Free Trial lock reason is flagged', () => {
    const state = computeBillingAccessState({
      plan_code: 'free',
      status: 'ACTIVE',
      account_locked_at: new Date().toISOString(),
      lock_reason: 'free_sandbox_expired',
    })
    expect(state.isLocked).toBe(true)
    expect(state.freeSandboxExpired).toBe(true)
    expect(state.pendingActivation).toBe(false)
  })

  it('SUSPENDED status is locked', () => {
    const state = computeBillingAccessState({
      plan_code: 'silver',
      status: 'SUSPENDED',
      account_locked_at: null,
    })
    expect(state.isLocked).toBe(true)
  })
})

describe('buildAccountLockedError', () => {
  it('returns pending activation message and upgrade path', () => {
    const err = buildAccountLockedError({
      amountDue: 0,
      access: {
        pendingActivation: true,
        lockReason: 'pending_activation',
        gracePeriodEndsAt: null,
      },
    })
    expect(err.name).toBe('ACCOUNT_LOCKED')
    expect(err.message).toMatch(/not activated/i)
    expect(err.details.pendingActivation).toBe(true)
    expect(err.details.upgradeUrl).toBe('/app/activate')
  })

  it('returns overdue message when not pending activation', () => {
    const err = buildAccountLockedError({
      amountDue: 50,
      access: {
        pendingActivation: false,
        lockReason: 'payment_overdue',
        gracePeriodEndsAt: null,
      },
    })
    expect(err.message).toMatch(/overdue/i)
    expect(err.details.amountDue).toBe(50)
  })

  it('returns Free Trial expired message', () => {
    const err = buildAccountLockedError({
      amountDue: 0,
      access: {
        pendingActivation: false,
        freeSandboxExpired: true,
        lockReason: 'free_sandbox_expired',
      },
    })
    expect(err.message).toBe(
      'Your Free Trial has expired. Upgrade your plan to continue using Supplify.'
    )
    expect(err.details.freeSandboxExpired).toBe(true)
    expect(err.details.lockReason).toBe('free_sandbox_expired')
  })
})

describe('checkoutSubscription free plan', () => {
  beforeEach(() => {
    mockQuery.mockReset()
    mockNotifyBillingTrialStarted.mockClear()
  })

  it('uses a selected active self-serve paid plan as the trial target', async () => {
    const { checkoutSubscription } = await import('./billing-service.js')

    mockQuery
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'plan-free',
            code: 'free',
            name: '30-day Free Trial',
            tenant_type: 'RESTAURANT',
            is_active: true,
          },
        ],
      })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'sub-1',
            tenant_id: 'rest-1',
            tenant_type: 'RESTAURANT',
            plan_id: 'plan-free',
            lock_reason: 'pending_activation',
            account_locked_at: new Date().toISOString(),
          },
        ],
      })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'plan-scale',
            code: 'platinum',
            name: 'Restaurant Scale',
            price_per_month: 349,
            price_per_year: 3490,
          },
        ],
      })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'sub-1',
            tenant_id: 'rest-1',
            tenant_type: 'RESTAURANT',
            free_sandbox_expires_at: new Date().toISOString(),
          },
        ],
      })

    const result = await checkoutSubscription({
      tenantId: 'rest-1',
      tenantType: 'RESTAURANT',
      planId: 'plan-free',
      billingCycle: 'MONTHLY',
      trialTargetPlanId: 'plan-scale',
    })

    expect(result?.trialTargetPlan).toEqual(
      expect.objectContaining({ id: 'plan-scale', code: 'platinum', name: 'Restaurant Scale' })
    )
    const targetLookup = mockQuery.mock.calls.find(
      (call) => typeof call[0] === 'string' && call[0].includes('code NOT IN')
    )
    expect(targetLookup?.[0]).toContain("code NOT IN ('free', 'enterprise')")
    expect(targetLookup?.[0]).toContain('COALESCE(requires_admin_assignment, false) = false')
    expect(targetLookup?.[1]).toEqual(['plan-scale', 'RESTAURANT'])
  })

  it('rejects hidden custom or enterprise trial targets', async () => {
    const { checkoutSubscription } = await import('./billing-service.js')

    mockQuery
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'plan-free',
            code: 'free',
            name: '30-day Free Trial',
            tenant_type: 'SUPPLIER',
            is_active: true,
          },
        ],
      })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'sub-1',
            tenant_id: 'sup-1',
            tenant_type: 'SUPPLIER',
            plan_id: 'plan-free',
            lock_reason: 'pending_activation',
          },
        ],
      })
      .mockResolvedValueOnce({ rows: [] })

    await expect(
      checkoutSubscription({
        tenantId: 'sup-1',
        tenantType: 'SUPPLIER',
        planId: 'plan-free',
        billingCycle: 'MONTHLY',
        trialTargetPlanId: 'enterprise-plan',
      })
    ).rejects.toMatchObject({ name: 'NOT_FOUND', message: 'Trial target plan not found' })
  })

  it('unlocks pending_activation when confirming free plan', async () => {
    const { checkoutSubscription } = await import('./billing-service.js')

    mockQuery
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'plan-free',
            code: 'free',
            name: 'Free',
            tenant_type: 'SUPPLIER',
            is_active: true,
          },
        ],
      })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'sub-1',
            tenant_id: 'sup-1',
            tenant_type: 'SUPPLIER',
            plan_id: 'plan-free',
            lock_reason: 'pending_activation',
            account_locked_at: new Date().toISOString(),
          },
        ],
      })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'plan-growth',
            code: 'gold',
            name: 'Supplier Growth',
            price_per_month: 99,
            price_per_year: 990,
          },
        ],
      })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'sub-1',
            tenant_id: 'sup-1',
            tenant_type: 'SUPPLIER',
            free_sandbox_expires_at: new Date().toISOString(),
          },
        ],
      })

    const result = await checkoutSubscription({
      tenantId: 'sup-1',
      tenantType: 'SUPPLIER',
      planId: 'plan-free',
      billingCycle: 'MONTHLY',
    })

    expect(result?.success).toBe(true)
    expect(result?.activated).toBe(true)
    expect(result?.pendingActivation).toBe(false)
    expect(result?.trialTargetPlan).toEqual(
      expect.objectContaining({ id: 'plan-growth', code: 'gold', name: 'Supplier Growth' })
    )

    const updateCall = mockQuery.mock.calls.find(
      (call) => typeof call[0] === 'string' && call[0].includes('UPDATE subscription SET')
    )
    expect(updateCall?.[0]).toMatch(/account_locked_at = NULL/)
    expect(updateCall?.[0]).toMatch(/lock_reason = NULL/)
    expect(updateCall?.[0]).toMatch(/free_sandbox_expires_at/)
    expect(updateCall?.[1]?.[4]).toBe('plan-growth')
    expect(mockNotifyBillingTrialStarted).toHaveBeenCalledWith(
      expect.objectContaining({
        tenantId: 'sup-1',
        tenantType: 'SUPPLIER',
      })
    )
  })
})

describe('extendFreeSandboxTrial', () => {
  beforeEach(() => {
    mockQuery.mockReset()
    mockNotifyBillingTrialExtended.mockClear()
  })

  it('extends expiry and clears lock for free plan', async () => {
    const { extendFreeSandboxTrial } = await import('./billing-service.js')
    mockQuery
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'sub-free',
            tenant_id: 'r1',
            tenant_type: 'RESTAURANT',
            plan_code: 'free',
            lock_reason: 'free_sandbox_expired',
          },
        ],
      })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({
        rows: [{ id: 'sub-free', free_sandbox_expires_at: new Date().toISOString() }],
      })

    const result = await extendFreeSandboxTrial('sub-free', { days: 30, adminUserId: 'admin-1' })

    expect(result.freeTrialDays).toBe(30)
    const updateCall = mockQuery.mock.calls.find(
      (call) => typeof call[0] === 'string' && call[0].includes('free_sandbox_expires_at')
    )
    expect(updateCall?.[0]).toMatch(/account_locked_at = NULL/)
    expect(updateCall?.[0]).toMatch(/lock_reason = NULL/)
    expect(mockNotifyBillingTrialExtended).toHaveBeenCalledWith(
      expect.objectContaining({
        tenantId: 'r1',
        tenantType: 'RESTAURANT',
        trialDays: 30,
      })
    )
  })

  it('clamps extension days to platform bounds at the service layer', async () => {
    const { extendFreeSandboxTrial } = await import('./billing-service.js')
    mockQuery
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'sub-free',
            tenant_id: 'r1',
            tenant_type: 'RESTAURANT',
            plan_code: 'free',
            lock_reason: 'free_sandbox_expired',
          },
        ],
      })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({
        rows: [{ id: 'sub-free', free_sandbox_expires_at: new Date().toISOString() }],
      })

    const result = await extendFreeSandboxTrial('sub-free', { days: 5, adminUserId: 'admin-1' })

    expect(result.freeTrialDays).toBe(7)
    expect(mockNotifyBillingTrialExtended).toHaveBeenCalledWith(
      expect.objectContaining({ trialDays: 7 })
    )
  })

  it('rejects extension for non-free plans', async () => {
    const { extendFreeSandboxTrial } = await import('./billing-service.js')
    mockQuery.mockResolvedValueOnce({
      rows: [{ id: 'sub-gold', plan_code: 'gold', tenant_id: 'r1', tenant_type: 'RESTAURANT' }],
    })

    await expect(extendFreeSandboxTrial('sub-gold', { days: 30 })).rejects.toMatchObject({
      code: 'VALIDATION_ERROR',
    })
  })
})

describe('unlockSubscriptionAccount', () => {
  beforeEach(() => {
    mockQuery.mockReset()
  })

  it('extends Free Trial when lock_reason is free_sandbox_expired', async () => {
    const { unlockSubscriptionAccount } = await import('./billing-service.js')
    mockQuery
      .mockResolvedValueOnce({
        rows: [
          {
            id: 'sub-free',
            tenant_id: 'r1',
            tenant_type: 'RESTAURANT',
            plan_code: 'free',
            lock_reason: 'free_sandbox_expired',
          },
        ],
      })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({
        rows: [{ free_sandbox_expires_at: new Date().toISOString() }],
      })

    await unlockSubscriptionAccount('sub-free', { unlockedBy: 'admin', adminUserId: 'a1' })

    const updateCall = mockQuery.mock.calls.find(
      (call) => typeof call[0] === 'string' && call[0].includes('free_sandbox_expires_at')
    )
    expect(updateCall).toBeTruthy()
  })
})

describe('getBillingStatus org branch billing', () => {
  beforeEach(() => {
    mockQuery.mockReset()
    mockResolveOrgBillingTenantId.mockReset()
    mockResolveOrgBillingTenantId.mockImplementation(async (tenantId) => tenantId)
  })

  it('uses main-branch subscription for access when active tenant is an org child', async () => {
    const { getBillingStatus } = await import('./billing-service.js')
    mockResolveOrgBillingTenantId.mockResolvedValue('main-supplier')

    mockQuery.mockImplementation((sql) => {
      const text = String(sql)
      if (text.includes('FROM subscription s') && text.includes('subscription_plan')) {
        return Promise.resolve({
          rows: [
            {
              id: 'sub-main',
              tenant_id: 'main-supplier',
              tenant_type: 'SUPPLIER',
              plan_code: 'gold',
              plan_id: 'plan-scale',
              status: 'ACTIVE',
              account_locked_at: null,
              lock_reason: null,
              billing_cycle: 'MONTHLY',
              price_per_month: 199,
              price_per_year: 1990,
            },
          ],
        })
      }
      return Promise.resolve({ rows: [] })
    })

    const status = await getBillingStatus('child-branch', 'SUPPLIER')

    expect(mockResolveOrgBillingTenantId).toHaveBeenCalledWith('child-branch', 'SUPPLIER')
    expect(status.access.pendingActivation).toBe(false)
    expect(status.access.isLocked).toBe(false)
    expect(status.usesOrgBilling).toBe(true)
    expect(status.billingTenantId).toBe('main-supplier')
    expect(status.subscription?.planCode).toBe('gold')
  })
})

describe('overdue renewal without an invoice', () => {
  const overdueSub = {
    id: 'sub-1',
    tenant_id: 't1',
    tenant_type: 'RESTAURANT',
    plan_code: 'gold',
    plan_id: 'plan-gold',
    plan_name: 'Gold',
    status: 'PAST_DUE',
    past_due_since: new Date().toISOString(),
    grace_period_ends_at: new Date(Date.now() + 6 * 86400000).toISOString(),
    account_locked_at: null,
    lock_reason: null,
    billing_cycle: 'MONTHLY',
    price_per_month: 49,
    price_per_year: 490,
  }

  function mockDb({ subscription = overdueSub, openInvoice = null } = {}) {
    const inserted = []
    mockQuery.mockImplementation((sql, params) => {
      const text = String(sql)
      if (text.includes('FROM subscription s')) {
        return Promise.resolve({ rows: subscription ? [subscription] : [] })
      }
      if (text.includes('INSERT INTO billing_invoice')) {
        const row = { id: 'inv-new', amount: params[4], status: 'OPEN', metadata: params[11] }
        inserted.push(row)
        return Promise.resolve({ rows: [row] })
      }
      if (text.includes('FROM billing_invoice') && text.includes("status = 'OPEN'")) {
        return Promise.resolve({ rows: openInvoice ? [openInvoice] : [] })
      }
      return Promise.resolve({ rows: [] })
    })
    return inserted
  }

  beforeEach(() => {
    mockQuery.mockReset()
    mockResolveOrgBillingTenantId.mockReset()
    mockResolveOrgBillingTenantId.mockImplementation(async (tenantId) => tenantId)
  })

  it('creates one renewal invoice for the plan price', async () => {
    const { ensureOverdueRenewalInvoice } = await import('./billing-service.js')
    const inserted = mockDb()
    const client = { query: (...args) => mockQuery(...args) }
    const invoice = await ensureOverdueRenewalInvoice(client, 'sub-1', 't1', 'RESTAURANT')
    expect(invoice?.id).toBe('inv-new')
    expect(inserted).toHaveLength(1)
    expect(Number(inserted[0].amount)).toBe(49)
    expect(JSON.parse(inserted[0].metadata).type).toBe('subscription_renewal')
  })

  it('reuses an open invoice instead of creating another', async () => {
    const { ensureOverdueRenewalInvoice } = await import('./billing-service.js')
    const inserted = mockDb({ openInvoice: { id: 'inv-open', amount: 49, status: 'OPEN' } })
    const client = { query: (...args) => mockQuery(...args) }
    const invoice = await ensureOverdueRenewalInvoice(client, 'sub-1', 't1', 'RESTAURANT')
    expect(invoice?.id).toBe('inv-open')
    expect(inserted).toHaveLength(0)
  })

  it('creates nothing for a subscription that is not overdue', async () => {
    const { ensureOverdueRenewalInvoice } = await import('./billing-service.js')
    const inserted = mockDb({
      subscription: {
        ...overdueSub,
        status: 'ACTIVE',
        past_due_since: null,
        grace_period_ends_at: null,
      },
    })
    const client = { query: (...args) => mockQuery(...args) }
    expect(await ensureOverdueRenewalInvoice(client, 'sub-1', 't1', 'RESTAURANT')).toBeNull()
    expect(inserted).toHaveLength(0)
  })

  it('an org branch pays the main branch invoice with a card saved on the branch', async () => {
    const { payOpenInvoices } = await import('./billing-service.js')
    mockResolveOrgBillingTenantId.mockResolvedValue('main-branch')
    const pmLookups = []
    mockDb({ openInvoice: { id: 'inv-open', amount: 49, status: 'OPEN', currency: 'USD' } })
    const base = mockQuery.getMockImplementation()
    mockQuery.mockImplementation((sql, params) => {
      if (String(sql).includes('FROM billing_payment_method')) {
        pmLookups.push(params)
        return Promise.resolve({ rows: [{ id: 'pm-branch', provider: 'stub' }] })
      }
      return base(sql, params)
    })
    await payOpenInvoices({
      tenantId: 'child-branch',
      tenantType: 'RESTAURANT',
      paymentMethodId: 'pm-branch',
      idempotencyKey: 'k1',
    }).catch(() => {})
    expect(pmLookups[0][1]).toEqual(['child-branch', 'main-branch'])
  })

  it('billing status shows the renewal amount as due', async () => {
    const { getBillingStatus } = await import('./billing-service.js')
    mockDb()
    const status = await getBillingStatus('t1', 'RESTAURANT')
    expect(status.access.isPastDue).toBe(true)
    expect(status.amountDue).toBe(49)
  })
})
