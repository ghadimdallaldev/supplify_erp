import { beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * QA-API-BUG-011: LIMIT_EXCEEDED recommended every active paid plan, so a Supplier Scale
 * tenant at its 20-driver cap was told to upgrade to Supplier Growth or Supplier Scale.
 * Rows mirror the seeded supplier plans (display_order, limits).
 */
const mockQuery = vi.fn()
vi.mock('../db.js', () => ({
  query: (...args) => mockQuery(...args),
  withTransaction: vi.fn(),
}))
vi.mock('../cache.js', () => ({
  getCache: vi.fn().mockResolvedValue(null),
  setCache: vi.fn().mockResolvedValue(undefined),
  deleteCache: vi.fn().mockResolvedValue(undefined),
}))

const SUPPLIER_PLANS = [
  {
    code: 'gold',
    name: 'Supplier Growth',
    display_order: 20,
    limits: { drivers: 5, storage_mb: 5120 },
  },
  {
    code: 'platinum',
    name: 'Supplier Scale',
    display_order: 30,
    limits: { drivers: 20, storage_mb: 30720 },
  },
]

describe('getRecommendedPlanNames', () => {
  beforeEach(() => {
    mockQuery.mockReset()
    mockQuery.mockResolvedValue({ rows: SUPPLIER_PLANS })
  })

  it('keeps the historical list when no limit context is given', async () => {
    const { getRecommendedPlanNames } = await import('./plans.js')
    expect(await getRecommendedPlanNames('SUPPLIER')).toEqual(['Supplier Growth', 'Supplier Scale'])
  })

  it('recommends nothing when no other plan raises the exhausted limit', async () => {
    const { getRecommendedPlanNames } = await import('./plans.js')
    const names = await getRecommendedPlanNames('SUPPLIER', {
      limitKey: 'drivers',
      currentLimit: 20,
      currentPlanCode: 'platinum',
    })
    expect(names).toEqual([])
  })

  it('omits the current plan and plans with an equal limit', async () => {
    const { getRecommendedPlanNames } = await import('./plans.js')
    const names = await getRecommendedPlanNames('SUPPLIER', {
      limitKey: 'drivers',
      currentLimit: 5,
      currentPlanCode: 'free',
    })
    expect(names).toEqual(['Supplier Scale'])
  })

  it('treats -1 as unlimited and therefore higher', async () => {
    mockQuery.mockResolvedValue({
      rows: [
        ...SUPPLIER_PLANS,
        {
          code: 'unlimited',
          name: 'Supplier Unlimited',
          display_order: 40,
          limits: { drivers: -1 },
        },
      ],
    })
    const { getRecommendedPlanNames } = await import('./plans.js')
    const names = await getRecommendedPlanNames('SUPPLIER', {
      limitKey: 'drivers',
      currentLimit: 20,
      currentPlanCode: 'platinum',
    })
    expect(names).toHaveLength(1)
    expect(names[0]).toMatch(/Unlimited/)
  })
})
