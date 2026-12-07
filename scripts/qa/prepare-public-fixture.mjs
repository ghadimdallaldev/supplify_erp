import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import { createRequire } from 'node:module'

const seed = JSON.parse(await fs.readFile(new URL('../../tmp/qa-autonomous-backend/web-fixtures.local.json', import.meta.url), 'utf8'))
assert.equal(seed.database, 'web_e2e')
const { Client } = createRequire(new URL('../../apps/api/package.json', import.meta.url))('pg')
const db = new Client({ connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e' })

await db.connect()
try {
  const { rows: [identity] } = await db.query('SELECT current_database() AS db, inet_server_port() AS port')
  assert.deepEqual(identity, { db: 'web_e2e', port: 55463 })
  await db.query('BEGIN')
  const { rows: [restaurant] } = await db.query(
    "SELECT id FROM restaurant WHERE id = $1 AND slug = 'qa-autonomous-20261203-restaurant' FOR UPDATE",
    [seed.restaurant.tenantId]
  )
  if (!restaurant) throw new Error('Public fixture requires the seeded QA restaurant.')
  const { id } = restaurant
  await db.query(
    `INSERT INTO reservation_table (restaurant_id, name, capacity)
     SELECT $1, 'QA Table for Two', 2
     WHERE NOT EXISTS (SELECT 1 FROM reservation_table WHERE restaurant_id = $1 AND name = 'QA Table for Two')`,
    [id]
  )
  await db.query(
    `INSERT INTO branch (restaurant_id, tenant_id, name, code)
     SELECT $1, $1, 'QA Takeaway Counter', 'QA-TAKEAWAY'
     WHERE NOT EXISTS (SELECT 1 FROM branch WHERE tenant_id = $1 AND code = 'QA-TAKEAWAY')`,
    [id]
  )
  await db.query(
    `INSERT INTO branch_fulfillment_config (branch_id, takeaway_enabled, dine_in_enabled, live_order_start, live_order_end)
     SELECT id, TRUE, FALSE, '00:00', '23:59' FROM branch WHERE tenant_id = $1 AND code = 'QA-TAKEAWAY'
     ON CONFLICT (branch_id) DO NOTHING`,
    [id]
  )
  await db.query(
    `INSERT INTO menu_category (restaurant_id, name)
     SELECT $1, 'QA Menu' WHERE NOT EXISTS (SELECT 1 FROM menu_category WHERE restaurant_id = $1 AND name = 'QA Menu')`,
    [id]
  )
  await db.query(
    `INSERT INTO menu_item (restaurant_id, category_id, name, base_price)
     SELECT $1, id, 'QA Tomato Salad', 4.75 FROM menu_category
     WHERE restaurant_id = $1 AND name = 'QA Menu'
       AND NOT EXISTS (SELECT 1 FROM menu_item WHERE restaurant_id = $1 AND name = 'QA Tomato Salad')`,
    [id]
  )
  await db.query('COMMIT')
  console.log('Seeded the reservation table, takeaway counter and menu in the isolated QA restaurant.')
} catch (error) {
  await db.query('ROLLBACK')
  throw error
} finally {
  await db.end()
}
