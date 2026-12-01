import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const evalMock = vi.fn()
const delMock = vi.fn()

const redisMock = {
  eval: evalMock,
  del: delMock,
}
let store

vi.mock('./cache.js', () => ({
  getRedisClient: vi.fn(),
}))
vi.mock('./logger.js', () => ({ logger: { info: vi.fn(), warn: vi.fn() } }))

async function createStore() {
  const { getRedisClient } = await import('./cache.js')
  vi.mocked(getRedisClient).mockReturnValue(redisMock)
  const { createRateLimitStore } = await import('./rate-limit-store.js')
  store = createRateLimitStore('rl:test')
  store.init({ windowMs: 60_000 })
  return store
}

describe('rate-limit-store', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.resetModules()
  })
  afterEach(() => {
    store?.shutdown()
    store = undefined
  })

  it('returns undefined when Redis is unavailable', async () => {
    const { getRedisClient } = await import('./cache.js')
    vi.mocked(getRedisClient).mockReturnValue(null)

    const { createRateLimitStore } = await import('./rate-limit-store.js')
    expect(createRateLimitStore('rl:test')).toBeUndefined()
  })

  it('reads the shared count and expiry in one Redis command', async () => {
    const limiter = await createStore()
    evalMock.mockResolvedValue([3, 45_000])
    const result = await limiter.increment('user-1')
    expect(evalMock).toHaveBeenCalledTimes(1)
    expect(evalMock).toHaveBeenCalledWith(
      expect.stringContaining('PEXPIRE'),
      1,
      'rl:test:user-1',
      60_000
    )
    expect(result.totalHits).toBe(3)
    expect(result.resetTime.getTime() - Date.now()).toBeGreaterThan(44_000)
  })

  it('keeps enforcing local counts through a disconnect and reconnect', async () => {
    const limiter = await createStore()
    evalMock
      .mockResolvedValueOnce([1, 60_000])
      .mockRejectedValueOnce(new Error('Redis offline'))
      .mockResolvedValueOnce([2, 45_000])

    expect((await limiter.increment('user-1')).totalHits).toBe(1)
    expect((await limiter.increment('user-1')).totalHits).toBe(2)
    expect((await limiter.increment('user-1')).totalHits).toBe(3)
    evalMock.mockResolvedValueOnce([6, 40_000])
    expect((await limiter.increment('user-1')).totalHits).toBe(6)
  })

  it('decrements and resets local state when Redis is disconnected', async () => {
    const limiter = await createStore()
    evalMock.mockRejectedValue(new Error('Redis offline'))
    delMock.mockRejectedValue(new Error('Redis offline'))
    expect((await limiter.increment('user-1')).totalHits).toBe(1)
    await limiter.decrement('user-1')
    expect((await limiter.increment('user-1')).totalHits).toBe(1)
    await limiter.resetKey('user-1')
    expect(delMock).toHaveBeenCalledWith('rl:test:user-1')
    expect((await limiter.increment('user-1')).totalHits).toBe(1)
  })
})
