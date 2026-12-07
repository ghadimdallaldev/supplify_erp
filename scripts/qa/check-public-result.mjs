import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import { createRequire } from 'node:module'

const subdir = process.env.QA_EVIDENCE_SUBDIR ? `${process.env.QA_EVIDENCE_SUBDIR.replace(/\/+$/, '')}/` : ''
const evidence = new URL(`../../docs/qa/autonomous-2026-12-03/evidence/web/${subdir}`, import.meta.url)
const reservation = JSON.parse(await fs.readFile(new URL('real-reservation-results.json', evidence), 'utf8'))
const consumer = JSON.parse(await fs.readFile(new URL('real-consumer-results.json', evidence), 'utf8'))
const { Client } = createRequire(new URL('../../apps/api/package.json', import.meta.url))('pg')
const db = new Client({
  connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e',
  options: '-c default_transaction_read_only=on',
})
await db.connect()
try {
  const { rows: [result] } = await db.query(`
    SELECT
      (SELECT jsonb_build_object('status', r.status, 'partySize', r.party_size, 'tableCount', cardinality(r.tables))
       FROM reservation r JOIN restaurant t ON t.id = r.restaurant_id
       WHERE r.id = $1 AND t.slug = 'qa-autonomous-20261203-restaurant') AS reservation,
      (SELECT jsonb_build_object('fulfillmentType', o.fulfillment_type, 'total', o.total_amount,
                                  'lines', (SELECT count(*) FROM consumer_order_line WHERE order_id = o.id),
                                  'attempts', (SELECT count(*) FROM consumer_checkout_attempt WHERE consumer_order_id = o.id))
       FROM consumer_order o JOIN restaurant t ON t.id = o.restaurant_id
       WHERE o.id = $2 AND t.slug = 'qa-autonomous-20261203-restaurant') AS "consumerOrder"
  `, [reservation.id, consumer.id])
  assert.deepEqual(result.reservation, { status: 'CANCELLED', partySize: 2, tableCount: 1 })
  assert.deepEqual(result.consumerOrder, { fulfillmentType: 'TAKEAWAY', total: 4.75, lines: 1, attempts: 1 })
  await fs.writeFile(new URL('real-public-database.json', evidence), JSON.stringify({
    reservationId: reservation.id, consumerOrderId: consumer.id, ...result,
  }, null, 2) + '\n')
  console.log('Isolated PostgreSQL verified the cancelled booking and the single idempotent takeaway order.')
} finally {
  await db.end()
}
