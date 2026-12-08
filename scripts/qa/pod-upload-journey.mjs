/**
 * Proof-of-delivery photo and signature upload journey against the isolated fixture.
 *
 *   QA_FIXTURE_STORAGE=local node scripts/qa/local-business-fixture.mjs serve-reuse   # in another shell
 *   node scripts/qa/pod-upload-journey.mjs [evidence-name]
 *
 * Needs the fixture started with local-disk storage. The restaurant places an order, the
 * supplier prepares and assigns driver A (linked by driver-journey.mjs or here), and driver A
 * presigns, uploads a real PNG photo and a PNG signature through the API upload endpoint, then
 * completes delivery with both keys. Checks: wrong type, oversize and foreign-order keys are
 * refused; the restaurant can read the proof and fetch the photo; an unrelated restaurant and
 * the unassigned driver cannot. PostgreSQL is read (read-only) for the oracle.
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { createRequire } from 'node:module'
import { randomUUID } from 'node:crypto'

const root = path.resolve(import.meta.dirname, '../..')
const name = process.argv[2] || 'pod-upload-journey'
const outFile = path.join(root, 'docs/qa/autonomous-2026-12-03/evidence/backend', `${name}.json`)
const fixture = JSON.parse(
  fs.readFileSync(path.join(root, 'tmp/qa-autonomous-backend/web-fixtures-retest.local.json'), 'utf8')
)
const api = 'http://127.0.0.1:3103'
if (fixture.api !== api || fixture.database !== 'web_e2e') throw new Error('Unexpected fixture identity')

/** Minimal valid RGB PNG (solid colour) so image validation sees real pixels. */
function png(width, height, rgb) {
  const crcTable = Array.from({ length: 256 }, (_, n) => {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    return c >>> 0
  })
  const crc = (buf) => {
    let c = 0xffffffff
    for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8)
    return (c ^ 0xffffffff) >>> 0
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4)
    len.writeUInt32BE(data.length)
    const td = Buffer.concat([Buffer.from(type), data])
    const c = Buffer.alloc(4)
    c.writeUInt32BE(crc(td))
    return Buffer.concat([len, td, c])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8
  ihdr[9] = 2
  const row = Buffer.concat([Buffer.from([0]), Buffer.from(Array.from({ length: width }, () => rgb).flat())])
  const raw = Buffer.concat(Array.from({ length: height }, () => row))
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const steps = []
const ctx = {}
async function call(actor, method, urlPath, body, extraHeaders = {}) {
  const headers = { ...(fixture[actor]?.token ? { authorization: `Bearer ${fixture[actor].token}` } : {}), ...extraHeaders }
  let payload
  if (Buffer.isBuffer(body)) payload = body
  else if (body !== undefined) {
    headers['content-type'] = 'application/json'
    payload = JSON.stringify(body)
  }
  const res = await fetch(`${api}${urlPath}`, { method, headers, body: payload, signal: AbortSignal.timeout(20000) })
  const buf = Buffer.from(await res.arrayBuffer())
  let json = null
  try {
    json = JSON.parse(buf.toString('utf8'))
  } catch {}
  return { status: res.status, json, buf, type: res.headers.get('content-type') }
}
async function step(title, actor, method, urlPath, body, expected, check, headers) {
  const r = await call(actor, method, urlPath, body, headers)
  const want = Array.isArray(expected) ? expected : [expected]
  let pass = want.includes(r.status)
  let note = ''
  if (pass && check) {
    try {
      const out = await check(r.json?.data, r)
      if (out === false) pass = false
      else if (typeof out === 'string') note = out
    } catch (e) {
      pass = false
      note = e.message
    }
  }
  steps.push({ title, actor, request: `${method} ${urlPath.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/gi, (m) => m.slice(0, 8))}`.split('?')[0],
    expected: want, actual: r.status, status: pass ? 'PASS' : 'FAIL',
    note: note || (pass ? '' : JSON.stringify(r.json?.error ?? r.json)?.slice(0, 300)) })
  console.log(`${pass ? 'PASS' : 'FAIL'} ${title} (${r.status})${note ? ' - ' + note : ''}`)
  return r
}
const must = (cond, message) => {
  if (!cond) throw new Error(message)
  return true
}

// Driver A linked to the fixture driver user (idempotent with driver-journey.mjs).
const drivers = (await call('supplier', 'GET', '/api/drivers')).json.data.drivers
const driverA = drivers.find((d) => d.user_id === fixture.driver.userId) || drivers.find((d) => d.is_active && !d.user_id)
if (!driverA) throw new Error('No driver record available')
if (driverA.user_id !== fixture.driver.userId) {
  await step('Supplier links driver A', 'supplier', 'PATCH', `/api/drivers/${driverA.id}`, { user_id: fixture.driver.userId }, 200)
}

const order = await step('Restaurant places an order', 'restaurant', 'POST', '/api/orders',
  { items: [{ productId: fixture.productId, quantity: 1 }], idempotencyKey: randomUUID() }, [200, 201])
ctx.orderId = order.json?.data?.order?.id ?? order.json?.data?.id ?? order.json?.data?.orders?.[0]?.id
if (!ctx.orderId) throw new Error('Order placement failed')
const O = `/api/orders/${ctx.orderId}`
await step('Supplier acknowledges', 'supplier', 'PATCH', O, { status: 'ACKNOWLEDGED' }, 200)
await step('Supplier processes', 'supplier', 'PATCH', O, { status: 'PROCESSING' }, 200)
await step('Supplier assigns driver A', 'supplier', 'POST', `${O}/assign-driver`, { driver_id: driverA.id }, 201)
await step('Driver reads delivery detail', 'driver', 'GET', `${O}/driver-detail`, undefined, 200, (d) => {
  const a = d?.assignment ?? d?.driverAssignment ?? d?.assignments?.[0] ?? d?.driver_assignment
  ctx.assignmentId = a?.id ?? d?.driver_assignment_id
  return must(ctx.assignmentId, 'no assignment id')
})
await step('Supplier marks shipped', 'supplier', 'PATCH', O, { status: 'SHIPPED' }, 200)
await step('Dispatcher marks picked up', 'supplier', 'PATCH', `${O}/delivery-status`,
  { status: 'picked_up', driver_assignment_id: ctx.assignmentId }, 200)
await step('Driver marks out for delivery', 'driver', 'PATCH', `${O}/delivery-status`,
  { status: 'out_for_delivery', driver_assignment_id: ctx.assignmentId }, 200)

const photo = png(64, 48, [30, 140, 90])
const signature = png(120, 40, [20, 20, 20])
const presign = (actor, fileName, fileType, fileSize, expected, title) =>
  step(title, actor, 'POST', `${O}/proof-of-delivery/presign`, { fileName, fileType, fileSize }, expected)

await presign('driver', 'pod.gif', 'image/gif', 100, 400, 'Presign refuses a non-image type')
await presign('driver', 'pod.png', 'image/png', 50 * 1024 * 1024, 400, 'Presign refuses an oversize photo')
await presign('secondDriver', 'pod.png', 'image/png', photo.length, [403, 404], 'Unassigned driver cannot presign')
const pPhoto = await presign('driver', 'pod-photo.png', 'image/png', photo.length, 200, 'Driver presigns the delivery photo')
const pSig = await presign('driver', 'pod-signature.png', 'image/png', signature.length, 200, 'Driver presigns the signature')
ctx.photoKey = pPhoto.json?.data?.fileKey
ctx.sigKey = pSig.json?.data?.fileKey
const uploadPath = (r) => {
  const u = r.json?.data?.presignedUrl
  return u ? new URL(u, api).pathname + new URL(u, api).search : null
}
if (ctx.photoKey && ctx.sigKey) {
  const photoPath = uploadPath(pPhoto)
  const sigPath = uploadPath(pSig)
  await step('JSON body to the upload URL is refused, not a crash', 'driver', 'PUT', photoPath, { not: 'bytes' }, 400)
  await step('Unassigned driver cannot use the photo upload token', 'secondDriver', 'PUT', photoPath, photo, [400, 403],
    undefined, { 'content-type': 'image/png' })
  await step('Driver uploads the photo bytes', 'driver', 'PUT', photoPath, photo, [200, 204], undefined, { 'content-type': 'image/png' })
  await step('Identical re-upload on the same token is idempotent', 'driver', 'PUT', photoPath, photo, [200, 204], undefined, { 'content-type': 'image/png' })
  await step('Different bytes on a used token are refused', 'driver', 'PUT', photoPath, png(64, 48, [200, 10, 10]), [400, 409],
    undefined, { 'content-type': 'image/png' })
  await step('Driver uploads the signature bytes', 'driver', 'PUT', sigPath, signature, [200, 204], undefined, { 'content-type': 'image/png' })
  await step('Driver completes delivery with photo and signature', 'driver', 'POST', `${O}/complete-delivery`,
    { driver_assignment_id: ctx.assignmentId, file_key: ctx.photoKey, signature_file_key: ctx.sigKey,
      recipient_name: 'QA Signature Clerk', latitude: 33.8962, longitude: 35.5042 }, [200, 201])
  await step('Restaurant reads proof with photo and signature', 'restaurant', 'GET', `${O}/proof-of-delivery`, undefined, 200,
    (d) => {
      ctx.photoUrl = d?.proof?.delivery_photo_url
      ctx.sigUrl = d?.proof?.signature_image_url
      must(ctx.photoUrl && ctx.sigUrl, 'signed photo or signature URL missing')
      const text = JSON.stringify(d)
      must(text.includes('QA Signature Clerk'), 'recipient missing')
      must(text.includes(ctx.photoKey.split('/').pop()) || /photo|file_?url|fileUrl/i.test(text), 'photo reference missing')
      return must(text.includes(ctx.sigKey.split('/').pop()) || /signature/i.test(text), 'signature reference missing')
    })
  const rel = (u) => (u ? new URL(u).pathname + new URL(u).search : '/missing')
  await step('Restaurant without a signature cannot fetch the raw key', 'restaurant', 'GET', `/api/files/object?key=${encodeURIComponent(ctx.photoKey)}`,
    undefined, 403)
  await step('Restaurant fetches the signature image through its signed URL', 'restaurant', 'GET', rel(ctx.sigUrl), undefined, 200,
    (_d, r) => must(r.buf.equals(signature), `got ${r.buf.length} bytes`))
  await step('Tampered signature on the photo URL is refused', 'foreignRestaurant', 'GET', rel(ctx.photoUrl).replace(/sig=[0-9a-f]{4}/, 'sig=0000'),
    undefined, 403)
  await step('Restaurant fetches the delivery photo through its signed URL', 'restaurant', 'GET', rel(ctx.photoUrl),
    undefined, 200, (_d, r) => must(r.buf.length === photo.length && r.buf.equals(photo), `got ${r.buf.length} bytes (${r.type})`))
  await step('Unrelated restaurant cannot fetch the photo', 'foreignRestaurant', 'GET', `/api/files/object?key=${encodeURIComponent(ctx.photoKey)}`,
    undefined, [401, 403, 404])
  await step('Anonymous caller cannot fetch the signature', 'anonymous', 'GET', `/api/files/object?key=${encodeURIComponent(ctx.sigKey)}`,
    undefined, [401, 403, 404])
  await step('Unrelated restaurant cannot read the proof', 'foreignRestaurant', 'GET', `${O}/proof-of-delivery`, undefined, [403, 404])
}

const { Client } = createRequire(path.join(root, 'apps/api/package.json'))('pg')
const db = new Client({ connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e', options: '-c default_transaction_read_only=on' })
await db.connect()
const proof = (await db.query(
  `SELECT recipient_name, file_key IS NOT NULL AS has_photo, signature_file_key IS NOT NULL AS has_signature,
          delivery_gps_lat IS NOT NULL AS has_location FROM proof_of_delivery WHERE order_id = $1`, [ctx.orderId])).rows
const status = (await db.query('SELECT status FROM customer_order WHERE id = $1', [ctx.orderId])).rows[0]?.status
await db.end()
const oracle = { proofRows: proof.length, proof: proof[0] ?? null, orderStatus: status }
const oraclePass = proof.length === 1 && proof[0].has_photo && proof[0].has_signature && proof[0].has_location && status === 'DELIVERED'
steps.push({ title: 'Database oracle: one proof with photo, signature and location; order DELIVERED', actor: 'postgres',
  request: 'SELECT proof_of_delivery, orders', expected: ['1 complete proof'], actual: JSON.stringify(oracle), status: oraclePass ? 'PASS' : 'FAIL' })
console.log(`${oraclePass ? 'PASS' : 'FAIL'} database oracle ${JSON.stringify(oracle)}`)

const failed = steps.filter((s) => s.status === 'FAIL')
fs.writeFileSync(outFile, JSON.stringify({ capturedAt: new Date().toISOString(), api, database: 'web_e2e', storage: 'local disk (tmp/)',
  total: steps.length, passed: steps.length - failed.length, failed: failed.length, steps }, null, 2) + '\n')
console.log(JSON.stringify({ out: path.relative(root, outFile), total: steps.length, passed: steps.length - failed.length, failed: failed.length }))
process.exitCode = failed.length ? 1 : 0
