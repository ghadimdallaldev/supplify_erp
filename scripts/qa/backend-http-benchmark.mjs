/** Bounded, read-only local API measurements. Not a production load benchmark. */
import fs from 'node:fs'
import path from 'node:path'
import { performance } from 'node:perf_hooks'
import { createRequire } from 'node:module'

const root = path.resolve(import.meta.dirname, '../..')
const fixture = JSON.parse(fs.readFileSync(path.join(root, 'tmp/qa-autonomous-backend/web-fixtures.local.json'), 'utf8'))
if (fixture.api !== 'http://127.0.0.1:3101' || fixture.database !== 'web_e2e') throw new Error('Refusing non-isolated HTTP fixture')
const percentile = (samples, p) => [...samples].sort((a, b) => a - b)[Math.ceil(samples.length * p) - 1]
const result = {
  startedAt: new Date().toISOString(), api: fixture.api,
  scope: 'Loopback API, PostgreSQL16, synthetic signed OIDC, in-process cache; read-only small dataset',
  concurrentWork: 'Other API/PG/native regression workers may be running; do not compare to production budgets',
  routes: [],
}
for (const [role, endpoint] of [
  ['restaurant', '/auth/me'], ['restaurant', '/api/products?limit=24'],
  ['restaurant', '/api/orders?limit=20'], ['supplier', '/api/orders?limit=20'],
]) {
  async function run() {
    const start = performance.now()
    const response = await fetch(`${fixture.api}${endpoint}`, {
      headers: { authorization: `Bearer ${fixture[role].token}` },
      signal: AbortSignal.timeout(15000),
    })
    const body = await response.json()
    const ms = performance.now() - start
    if (response.status !== 200 || body.ok !== true) throw new Error(`${role} ${endpoint}: expected success, got ${response.status}`)
    return ms
  }
  const firstObservedMs = await run()
  for (let i = 0; i < 5; i++) await run()
  const samples = []
  for (let i = 0; i < 50; i++) samples.push(await run())
  result.routes.push({ role, endpoint, firstObservedMs, warmup: 5, count: samples.length,
    p50Ms: percentile(samples, .5), p95Ms: percentile(samples, .95), maxMs: Math.max(...samples), samplesMs: samples })
}
const requireApi = createRequire(new URL('../../apps/api/package.json', import.meta.url))
const { Client } = requireApi('pg')
const client = new Client({ connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e' })
await client.connect()
try {
  const { rows: identity } = await client.query('SELECT current_database() AS name, inet_server_port() AS port, version() AS version')
  if (identity[0].name !== 'web_e2e' || identity[0].port !== 55463) throw new Error('Refusing unexpected DB identity')
  result.database = identity[0]
  const { rows: counts } = await client.query(`SELECT
    (SELECT count(*)::int FROM restaurant) AS restaurants,
    (SELECT count(*)::int FROM supplier) AS suppliers,
    (SELECT count(*)::int FROM product) AS products,
    (SELECT count(*)::int FROM customer_order) AS orders`)
  result.dataset = counts[0]
  const { rows: inventory } = await client.query('SELECT product_id,available_qty,reserved_qty FROM inventory WHERE product_id=$1', [fixture.productId])
  result.inventorySnapshot = inventory
} finally {
  await client.end()
}
result.finishedAt = new Date().toISOString()
const target = path.join(root, 'docs/qa/autonomous-2026-12-03/evidence/backend/http-performance.json')
fs.writeFileSync(target, JSON.stringify(result, null, 2))
console.log(JSON.stringify({ file: target, dataset: result.dataset,
  routes: result.routes.map(({ role, endpoint, p50Ms, p95Ms, maxMs }) => ({ role, endpoint, p50Ms, p95Ms, maxMs })) }))
