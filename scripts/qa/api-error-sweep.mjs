/**
 * Call every registered API route with an empty body and random ids, as each tenant Owner and
 * anonymously, and report any 5xx. A 5xx on bad input means a handler let a validation,
 * not-found or type error escape instead of answering 400/404.
 *
 *   node scripts/qa/list-api-routes.mjs > tmp/api-routes.jsonl
 *   node scripts/qa/api-error-sweep.mjs [evidence-name] [empty|garbage]
 *
 * `empty` (default) sends `{}`. `garbage` sends wrong-typed fields and junk query parameters
 * (strings for numbers, objects for strings, impossible dates, negative and huge numbers).
 *
 * Runs only against the isolated fixture on 127.0.0.1:3103 (web_e2e). Routes that would end the
 * caller's own session, delete the account, act on webhooks, impersonate, or reset fixture state
 * are skipped and listed in the report.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '../..')
const name = process.argv[2] || 'api-error-sweep'
const mode = process.argv[3] || 'empty'
if (!['empty', 'garbage'].includes(mode)) throw new Error('mode must be empty or garbage')
const GARBAGE = {
  id: 'not-a-uuid', name: { $ne: 1 }, quantity: 'abc', qty: -1e308, price: 'NaN', amount: 1e309,
  items: 'not-an-array', date: '2026-02-31', startDate: 'yesterday', endDate: '9999-99-99',
  email: 12, status: ['x'], page: 'abc', limit: -5, productId: 'x', orderId: 'x', branchId: 'x',
  warehouseId: 'x', supplierId: 'x', restaurantId: 'x', notes: 'x'.repeat(5000),
}
const GARBAGE_QUERY = '?page=abc&limit=-5&offset=xyz&from=2026-13-45&to=notadate&status=%27&q=%25%00&sort=1;drop&id=not-a-uuid'
const outFile = path.join(root, 'docs/qa/autonomous-2026-12-03/evidence/backend', `${name}.json`)
const fixture = JSON.parse(
  fs.readFileSync(path.join(root, 'tmp/qa-autonomous-backend/web-fixtures-retest.local.json'), 'utf8')
)
const api = 'http://127.0.0.1:3103'
if (fixture.api !== api || fixture.database !== 'web_e2e') throw new Error('Expected the isolated fixture')

const routes = fs
  .readFileSync(path.join(root, 'tmp/api-routes.jsonl'), 'utf8')
  .trim()
  .split('\n')
  .map((l) => JSON.parse(l))

const SKIP = [
  /\/logout/, /^\/api\/account(\/|$)/, /\/e2e\//, /^\/api\/internal\//, /^\/webhooks\//,
  /impersonat/, /\/delete-account/, /\/close-account/, /\/transfer-ownership/, /\/leave$/,
  /\/sessions(\/|$)/, /\/revoke/, /^\/api\/admin(-dashboard)?\//, /\/context\/switch$/, /\/switch$/,
  /\/stream$/, /\/events$/, /\/sse/,
]
const RID = '00000000-0000-4000-8000-00000000e55e'
const fill = (p) =>
  p.replace(/\(\?:\/\(\[\^\/\]\+\?\)\)/g, `/${RID}`).replace(/:([A-Za-z_]+)\??/g, (m, key) =>
    /slug/i.test(key) ? 'qa-missing-slug' : /token|code/i.test(key) ? 'qa-missing-token' : RID
  )

const actors = [
  { role: 'supplier-owner', token: fixture.supplier.token },
  { role: 'restaurant-owner', token: fixture.restaurant.token },
  { role: 'anonymous', token: null },
]
const findings = []
const skipped = []
let calls = 0
const statusCounts = {}
for (const r of routes) {
  if (SKIP.some((re) => re.test(r.path))) {
    skipped.push(`${r.method} ${r.path}`)
    continue
  }
  const urlPath = fill(r.path)
  for (const actor of actors) {
    const headers = actor.token ? { authorization: `Bearer ${actor.token}` } : {}
    const hasBody = r.method !== 'GET' && r.method !== 'DELETE'
    if (hasBody) headers['content-type'] = 'application/json'
    let status
    let error = null
    try {
      const res = await fetch(`${api}${urlPath}${mode === 'garbage' ? GARBAGE_QUERY : ''}`, {
        method: r.method,
        headers,
        body: hasBody ? (mode === 'garbage' ? JSON.stringify(GARBAGE) : '{}') : undefined,
        redirect: 'manual',
        signal: AbortSignal.timeout(20000),
      })
      status = res.status
      try {
        const j = await res.json()
        error = j?.error ? `${j.error.name}: ${j.error.message}`.slice(0, 200) : null
      } catch {}
    } catch (e) {
      status = 'NETWORK'
      error = e.message
    }
    calls++
    statusCounts[status] = (statusCounts[status] || 0) + 1
    if (status === 'NETWORK' || status >= 500) findings.push({ method: r.method, route: r.path, url: urlPath, actor: actor.role, status, error })
  }
}
const byRoute = {}
for (const f of findings) (byRoute[`${f.method} ${f.route}`] ??= []).push(`${f.actor}:${f.status}`)
const report = {
  capturedAt: new Date().toISOString(),
  api,
  database: 'web_e2e',
  mode,
  routes: routes.length,
  calls,
  statusCounts,
  failingRoutes: Object.keys(byRoute).length,
  byRoute,
  findings,
  skipped,
}
fs.writeFileSync(outFile, JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({ out: path.relative(root, outFile), routes: routes.length, calls, failingRoutes: report.failingRoutes, skipped: skipped.length, statusCounts }))
for (const [k, v] of Object.entries(byRoute)) {
  const sample = findings.find((f) => `${f.method} ${f.route}` === k)
  console.log(`${k}  [${v.join(' ')}]  ${sample.error ?? ''}`)
}
process.exitCode = findings.length ? 1 : 0
