import assert from 'node:assert/strict'
import fs from 'node:fs/promises'

const evidence = new URL('../../docs/qa/autonomous-2026-12-03/evidence/', import.meta.url)
const fixture = JSON.parse(await fs.readFile(
  new URL('../../tmp/qa-autonomous-backend/web-fixtures-retest.local.json', import.meta.url), 'utf8'
))
const subdir = process.env.QA_EVIDENCE_SUBDIR ? `${process.env.QA_EVIDENCE_SUBDIR.replace(/\/+$/, '')}/` : ''
const outFile = process.env.QA_SIGNED_CHECKS_OUT || 'backend/signed-access-checks.json'
const receipt = JSON.parse(await fs.readFile(new URL(`web/${subdir}real-receiving-result.json`, evidence), 'utf8'))
const api = 'http://127.0.0.1:3103'
assert.equal(fixture.api, api)
assert.equal(fixture.database, 'web_e2e')
const invoiceId = receipt.response.data.invoice.id
const driver = JSON.parse(await fs.readFile(new URL(`web/${subdir}real-driver-assignment.json`, evidence), 'utf8'))

const scenarios = [
  { name: 'Anonymous invoice denied', path: `/api/invoices/${invoiceId}`, expected: 401 },
  { name: 'Restaurant reads its own invoice', role: 'restaurant', path: `/api/invoices/${invoiceId}`, expected: 200 },
  { name: 'Supplier reads its own invoice', role: 'supplier', path: `/api/invoices/${invoiceId}`, expected: 200 },
  { name: 'Restaurant cannot read admin audit', role: 'restaurant', path: '/api/admin/audit', expected: 403 },
  { name: 'Supplier cannot read admin audit', role: 'supplier', path: '/api/admin/audit', expected: 403 },
  { name: 'Restaurant cannot list supplier drivers', role: 'restaurant', path: '/api/drivers', expected: 403 },
  { name: 'Supplier lists its assigned driver', role: 'supplier', path: '/api/drivers', expected: 200, expectsDriver: true },
  { name: 'Restaurant reads its own order', role: 'restaurant', path: `/api/orders/${receipt.id}`, expected: 200 },
  { name: 'Unrelated restaurant owner cannot read the order', role: 'foreignRestaurant', path: `/api/orders/${receipt.id}`, expected: 403 },
  { name: 'Unrelated restaurant owner cannot read the invoice', role: 'foreignRestaurant', path: `/api/invoices/${invoiceId}`, expected: [403, 404] },
  { name: 'Unrelated restaurant owner can switch to its own account', role: 'foreignRestaurant', path: '/api/branches/switch',
    data: { tenantId: fixture.foreignRestaurant.tenantId, tenantType: 'RESTAURANT' }, expected: 200 },
  { name: 'Unrelated restaurant owner cannot switch to the ordering account', role: 'foreignRestaurant', path: '/api/branches/switch',
    data: { tenantId: fixture.restaurant.tenantId, tenantType: 'RESTAURANT' }, expected: 403 },
]
const results = []
for (const { name, role, path, expected, expectsDriver, data } of scenarios) {
  const headers = role ? { authorization: `Bearer ${fixture[role].token}` } : {}
  const request = { headers, redirect: 'error', signal: AbortSignal.timeout(5000) }
  if (data) {
    headers['content-type'] = 'application/json'
    request.method = 'POST'
    request.body = JSON.stringify(data)
  }
  const response = await fetch(api + path, request)
  const body = await response.json()
  results.push({ name, status: response.status, expected, error: body.error?.name ?? null, requestId: body.requestId })
  if (expected !== 200) {
    assert.ok(body.data == null, name)
    if (data) assert.ok(!response.headers.has('set-cookie'), name)
  } else if (data) {
    assert.equal(body.data?.activeAccountId, data.tenantId, name)
  }
  if (expectsDriver) assert.ok(body.data?.drivers?.some(({ id }) => id === driver.driverId), name)
}
await fs.writeFile(new URL(outFile, evidence), JSON.stringify(results, null, 2) + '\n')
for (const { name, status, expected } of results) assert.ok([expected].flat().includes(status), name)
console.log(`${results.length} signed-fixture API authorization assertions passed.`)
