import { MemoryStore } from 'express-rate-limit'
import { getRedisClient } from './cache.js'
import { logger } from './logger.js'

const incrementWithExpiry = `
local hits = redis.call('INCR', KEYS[1])
local ttl = redis.call('PTTL', KEYS[1])
if ttl < 0 then
  redis.call('PEXPIRE', KEYS[1], ARGV[1])
  ttl = tonumber(ARGV[1])
end
return {hits, ttl}
`

class RedisRateLimitStore {
  local = new MemoryStore()
  degraded = false

  /** @param {string} prefix */
  constructor(prefix) {
    this.prefix = prefix
    /** @type {import('ioredis').default} */
    this.client = getRedisClient()
  }

  /** @param {{ windowMs: number }} options */
  init(options) {
    this.windowMs = options.windowMs
    this.local.init(options)
  }

  /** @param {string} key */
  redisKey(key) {
    return `${this.prefix}:${key}`
  }

  /** @param {string} key */
  async increment(key) {
    // Track pre-outage hits as well so a disconnect cannot grant another local quota.
    const localResult = await this.local.increment(key)
    try {
      const [totalHits, ttl] = await this.client.eval(
        incrementWithExpiry,
        1,
        this.redisKey(key),
        this.windowMs
      )
      if (this.degraded) {
        this.degraded = false
        logger.info('Shared rate limiter recovered', { prefix: this.prefix })
      }
      if (totalHits >= localResult.totalHits) {
        return { totalHits, resetTime: new Date(Date.now() + ttl) }
      }
    } catch {
      this.logDegraded()
    }
    return localResult
  }

  /** @param {string} key */
  async decrement(key) {
    await this.local.decrement(key)
    try {
      // A delayed decrement must not recreate an expired counter with no TTL.
      await this.client.eval(
        "if tonumber(redis.call('GET', KEYS[1]) or '0') > 0 then redis.call('DECR', KEYS[1]) end",
        1,
        this.redisKey(key)
      )
    } catch {
      this.logDegraded()
    }
  }

  /** @param {string} key */
  async resetKey(key) {
    await this.local.resetKey(key)
    try {
      await this.client.del(this.redisKey(key))
    } catch {
      this.logDegraded()
    }
  }

  shutdown() {
    this.local.shutdown()
  }

  logDegraded() {
    if (this.degraded) return
    this.degraded = true
    logger.warn('Shared rate limiter unavailable; enforcing per-process limits', {
      prefix: this.prefix,
    })
  }
}

/**
 * @param {string} prefix Redis key prefix for this limiter (e.g. rl:auth)
 * @returns {RedisRateLimitStore | undefined} Store instance, or undefined to use in-memory fallback
 */
export function createRateLimitStore(prefix) {
  const client = getRedisClient()
  if (!client) {
    return undefined
  }

  return new RedisRateLimitStore(prefix)
}
