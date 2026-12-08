import express from 'express'
import request from 'supertest'
import { describe, expect, it, vi } from 'vitest'

vi.mock('./logger.js', () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }))

const { forwardAsyncErrors } = await import('./forward-async-errors.js')

function buildApp() {
  const app = express()
  const router = express.Router()
  router.use(async (req, _res, next) => {
    if (req.path === '/middleware-throws') throw new Error('middleware boom')
    next()
  })
  router.get('/async-throws', async () => {
    throw new TypeError('handler boom')
  })
  router.get('/sync-throws', () => {
    throw new Error('sync boom')
  })
  router.get('/ok', async (_req, res) => {
    res.json({ ok: true })
  })
  router.get('/middleware-throws', (_req, res) => res.json({ reached: true }))
  app.use('/api', router)
  app.use((err, _req, res, _next) => res.status(500).json({ caught: err.message }))
  forwardAsyncErrors(app)
  return app
}

describe('forwardAsyncErrors', () => {
  it('sends an async route rejection to the error middleware', async () => {
    const res = await request(buildApp()).get('/api/async-throws')
    expect(res.status).toBe(500)
    expect(res.body).toEqual({ caught: 'handler boom' })
  })

  it('sends an async router middleware rejection to the error middleware', async () => {
    const res = await request(buildApp()).get('/api/middleware-throws')
    expect(res.status).toBe(500)
    expect(res.body).toEqual({ caught: 'middleware boom' })
  })

  it('keeps sync throws and normal responses working', async () => {
    const app = buildApp()
    expect((await request(app).get('/api/sync-throws')).body).toEqual({ caught: 'sync boom' })
    expect((await request(app).get('/api/ok')).body).toEqual({ ok: true })
  })

  it('leaves error handlers unwrapped and is safe to call twice', async () => {
    const app = buildApp()
    forwardAsyncErrors(app)
    const res = await request(app).get('/api/async-throws')
    expect(res.body).toEqual({ caught: 'handler boom' })
  })
})
