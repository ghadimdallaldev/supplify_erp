import { vi, it, expect } from 'vitest'
import request from 'supertest'

vi.mock('./config/env.js', async (importOriginal) => {
  const original = await importOriginal()
  return {
    ...original,
    config: {
      ...original.config,
      NODE_ENV: 'production',
      APP_ENV: 'dev',
      REDIS_URL: '',
      RATE_LIMIT_ENABLED: true,
      RATE_LIMIT_MAX: 31,
    },
  }
})

vi.mock('./routes/auth.routes.js', async () => {
  const { Router } = await import('express')
  const authRoutes = Router()
  authRoutes.get('/me', (_req, res) => res.json({ ok: true }))
  return { authRoutes }
})

vi.mock('./lib/db.js', async (importOriginal) => ({
  ...(await importOriginal()),
  pool: { query: vi.fn().mockResolvedValue({ rows: [] }), options: {} },
}))

it('uses one auth hit per request and keeps readiness outside the API quota', async () => {
  const { createApp } = await import('./app.js')
  const { markStartupMigrationsReady } = await import('./lib/startup-readiness.js')
  const client = request(createApp())
  expect((await client.get('/ready')).status).toBe(503)
  markStartupMigrationsReady()

  for (let hit = 0; hit < 30; hit++) {
    expect((await client.get('/auth/me')).status).toBe(200)
  }
  expect((await client.get('/auth/me')).status).toBe(429)
  expect((await client.get('/missing-test-route')).status).toBe(404)
  expect((await client.get('/missing-test-route')).status).toBe(429)
  expect((await client.get('/ready')).status).toBe(200)
})
