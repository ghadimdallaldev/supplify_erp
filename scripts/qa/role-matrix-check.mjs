/**
 * Runtime role x endpoint authorization matrix against the isolated fixture (port 3103).
 *
 *   node scripts/qa/role-matrix-check.mjs [evidence-name]
 *
 * Oracle: the system role definitions (tenant-roles.js). For each GET endpoint whose handler is
 * guarded by exactly one permission, a member holding that permission must get 2xx and a member
 * without it must get 403. The tenant Owner is the baseline: if the Owner itself cannot reach the
 * endpoint (plan, data or role gate), the endpoint is reported as baseline-unavailable instead of
 * being scored. Any 5xx is a failure. Cross-tenant probes check that each role is denied the other
 * tenant type's endpoints.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '../..')
const name = process.argv[2] || 'role-matrix'
const outFile = path.join(root, 'docs/qa/autonomous-2026-12-03/evidence/backend', `${name}.json`)
const fixture = JSON.parse(
  fs.readFileSync(path.join(root, 'tmp/qa-autonomous-backend/web-fixtures-retest.local.json'), 'utf8')
)
const api = 'http://127.0.0.1:3103'
if (fixture.api !== api || fixture.database !== 'web_e2e' || !fixture.members) {
  throw new Error('Restart serve-reuse so the fixture provisions role members')
}
const { getSystemRoleDefinitions, resolveRolePermissionList } = await import(
  new URL('../../apps/api/src/lib/tenant-roles.js', import.meta.url)
)

// Guards verified in source: single requirePermission on the handler, no router-level guard.
const ENDPOINTS = {
  SUPPLIER: [
    ['/api/credit-notes', 'INVOICES_VIEW'],
    ['/api/disputes/incoming', 'FULFILLMENT_VIEW'],
    ['/api/drivers', 'FULFILLMENT_VIEW'],
    ['/api/drivers/unlinked', 'FULFILLMENT_VIEW'],
    ['/api/loyalty/supplier/program', 'CATALOG_VIEW'],
    ['/api/loyalty/supplier/balances', 'ORDERS_VIEW'],
    ['/api/receiving/pending-orders/supplier', 'ORDERS_VIEW'],
    ['/api/supplier/growth/customers/prospects', 'GROWTH_VIEW'],
    ['/api/supplier/growth/sponsorships', 'GROWTH_VIEW'],
    ['/api/supplier/growth/metrics', 'GROWTH_VIEW'],
    ['/api/supplier/growth/sponsorships/eligibility', 'CUSTOMERS_MANAGE'],
    ['/api/supplier/cross-sell-opportunities', 'ORDERS_VIEW'],
    ['/api/supplier/demand-forecast', 'ORDERS_VIEW'],
    ['/api/supplier/slow-moving-inventory', 'WAREHOUSES_VIEW'],
    ['/api/supplier/invoices/receivables', 'INVOICES_VIEW'],
    ['/api/supplier/invoices/export.csv', 'INVOICES_VIEW'],
    ['/api/supplier/payments/export.csv', 'INVOICES_VIEW'],
    ['/api/supplier/accounting/summary.csv', 'INVOICES_VIEW'],
    ['/api/audit/logs', 'SETTINGS_VIEW'],
    ['/api/audit/logs/filters', 'SETTINGS_VIEW'],
    ['/api/audit/logs/export', 'SETTINGS_MANAGE'],
    ['/api/roles', 'SETTINGS_VIEW'],
    ['/api/roles/users', 'SETTINGS_VIEW'],
    ['/api/notifications/webhook', 'SETTINGS_VIEW'],
    ['/api/warehouses', 'WAREHOUSES_VIEW'],
    ['/api/warehouses/routing/rules', 'WAREHOUSES_MANAGE'],
  ],
  RESTAURANT: [
    ['/api/credit-notes', 'INVOICES_VIEW'],
    ['/api/disputes', 'ORDERS_VIEW'],
    ['/api/loyalty/restaurant/balances', 'ORDERS_VIEW'],
    ['/api/receiving/pending-orders', 'RECEIVING_VIEW'],
    ['/api/receiving/history', 'RECEIVING_VIEW'],
    ['/api/restaurant-finance/payables', 'INVOICES_VIEW'],
    ['/api/restaurant-finance/invoices', 'INVOICES_VIEW'],
    ['/api/restaurant-finance/invoices/export.csv', 'INVOICES_VIEW'],
    ['/api/restaurant-finance/invoices/analytics', 'INVOICES_VIEW'],
    ['/api/restaurant-finance/expenses', 'INVOICES_VIEW'],
    ['/api/restaurant-onboarding/profile', 'SETTINGS_VIEW'],
    ['/api/restaurant-onboarding/team', 'STAFF_VIEW'],
    ['/api/restaurant-org/reports/stock-transfer-suggestions', 'CATALOG_VIEW'],
    ['/api/audit/logs', 'SETTINGS_VIEW'],
    ['/api/audit/logs/export', 'SETTINGS_MANAGE'],
    ['/api/roles', 'SETTINGS_VIEW'],
    ['/api/roles/users', 'SETTINGS_VIEW'],
    ['/api/notifications/webhook', 'SETTINGS_VIEW'],
  ],
}
const CROSS = {
  SUPPLIER: ['/api/restaurant-finance/invoices', '/api/receiving/pending-orders', '/api/disputes'],
  RESTAURANT: ['/api/supplier/invoices/receivables', '/api/warehouses', '/api/disputes/incoming', '/api/drivers'],
}

async function get(token, urlPath) {
  const res = await fetch(`${api}${urlPath}`, {
    headers: { authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(15000),
  })
  let error = null
  try {
    const body = await res.clone().json()
    error = body?.error ? `${body.error.name}: ${body.error.message}`.slice(0, 160) : null
  } catch {}
  return { status: res.status, error }
}

import { createRequire } from 'node:module'
const { Client } = createRequire(path.join(root, 'apps/api/package.json'))('pg')
const db = new Client({ connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e', options: '-c default_transaction_read_only=on' })
await db.connect()
async function scopeOf(userId) {
  const { rows } = await db.query('SELECT mode FROM supplier_warehouse_access WHERE user_id = $1', [userId])
  return rows[0]?.mode ?? 'assigned'
}
// Warehouse-scoped supplier staff: only explicitly scoped surfaces are allowed (warehouse-access.js).
const SCOPED_EXEMPT = new Set(['/api/warehouses'])

const actors = { SUPPLIER: [], RESTAURANT: [] }
for (const tenantType of ['SUPPLIER', 'RESTAURANT']) {
  const defs = Object.fromEntries(getSystemRoleDefinitions(tenantType).map((r) => [r.name, r]))
  const owner = tenantType === 'SUPPLIER' ? fixture.supplier : fixture.restaurant
  actors[tenantType].push({ alias: `${tenantType.toLowerCase()}-owner`, role: 'Owner', token: owner.token,
    permissions: new Set(resolveRolePermissionList(defs.Owner, tenantType)) })
  for (const [alias, member] of Object.entries(fixture.members)) {
    if (member.tenantType !== tenantType) continue
    actors[tenantType].push({ alias, role: member.roleName, token: member.token, userId: member.userId,
      scope: tenantType === 'SUPPLIER' ? await scopeOf(member.userId) : 'n/a',
      permissions: new Set(resolveRolePermissionList(defs[member.roleName], tenantType)) })
  }
}

const cells = []
async function score(tenantType, urlPath, permission, actor, phase = 'default scope') {
  const scoped = actor.scope === 'assigned' && !SCOPED_EXEMPT.has(urlPath)
  const allowed = actor.permissions.has(permission) && !scoped
  const r = await get(actor.token, urlPath)
  const pass = allowed ? r.status >= 200 && r.status < 300 : r.status === 403
  return { tenantType, path: urlPath, permission, role: actor.role, scope: actor.scope, phase, allowed,
    expected: allowed ? '2xx' : 403, actual: r.status, status: pass ? 'PASS' : 'FAIL',
    error: pass ? (scoped && r.error ? r.error.split(':')[0] : undefined) : r.error }
}
const baseline = []
for (const tenantType of ['SUPPLIER', 'RESTAURANT']) {
  const [owner, ...members] = actors[tenantType]
  for (const [urlPath, permission] of ENDPOINTS[tenantType]) {
    const ownerResult = await get(owner.token, urlPath)
    const ownerOk = ownerResult.status >= 200 && ownerResult.status < 300
    baseline.push({ tenantType, path: urlPath, permission, ownerStatus: ownerResult.status, error: ownerResult.error })
    if (ownerResult.status >= 500) {
      cells.push({ tenantType, path: urlPath, permission, role: 'Owner', expected: '2xx', actual: ownerResult.status,
        status: 'FAIL', error: ownerResult.error })
    }
    if (!ownerOk) continue
    for (const actor of members) cells.push(await score(tenantType, urlPath, permission, actor))
  }
  for (const urlPath of CROSS[tenantType]) {
    for (const actor of actors[tenantType]) {
      const r = await get(actor.token, urlPath)
      const pass = r.status === 403 || r.status === 404
      cells.push({ tenantType, path: urlPath, permission: 'other tenant type', role: actor.role, allowed: false,
        expected: '403/404', actual: r.status, status: pass ? 'PASS' : 'FAIL', error: pass ? undefined : r.error })
    }
  }
}

// Phase 2: the Owner grants warehouse-scoped staff access to all warehouses through the real API;
// they are then scored against the permission oracle alone, and their scope is restored.
const owner = actors.SUPPLIER[0]
const grants = []
for (const actor of actors.SUPPLIER.filter((a) => a.scope === 'assigned')) {
  const put = async (mode) => {
    const res = await fetch(`${api}/api/roles/users/${actor.userId}/warehouse-access`, {
      method: 'PUT',
      headers: { authorization: `Bearer ${owner.token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ mode, warehouseIds: [] }),
    })
    return res.status
  }
  const deniedSelfGrant = await fetch(`${api}/api/roles/users/${actor.userId}/warehouse-access`, {
    method: 'PUT',
    headers: { authorization: `Bearer ${actor.token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ mode: 'all', warehouseIds: [] }),
  }).then((r) => r.status)
  cells.push({ tenantType: 'SUPPLIER', path: 'PUT /api/roles/users/:self/warehouse-access', permission: 'STAFF_MANAGE',
    role: actor.role, scope: actor.scope, phase: 'self grant', allowed: false, expected: 403, actual: deniedSelfGrant,
    status: deniedSelfGrant === 403 ? 'PASS' : 'FAIL' })
  const granted = await put('all')
  grants.push({ role: actor.role, granted })
  if (granted !== 200) continue
  const widened = { ...actor, scope: 'all' }
  for (const [urlPath, permission] of ENDPOINTS.SUPPLIER) {
    if (baseline.find((b) => b.tenantType === 'SUPPLIER' && b.path === urlPath && (b.ownerStatus < 200 || b.ownerStatus >= 300))) continue
    cells.push(await score('SUPPLIER', urlPath, permission, widened, 'all warehouses granted'))
  }
  grants[grants.length - 1].restored = await put('assigned')
}
await db.end()

const failures = cells.filter((c) => c.status === 'FAIL')
const report = {
  capturedAt: new Date().toISOString(),
  database: 'web_e2e',
  api,
  oracle: 'apps/api/src/lib/tenant-roles.js system role definitions',
  roles: Object.fromEntries(Object.entries(actors).map(([t, list]) => [t, list.map((a) => a.role)])),
  scored: cells.length,
  passed: cells.length - failures.length,
  failed: failures.length,
  scopeGrants: grants,
  baselineUnavailable: baseline.filter((b) => b.ownerStatus < 200 || b.ownerStatus >= 300),
  failures,
  cells,
}
fs.writeFileSync(outFile, JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({ out: path.relative(root, outFile), scored: report.scored, passed: report.passed,
  failed: report.failed, baselineUnavailable: report.baselineUnavailable.length }))
for (const f of failures.slice(0, 40)) console.log('FAIL', f.tenantType, f.role, f.path, `expected ${f.expected} got ${f.actual}`, f.error ?? '')
for (const b of report.baselineUnavailable) console.log('BASELINE', b.tenantType, b.path, b.ownerStatus, b.error ?? '')
process.exitCode = failures.length ? 1 : 0
