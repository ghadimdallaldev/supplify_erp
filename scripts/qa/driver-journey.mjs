/**
 * Real driver actor journey against the isolated business fixture (serve-reuse, port 3103).
 *
 *   node scripts/qa/driver-journey.mjs [evidence-name]
 *
 * Uses the fixture's signed bearer tokens for restaurant, supplier, two linked driver users and
 * an unrelated restaurant. Every step records the expected and actual HTTP outcome; the run
 * continues after a failing step so one defect does not hide the rest. PostgreSQL is read
 * (read-only session) for the independent oracle at the end.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { randomUUID } from 'node:crypto'

const root = path.resolve(import.meta.dirname, '../..')
const name = process.argv[2] || 'driver-journey'
const outFile = path.join(root, 'docs/qa/autonomous-2026-12-03/evidence/backend', `${name}.json`)
const fixture = JSON.parse(
  fs.readFileSync(path.join(root, 'tmp/qa-autonomous-backend/web-fixtures-retest.local.json'), 'utf8')
)
const api = 'http://127.0.0.1:3103'
if (fixture.api !== api || fixture.database !== 'web_e2e') throw new Error('Unexpected fixture identity')
for (const role of ['restaurant', 'supplier', 'driver', 'secondDriver', 'foreignRestaurant']) {
  if (!fixture[role]?.token) throw new Error(`Fixture has no ${role} token; restart serve-reuse`)
}

const steps = []
const ctx = {}
async function call(actor, method, urlPath, body) {
  const headers = { authorization: `Bearer ${fixture[actor].token}` }
  if (body !== undefined) headers['content-type'] = 'application/json'
  const res = await fetch(`${api}${urlPath}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  })
  let json = null
  try {
    json = await res.json()
  } catch {}
  return { status: res.status, json }
}
async function step(title, actor, method, urlPath, body, expected, check) {
  const result = await call(actor, method, urlPath, body)
  const want = Array.isArray(expected) ? expected : [expected]
  let pass = want.includes(result.status)
  let note = ''
  if (pass && check) {
    try {
      const out = await check(result.json?.data, result.json)
      if (out === false) pass = false
      else if (typeof out === 'string') note = out
    } catch (error) {
      pass = false
      note = error.message
    }
  }
  steps.push({
    title,
    actor,
    request: `${method} ${urlPath.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/gi, (m) => m.slice(0, 8))}`,
    expected: want,
    actual: result.status,
    status: pass ? 'PASS' : 'FAIL',
    note: note || (pass ? '' : JSON.stringify(result.json?.error ?? result.json)?.slice(0, 400)),
  })
  console.log(`${pass ? 'PASS' : 'FAIL'} ${title} (${result.status})${note ? ' - ' + note : ''}`)
  return result
}
const must = (cond, message) => {
  if (!cond) throw new Error(message)
  return true
}

// --- Setup: link two existing supplier driver records to the two driver users -------------
const drivers = (await call('supplier', 'GET', '/api/drivers')).json.data.drivers
const pick = (userId, exclude) =>
  drivers.find((d) => d.user_id === userId) ||
  drivers.find((d) => d.is_active && !d.user_id && d.id !== exclude)
const driverA = pick(fixture.driver.userId)
const driverB = pick(fixture.secondDriver.userId, driverA?.id)
if (!driverA || !driverB) throw new Error('Need two active supplier driver records to link')
ctx.driverA = driverA.id
ctx.driverB = driverB.id

await step('Driver user cannot link itself to a driver record', 'driver', 'PATCH', `/api/drivers/${ctx.driverA}`,
  { user_id: fixture.driver.userId }, 403)
await step('Supplier links driver A to driver user A', 'supplier', 'PATCH', `/api/drivers/${ctx.driverA}`,
  { user_id: fixture.driver.userId }, 200, (d) => must((d.driver ?? d).user_id === fixture.driver.userId, 'link not returned'))
await step('Supplier cannot link user A to a second driver record', 'supplier', 'PATCH', `/api/drivers/${ctx.driverB}`,
  { user_id: fixture.driver.userId }, [400, 409])
await step('Supplier links driver B to driver user B', 'supplier', 'PATCH', `/api/drivers/${ctx.driverB}`,
  { user_id: fixture.secondDriver.userId }, 200)

// --- Driver role restrictions (direct API) ------------------------------------------------
for (const [title, urlPath] of [
  ['Driver cannot list supplier drivers', '/api/drivers'],
  ['Driver cannot read invoices', '/api/invoices'],
  ['Driver cannot read billing subscription', '/api/billing/subscription'],
  ['Driver cannot manage catalog products', '/api/supplier/products'],
  ['Driver cannot read the team', '/api/team/members'],
  ['Driver cannot read admin audit', '/api/admin/audit'],
]) {
  await step(title, 'driver', 'GET', urlPath, undefined, [403, 404])
}

// --- Order placed by restaurant and prepared by supplier ----------------------------------
const order = await step('Restaurant places an order', 'restaurant', 'POST', '/api/orders',
  { items: [{ productId: fixture.productId, quantity: 1 }], idempotencyKey: randomUUID() }, [200, 201],
  (d) => must(d?.order?.id ?? d?.id ?? d?.orders?.[0]?.id, 'no order id'))
ctx.orderId = order.json?.data?.order?.id ?? order.json?.data?.id ?? order.json?.data?.orders?.[0]?.id
if (!ctx.orderId) throw new Error('Order placement failed; cannot continue')
const O = `/api/orders/${ctx.orderId}`
await step('Driver cannot read an order before assignment', 'driver', 'GET', O, undefined, [403, 404])
await step('Driver cannot update delivery before assignment', 'driver', 'PATCH', `${O}/delivery-status`,
  { status: 'picked_up' }, [403, 404, 409])
await step('Supplier acknowledges', 'supplier', 'PATCH', O, { status: 'ACKNOWLEDGED' }, 200)
await step('Supplier starts processing', 'supplier', 'PATCH', O, { status: 'PROCESSING' }, 200)
await step('Driver cannot assign itself', 'driver', 'POST', `${O}/assign-driver`, { driver_id: ctx.driverA }, 403)
await step('Supplier assigns driver A', 'supplier', 'POST', `${O}/assign-driver`, { driver_id: ctx.driverA }, 201)

// --- Assigned driver access, other driver denied ------------------------------------------
// Drivers have no ORDERS_VIEW; the driver clients read the assignment through /driver-detail.
await step('Assigned driver still has no general order read (ORDERS_VIEW)', 'driver', 'GET', O, undefined, 403)
const detail = await step('Assigned driver reads delivery detail', 'driver', 'GET', `${O}/driver-detail`, undefined, 200,
  (d) => {
    const a = d?.assignment ?? d?.driverAssignment ?? d?.assignments?.[0] ?? d?.driver_assignment
    ctx.assignmentId = a?.id ?? d?.driver_assignment_id
    return must(ctx.assignmentId, `no assignment id in ${Object.keys(d || {}).join(',')}`)
  })
await step('Unassigned driver B cannot read the order', 'secondDriver', 'GET', O, undefined, [403, 404])
await step('Unassigned driver B cannot read delivery detail', 'secondDriver', 'GET', `${O}/driver-detail`, undefined, [403, 404])
await step('Unassigned driver B cannot mark it picked up', 'secondDriver', 'PATCH', `${O}/delivery-status`,
  { status: 'picked_up' }, [403, 404])
await step('Unrelated restaurant cannot read tracking', 'foreignRestaurant', 'GET', `${O}/tracking`, undefined, [403, 404])

// --- Ship, GPS and tracking ---------------------------------------------------------------
await step('Supplier marks shipped', 'supplier', 'PATCH', O, { status: 'SHIPPED' }, 200)
await step('Driver cannot set dispatcher-only picked_up', 'driver', 'PATCH', `${O}/delivery-status`,
  { status: 'picked_up', driver_assignment_id: ctx.assignmentId }, 403)
await step('Supplier dispatcher marks picked up', 'supplier', 'PATCH', `${O}/delivery-status`,
  { status: 'picked_up', driver_assignment_id: ctx.assignmentId }, 200)
await step('Driver marks out for delivery', 'driver', 'PATCH', `${O}/delivery-status`,
  { status: 'out_for_delivery', driver_assignment_id: ctx.assignmentId }, 200)
const session = await step('Driver starts a tracking session', 'driver', 'POST', '/api/driver/tracking-sessions', {}, [200, 201],
  (d) => { ctx.sessionId = d?.session?.id ?? d?.id ?? d?.sessionId; return must(ctx.sessionId, 'no session id') })
if (ctx.sessionId) {
  const now = Date.now()
  await step('Driver uploads a GPS batch', 'driver', 'POST', `/api/driver/tracking-sessions/${ctx.sessionId}/locations/batch`,
    { points: [0, 1, 2].map((i) => ({ id: randomUUID(), sequence: i + 1, recordedAt: new Date(now - (2 - i) * 15000).toISOString(),
      latitude: 33.8938 + i * 0.001, longitude: 35.5018 + i * 0.001, accuracyMeters: 8 })) }, [200, 201, 202])
  await step('Second driver cannot write to driver A session', 'secondDriver', 'POST',
    `/api/driver/tracking-sessions/${ctx.sessionId}/heartbeat`, { networkState: 'online' }, [403, 404])
  await step('Driver heartbeat', 'driver', 'POST', `/api/driver/tracking-sessions/${ctx.sessionId}/heartbeat`,
    { gpsState: 'granted', networkState: 'online', batteryPercent: 64 }, [200, 204])
}
await step('Driver posts order location', 'driver', 'POST', `${O}/location`,
  { latitude: 33.8961, longitude: 35.5041, accuracyMeters: 6 }, [200, 201],
  (d) => (d?.stored === false ? `stored=false reason=${d?.reason}` : true))
await step('Restaurant sees live tracking', 'restaurant', 'GET', `${O}/tracking`, undefined, 200,
  (d) => JSON.stringify(d ?? {}).slice(0, 160))

// --- Proof of delivery and completion -----------------------------------------------------
await step('Empty proof of delivery is rejected', 'driver', 'POST', `${O}/complete-delivery`,
  { driver_assignment_id: ctx.assignmentId }, 400)
await step('Driver cannot use another order prefix as photo key', 'driver', 'POST', `${O}/complete-delivery`,
  { driver_assignment_id: ctx.assignmentId, file_key: 'pod/orders/00000000-0000-0000-0000-000000000000/x.jpg' }, [400, 403])
await step('Unassigned driver B cannot complete delivery', 'secondDriver', 'POST', `${O}/complete-delivery`,
  { driver_assignment_id: ctx.assignmentId, recipient_name: 'Intruder' }, [403, 404])
await step('Driver completes delivery with recipient name and location', 'driver', 'POST', `${O}/complete-delivery`,
  { driver_assignment_id: ctx.assignmentId, recipient_name: 'QA Receiving Clerk', notes: 'Left with kitchen',
    latitude: 33.8962, longitude: 35.5042 }, [200, 201])
await step('Completing the same delivery again is not duplicated', 'driver', 'POST', `${O}/complete-delivery`,
  { driver_assignment_id: ctx.assignmentId, recipient_name: 'QA Receiving Clerk' }, [200, 201, 400, 409])
await step('Restaurant reads proof of delivery', 'restaurant', 'GET', `${O}/proof-of-delivery`, undefined, 200,
  (d) => must(JSON.stringify(d).includes('QA Receiving Clerk'), 'recipient missing from proof'))
await step('Unrelated restaurant cannot read proof of delivery', 'foreignRestaurant', 'GET', `${O}/proof-of-delivery`,
  undefined, [403, 404])
if (ctx.sessionId) {
  await step('Driver stops tracking session', 'driver', 'POST', `/api/driver/tracking-sessions/${ctx.sessionId}/stop`,
    { reason: 'delivered' }, [200, 204])
}
await step('Driver cannot list supplier orders', 'driver', 'GET', '/api/orders?limit=50', undefined, 403)

// --- Scenario 2: reassignment, failed delivery and retry ----------------------------------
const second = await step('Restaurant places a second order', 'restaurant', 'POST', '/api/orders',
  { items: [{ productId: fixture.productId, quantity: 1 }], idempotencyKey: randomUUID() }, [200, 201])
ctx.retryOrderId = second.json?.data?.order?.id ?? second.json?.data?.id ?? second.json?.data?.orders?.[0]?.id
const R = `/api/orders/${ctx.retryOrderId}`
const assignmentFor = async (actor) => {
  const r = await call(actor, 'GET', `${R}/driver-detail`)
  const d = r.json?.data
  const a = d?.assignment ?? d?.driverAssignment ?? d?.assignments?.[0] ?? d?.driver_assignment
  return { status: r.status, id: a?.id ?? d?.driver_assignment_id }
}
if (ctx.retryOrderId) {
  await step('Supplier acknowledges order 2', 'supplier', 'PATCH', R, { status: 'ACKNOWLEDGED' }, 200)
  await step('Supplier processes order 2', 'supplier', 'PATCH', R, { status: 'PROCESSING' }, 200)
  await step('Supplier assigns driver A to order 2', 'supplier', 'POST', `${R}/assign-driver`, { driver_id: ctx.driverA }, 201)
  const firstA = await assignmentFor('driver')
  await step('Reassignment without a reason is rejected', 'supplier', 'POST', `${R}/reassign-driver`,
    { driver_id: ctx.driverB, reason: '' }, 400)
  await step('Supplier reassigns order 2 to driver B', 'supplier', 'POST', `${R}/reassign-driver`,
    { driver_id: ctx.driverB, reason: 'Driver A vehicle unavailable', driver_assignment_id: firstA.id }, 200)
  await step('Driver A loses access after reassignment', 'driver', 'GET', `${R}/driver-detail`, undefined, [403, 404])
  await step('Driver A cannot complete after reassignment', 'driver', 'POST', `${R}/complete-delivery`,
    { driver_assignment_id: firstA.id, recipient_name: 'Stale driver' }, [403, 404, 409])
  const assignB = await assignmentFor('secondDriver')
  steps.push({ title: 'Driver B sees the reassigned delivery', actor: 'secondDriver', request: `GET ${R.slice(0, 20)}/driver-detail`,
    expected: [200], actual: assignB.status, status: assignB.status === 200 && assignB.id ? 'PASS' : 'FAIL', note: '' })
  await step('Supplier marks order 2 shipped', 'supplier', 'PATCH', R, { status: 'SHIPPED' }, 200)
  await step('Driver B departs', 'secondDriver', 'PATCH', `${R}/delivery-status`,
    { status: 'out_for_delivery', driver_assignment_id: assignB.id }, 200)
  await step('Failed delivery without a reason is rejected', 'secondDriver', 'PATCH', `${R}/delivery-status`,
    { status: 'failed', driver_assignment_id: assignB.id }, 400)
  await step('Driver B records a failed delivery', 'secondDriver', 'PATCH', `${R}/delivery-status`,
    { status: 'failed', failure_reason: 'Kitchen closed on arrival', driver_assignment_id: assignB.id }, 200)
  await step('Driver cannot schedule the retry itself', 'secondDriver', 'POST', `${R}/delivery-retry`,
    { source_driver_assignment_id: assignB.id, driver_id: ctx.driverB, reason: 'Try again' }, 403)
  const retry = await step('Supplier schedules a retry with driver A', 'supplier', 'POST', `${R}/delivery-retry`,
    { source_driver_assignment_id: assignB.id, driver_id: ctx.driverA, reason: 'Redeliver next window' }, 201)
  await step('Retrying the same failed assignment twice is rejected', 'supplier', 'POST', `${R}/delivery-retry`,
    { source_driver_assignment_id: assignB.id, driver_id: ctx.driverA, reason: 'Duplicate retry' }, [400, 409])
  const retryA = await assignmentFor('driver')
  steps.push({ title: 'Driver A sees the retry assignment', actor: 'driver', request: `GET ${R.slice(0, 20)}/driver-detail`,
    expected: [200], actual: retryA.status, status: retryA.status === 200 && retryA.id && retryA.id !== assignB.id ? 'PASS' : 'FAIL',
    note: retry.json?.data ? Object.keys(retry.json.data).join(',') : '' })
  await step('Driver B can no longer act on the failed leg', 'secondDriver', 'POST', `${R}/complete-delivery`,
    { driver_assignment_id: assignB.id, recipient_name: 'Late' }, [400, 403, 404, 409])
  await step('Driver A departs on the retry', 'driver', 'PATCH', `${R}/delivery-status`,
    { status: 'out_for_delivery', driver_assignment_id: retryA.id }, 200)
  await step('Driver A completes the retry', 'driver', 'POST', `${R}/complete-delivery`,
    { driver_assignment_id: retryA.id, recipient_name: 'QA Retry Clerk' }, [200, 201])
}

// --- Independent PostgreSQL oracle --------------------------------------------------------
const requireApi = createRequire(path.join(root, 'apps/api/package.json'))
const { Client } = requireApi('pg')
const db = new Client({ connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e', options: '-c default_transaction_read_only=on' })
await db.connect()
const q = async (sql, params) => (await db.query(sql, params)).rows
const [identity] = await q('SELECT current_database() AS name, inet_server_port() AS port')
const oracle = {
  identity,
  order: (await q('SELECT status, total_amount, currency FROM customer_order WHERE id = $1', [ctx.orderId]))[0],
  assignments: await q(`SELECT driver_id, status, picked_up_at IS NOT NULL AS picked_up, delivered_at IS NOT NULL AS delivered
                         FROM driver_assignments WHERE order_id = $1`, [ctx.orderId]),
  proofs: await q(`SELECT recipient_name, delivered_by, delivery_gps_lat IS NOT NULL AS has_location, driver_assignment_id
                    FROM proof_of_delivery WHERE order_id = $1`, [ctx.orderId]),
  trackingSessions: ctx.sessionId
    ? await q('SELECT status, driver_id FROM driver_tracking_session WHERE id = $1', [ctx.sessionId]).catch((e) => ({ error: e.message }))
    : [],
  locationPoints: await q(`SELECT count(*)::int AS n FROM driver_location_ping WHERE session_id = $1`, [ctx.sessionId ?? null])
    .catch((e) => ({ error: e.message })),
  links: await q('SELECT id, user_id FROM drivers WHERE id = ANY($1::uuid[])', [[ctx.driverA, ctx.driverB]]),
  retryOrder: ctx.retryOrderId ? (await q('SELECT status FROM customer_order WHERE id = $1', [ctx.retryOrderId]))[0] : null,
  retryAssignments: ctx.retryOrderId
    ? await q(`SELECT driver_id, status, failure_reason, retry_of_assignment_id IS NOT NULL AS is_retry,
                      superseded_by_assignment_id IS NOT NULL AS superseded
               FROM driver_assignments WHERE order_id = $1 ORDER BY assigned_at`, [ctx.retryOrderId])
    : [],
  retryProofs: ctx.retryOrderId
    ? await q('SELECT recipient_name, delivered_by FROM proof_of_delivery WHERE order_id = $1', [ctx.retryOrderId])
    : [],
}
await db.end()

const report = {
  capturedAt: new Date().toISOString(),
  database: 'web_e2e',
  api,
  auth: 'synthetic JWT/JWKS bearer (fixture issuer)',
  orderRef: ctx.orderId.slice(0, 8).toUpperCase(),
  passed: steps.filter((s) => s.status === 'PASS').length,
  failed: steps.filter((s) => s.status === 'FAIL').length,
  steps,
  oracle,
}
fs.writeFileSync(outFile, JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({ out: path.relative(root, outFile), passed: report.passed, failed: report.failed }))
process.exitCode = report.failed ? 1 : 0
