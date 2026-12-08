/**
 * Mutating-action and custom-role authorization check against the isolated fixture (port 3103).
 *
 *   node scripts/qa/role-mutation-check.mjs [evidence-name]
 *
 * Probes send an empty body or a random id, so an allowed caller is stopped by validation or a
 * missing row (400/404/409/422) and nothing real is changed. Oracle: the system role definitions
 * (tenant-roles.js) plus the guards in route-permissions.js and each route file. A caller holding
 * the permissions must not get 403 or 5xx; a caller without them must get 403. The Owner is the
 * baseline: a probe the Owner cannot pass is reported as baseline-unavailable, not scored.
 * Warehouse-scoped supplier staff are granted all warehouses for the run and restored at the end.
 *
 * Phase 2 (custom roles): the Owner creates a custom role through the API, assigns it to the
 * Viewer member, checks the new grant and the remaining denials, restores the Viewer role and
 * checks the grant is revoked at once. Escalation probes check that staff cannot create or
 * assign roles beyond their own permissions.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const root = path.resolve(import.meta.dirname, '../..')
const name = process.argv[2] || 'role-mutation'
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

const RID = '00000000-0000-4000-8000-00000000a11d'
// [method, path, body, requiredAll[], anyOf[]] — guards read from the route files.
const PROBES = {
  SUPPLIER: [
    ['POST', '/api/products', {}, [], ['CATALOG_EDIT', 'CATALOG_MANAGE']],
    ['PATCH', `/api/products/${RID}`, {}, [], ['CATALOG_EDIT', 'CATALOG_MANAGE']],
    ['DELETE', `/api/products/${RID}`, null, [], ['CATALOG_MANAGE']],
    ['POST', '/api/invoices', {}, ['INVOICES_VIEW'], ['INVOICES_CREATE', 'INVOICES_MANAGE']],
    ['PATCH', `/api/invoices/${RID}`, {}, ['INVOICES_VIEW'], ['INVOICES_EDIT', 'INVOICES_MANAGE']],
    ['PATCH', `/api/orders/${RID}`, {}, ['ORDERS_VIEW'], ['ORDERS_EDIT', 'ORDERS_MANAGE']],
    ['POST', '/api/roles', {}, [], ['SETTINGS_MANAGE']],
    ['PATCH', `/api/roles/${RID}`, {}, [], ['SETTINGS_MANAGE']],
    ['DELETE', `/api/roles/${RID}`, null, [], ['SETTINGS_MANAGE']],
    ['PATCH', `/api/drivers/${RID}`, {}, [], ['FULFILLMENT_MANAGE']],
    ['DELETE', `/api/drivers/${RID}`, null, [], ['FULFILLMENT_MANAGE']],
    ['POST', '/api/fulfillment/routes', {}, [], ['FULFILLMENT_MANAGE']],
    ['PATCH', `/api/fulfillment/routes/${RID}`, {}, [], ['FULFILLMENT_MANAGE']],
    ['POST', '/api/fulfillment/waves/generate', {}, [], ['FULFILLMENT_MANAGE']],
    ['POST', `/api/credit-notes/${RID}/apply`, {}, [], ['INVOICES_MANAGE']],
    ['POST', '/api/supplier/growth/sponsorships', {}, [], ['CUSTOMERS_MANAGE']],
    ['PUT', '/api/notifications/webhook', {}, [], ['SETTINGS_MANAGE']],
    ['PUT', '/api/loyalty/supplier/program', {}, [], ['CATALOG_MANAGE']],
    ['PATCH', `/api/inventory/product/${RID}`, {}, ['INVENTORY_VIEW'], ['INVENTORY_EDIT', 'INVENTORY_MANAGE']],
    ['POST', `/api/inventory/product/${RID}/adjustment`, {}, ['INVENTORY_VIEW'], ['INVENTORY_EDIT', 'INVENTORY_MANAGE']],
    ['POST', '/api/warehouses/routing/rules', {}, [], ['WAREHOUSES_MANAGE']],
    ['DELETE', `/api/warehouses/routing/rules/${RID}`, null, [], ['WAREHOUSES_MANAGE']],
    ['POST', `/api/roles/users/${RID}/assign`, {}, [], ['STAFF_MANAGE', 'STAFF_INVITE', 'SETTINGS_MANAGE']],
  ],
  RESTAURANT: [
    ['POST', '/api/quick-lists', {}, ['ORDERS_VIEW'], ['ORDERS_CREATE', 'ORDERS_MANAGE']],
    ['DELETE', `/api/quick-lists/${RID}`, null, ['ORDERS_VIEW'], ['ORDERS_CREATE', 'ORDERS_MANAGE']],
    ['POST', '/api/orders', {}, ['ORDERS_VIEW'], ['ORDERS_CREATE', 'ORDERS_MANAGE']],
    ['PATCH', `/api/orders/${RID}`, {}, ['ORDERS_VIEW'], ['ORDERS_EDIT', 'ORDERS_MANAGE']],
    ['POST', '/api/receiving/receive', {}, [], ['RECEIVING_MANAGE']],
    ['POST', `/api/restaurant-finance/invoices/${RID}/pay`, {}, [], ['PAYMENTS_MANAGE']],
    ['POST', '/api/restaurant-inventory/adjust', {}, [], ['INVENTORY_EDIT']],
    ['PATCH', `/api/restaurant-inventory/${RID}`, {}, [], ['INVENTORY_EDIT']],
    ['POST', '/api/recipes', {}, ['RECIPES_VIEW'], ['RECIPES_EDIT', 'RECIPES_MANAGE']],
    ['PATCH', `/api/recipes/${RID}`, {}, ['RECIPES_VIEW'], ['RECIPES_EDIT', 'RECIPES_MANAGE']],
    ['POST', '/api/reservations/tables', {}, ['RESERVATIONS_VIEW'], ['RESERVATIONS_CREATE', 'RESERVATIONS_MANAGE']],
    ['PATCH', `/api/reservations/${RID}`, {}, ['RESERVATIONS_VIEW'], ['RESERVATIONS_EDIT', 'RESERVATIONS_MANAGE']],
    ['POST', '/api/staff/members', {}, ['STAFF_VIEW'], ['STAFF_INVITE', 'STAFF_MANAGE']],
    ['PATCH', `/api/staff/shifts/${RID}`, {}, ['STAFF_VIEW'], ['STAFF_EDIT', 'STAFF_MANAGE']],
    ['POST', '/api/restaurant-onboarding/team', {}, [], ['STAFF_INVITE', 'STAFF_MANAGE']],
    ['DELETE', `/api/restaurant-onboarding/team/${RID}`, null, [], ['STAFF_MANAGE']],
    ['POST', '/api/disputes', {}, [], ['ORDERS_CREATE', 'RECEIVING_MANAGE']],
    ['POST', `/api/disputes/${RID}/attachments`, {}, [], ['ORDERS_CREATE']],
    ['POST', '/api/loyalty/restaurant/redeem-preview', {}, [], ['ORDERS_CREATE']],
    ['POST', '/api/roles', {}, [], ['SETTINGS_MANAGE']],
    ['DELETE', `/api/roles/${RID}`, null, [], ['SETTINGS_MANAGE']],
    ['PUT', '/api/notifications/webhook', {}, [], ['SETTINGS_MANAGE']],
    ['POST', `/api/roles/users/${RID}/assign`, {}, [], ['STAFF_MANAGE', 'STAFF_INVITE', 'SETTINGS_MANAGE']],
  ],
}

async function call(token, method, urlPath, body) {
  const res = await fetch(`${api}${urlPath}`, {
    method,
    headers: { authorization: `Bearer ${token}`, ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000),
  })
  let json = null
  try {
    json = await res.clone().json()
  } catch {}
  const error = json?.error ? `${json.error.name}: ${json.error.message}`.slice(0, 160) : null
  return { status: res.status, error, json }
}

const { Client } = createRequire(path.join(root, 'apps/api/package.json'))('pg')
const db = new Client({ connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e', options: '-c default_transaction_read_only=on' })
await db.connect()
const scopeOf = async (userId) =>
  (await db.query('SELECT mode FROM supplier_warehouse_access WHERE user_id = $1', [userId])).rows[0]?.mode ?? 'assigned'

const actors = { SUPPLIER: [], RESTAURANT: [] }
const defsByType = {}
for (const tenantType of ['SUPPLIER', 'RESTAURANT']) {
  const defs = Object.fromEntries(getSystemRoleDefinitions(tenantType).map((r) => [r.name, r]))
  defsByType[tenantType] = defs
  const owner = tenantType === 'SUPPLIER' ? fixture.supplier : fixture.restaurant
  actors[tenantType].push({ alias: `${tenantType.toLowerCase()}-owner`, role: 'Owner', token: owner.token,
    userId: owner.userId, permissions: new Set(resolveRolePermissionList(defs.Owner, tenantType)) })
  for (const [alias, m] of Object.entries(fixture.members)) {
    if (m.tenantType !== tenantType) continue
    actors[tenantType].push({ alias, role: m.roleName, token: m.token, userId: m.userId,
      scope: tenantType === 'SUPPLIER' ? await scopeOf(m.userId) : 'n/a',
      permissions: new Set(resolveRolePermissionList(defs[m.roleName], tenantType)) })
  }
}
await db.end()

const supplierOwner = actors.SUPPLIER[0]
const setScope = (actor, mode) =>
  call(supplierOwner.token, 'PUT', `/api/roles/users/${actor.userId}/warehouse-access`, { mode, warehouseIds: [] })
const scoped = actors.SUPPLIER.filter((a) => a.scope === 'assigned')
const scopeGrants = []
for (const a of scoped) scopeGrants.push({ role: a.role, granted: (await setScope(a, 'all')).status })

const allows = (perms, all, any) => all.every((p) => perms.has(p)) && any.some((p) => perms.has(p))
const cells = []
const baselineUnavailable = []
for (const tenantType of ['SUPPLIER', 'RESTAURANT']) {
  const [owner, ...members] = actors[tenantType]
  for (const [method, urlPath, body, all, any] of PROBES[tenantType]) {
    const o = await call(owner.token, method, urlPath, body)
    const label = `${method} ${urlPath.replace(RID, ':id')}`
    if (o.status === 403 || o.status >= 500) {
      baselineUnavailable.push({ tenantType, probe: label, ownerStatus: o.status, error: o.error })
      if (o.status >= 500) cells.push({ tenantType, probe: label, role: 'Owner', expected: 'not 403/5xx', actual: o.status, status: 'FAIL', error: o.error })
      continue
    }
    cells.push({ tenantType, probe: label, role: 'Owner', allowed: true, expected: 'not 403/5xx', actual: o.status, status: 'PASS' })
    for (const actor of members) {
      const allowed = allows(actor.permissions, all, any)
      const r = await call(actor.token, method, urlPath, body)
      const pass = allowed ? r.status !== 403 && r.status < 500 : r.status === 403
      cells.push({ tenantType, probe: label, role: actor.role, allowed, expected: allowed ? 'not 403/5xx' : 403,
        actual: r.status, status: pass ? 'PASS' : 'FAIL', error: pass ? undefined : r.error })
    }
  }
}

// Phase 2: custom roles, revocation and escalation.
const custom = []
const record = (tenantType, step, expected, actual, extra = {}) => {
  const pass = typeof expected === 'function' ? expected(actual) : actual === expected
  custom.push({ tenantType, step, expected: typeof expected === 'function' ? extra.expectedText : expected, actual, status: pass ? 'PASS' : 'FAIL', ...extra })
  delete custom.at(-1).expectedText
}
const CUSTOM = {
  SUPPLIER: { viewer: 'sup-viewer', manager: 'sup-supplier-manager', grant: ['CATALOG_VIEW', 'CATALOG_EDIT'],
    granted: ['POST', '/api/products', {}], stillDenied: [['DELETE', `/api/products/${RID}`, null], ['POST', '/api/invoices', {}]] },
  RESTAURANT: { viewer: 'res-viewer', manager: 'res-restaurant-manager', grant: ['ORDERS_VIEW', 'ORDERS_CREATE'],
    granted: ['POST', '/api/quick-lists', {}], stillDenied: [['PATCH', `/api/orders/${RID}`, {}], ['POST', '/api/receiving/receive', {}]] },
}
const notForbidden = (s) => s !== 403 && s < 500
for (const tenantType of ['SUPPLIER', 'RESTAURANT']) {
  const cfg = CUSTOM[tenantType]
  const owner = actors[tenantType][0]
  const viewer = actors[tenantType].find((a) => a.alias === cfg.viewer)
  const manager = actors[tenantType].find((a) => a.alias === cfg.manager)
  const roles = (await call(owner.token, 'GET', '/api/roles')).json?.data
  const roleList = Array.isArray(roles) ? roles : roles?.roles ?? []
  const viewerRole = roleList.find((r) => r.name === 'Viewer')
  const ownerRole = roleList.find((r) => r.name === 'Owner')
  const roleName = `QA custom ${tenantType.toLowerCase()} ${Date.now()}`
  const created = await call(owner.token, 'POST', '/api/roles', { name: roleName, permissions: cfg.grant })
  record(tenantType, 'Owner creates custom role', (s) => s === 200 || s === 201, created.status, { expectedText: '200/201', error: created.error })
  const roleId = created.json?.data?.id ?? created.json?.data?.role?.id
  if (!roleId || !viewerRole) {
    record(tenantType, 'custom role id and Viewer role resolved', true, false)
    continue
  }
  const before = await call(viewer.token, ...cfg.granted)
  record(tenantType, `Viewer before grant: ${cfg.granted[0]} ${cfg.granted[1]}`, 403, before.status)
  const assigned = await call(owner.token, 'POST', `/api/roles/users/${viewer.userId}/assign`, { role_id: roleId })
  record(tenantType, 'Owner assigns custom role to Viewer member', 200, assigned.status, { error: assigned.error })
  const after = await call(viewer.token, ...cfg.granted)
  record(tenantType, `custom role grants ${cfg.granted[0]} ${cfg.granted[1]}`, notForbidden, after.status, { expectedText: 'not 403/5xx', error: after.error })
  for (const probe of cfg.stillDenied) {
    const r = await call(viewer.token, ...probe)
    record(tenantType, `custom role still denies ${probe[0]} ${probe[1].replace(RID, ':id')}`, 403, r.status, { error: r.status === 403 ? undefined : r.error })
  }
  const restored = await call(owner.token, 'POST', `/api/roles/users/${viewer.userId}/assign`, { role_id: viewerRole.id })
  record(tenantType, 'Owner restores Viewer role', 200, restored.status, { error: restored.error })
  const revoked = await call(viewer.token, ...cfg.granted)
  record(tenantType, 'grant revoked immediately after reassignment', 403, revoked.status)
  // Escalation: the manager cannot mint or take permissions it does not hold.
  const managerPerms = manager.permissions
  const outside = [...actors[tenantType][0].permissions].filter((p) => !managerPerms.has(p))
  if (managerPerms.has('SETTINGS_MANAGE') && outside.length) {
    const esc = await call(manager.token, 'POST', '/api/roles', { name: `${roleName} esc`, permissions: [outside[0]] })
    record(tenantType, `manager cannot create role with ${outside[0]}`, 403, esc.status, { error: esc.status === 403 ? undefined : esc.error })
  }
  if (ownerRole) {
    const self = await call(manager.token, 'POST', `/api/roles/users/${manager.userId}/assign`, { role_id: ownerRole.id })
    record(tenantType, 'manager cannot assign Owner role to self', (s) => s === 403 || s === 400, self.status, { expectedText: '403/400', error: self.error })
    const viewerSelf = await call(viewer.token, 'POST', `/api/roles/users/${viewer.userId}/assign`, { role_id: ownerRole.id })
    record(tenantType, 'Viewer cannot assign Owner role to self', 403, viewerSelf.status)
  }
  const removed = await call(owner.token, 'DELETE', `/api/roles/${roleId}`)
  record(tenantType, 'Owner deletes unused custom role', (s) => s >= 200 && s < 300, removed.status, { expectedText: '2xx', error: removed.error })
}

for (const a of scoped) scopeGrants.find((g) => g.role === a.role).restored = (await setScope(a, 'assigned')).status

const all = [...cells, ...custom]
const failures = all.filter((c) => c.status === 'FAIL')
const report = {
  capturedAt: new Date().toISOString(),
  database: 'web_e2e',
  api,
  oracle: 'tenant-roles.js system roles + route-permissions.js and route guards',
  scored: all.length,
  passed: all.length - failures.length,
  failed: failures.length,
  scopeGrants,
  baselineUnavailable,
  failures,
  cells,
  custom,
}
fs.writeFileSync(outFile, JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({ out: path.relative(root, outFile), scored: report.scored, passed: report.passed, failed: report.failed, baselineUnavailable: baselineUnavailable.length }))
for (const f of failures.slice(0, 60)) console.log('FAIL', f.tenantType, f.role ?? '', f.probe ?? f.step, `expected ${f.expected} got ${f.actual}`, f.error ?? '')
for (const b of baselineUnavailable) console.log('BASELINE', b.tenantType, b.probe, b.ownerStatus, b.error ?? '')
process.exitCode = failures.length ? 1 : 0
