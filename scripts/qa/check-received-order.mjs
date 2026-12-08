import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import { createRequire } from 'node:module'

const evidence = new URL('../../docs/qa/autonomous-2026-12-03/evidence/', import.meta.url)
const android = process.argv.includes('--android')
const subdir = process.env.QA_EVIDENCE_SUBDIR ? `${process.env.QA_EVIDENCE_SUBDIR.replace(/\/+$/, '')}/` : ''
const orderEvidence = process.env.QA_ORDER_EVIDENCE ||
  (android ? 'native/android-created-order.json' : `web/${subdir}real-receiving-result.json`)
const dispatchEvidence = process.env.QA_DISPATCH_EVIDENCE ||
  (android ? 'web/android-handoff-driver-assignment.json' : `web/${subdir}real-driver-assignment.json`)
const output = process.env.QA_RECONCILIATION_OUT ||
  (android ? 'native/android-order-database.json' : `web/${subdir}real-order-database.json`)
const recordedOrder = JSON.parse(await fs.readFile(new URL(orderEvidence, evidence), 'utf8'))
const dispatch = JSON.parse(await fs.readFile(new URL(dispatchEvidence, evidence), 'utf8'))
const fixture = JSON.parse(await fs.readFile(new URL('../../tmp/qa-autonomous-backend/web-fixtures.local.json', import.meta.url), 'utf8'))
const requireApi = createRequire(new URL('../../apps/api/package.json', import.meta.url))
const { Client } = requireApi('pg')

assert.equal(recordedOrder.id, dispatch.orderId)
assert.equal(fixture.database, 'web_e2e')
const client = new Client({
  connectionString: 'postgresql://postgres@127.0.0.1:55463/web_e2e',
  options: '-c default_transaction_read_only=on',
})
await client.connect()

try {
  const { rows: [database] } = await client.query('SELECT current_database() AS name, inet_server_port() AS port')
  assert.deepEqual(database, { name: 'web_e2e', port: 55463 })
  const { rows: [actual] } = await client.query(`
    SELECT jsonb_build_object(
      'orderStatus', o.status, 'orderCurrency', o.currency, 'orderTotal', o.total_amount,
      'stockMode', CASE WHEN EXISTS (
        SELECT 1 FROM order_warehouse_assignment owa
        WHERE owa.order_id = o.id AND owa.status <> 'superseded'
      ) THEN 'warehouse' ELSE 'legacy' END,
      'reservationCommitted', (
        o.legacy_stock_committed_at IS NOT NULL
        OR EXISTS (
          SELECT 1 FROM order_warehouse_assignment owa
          WHERE owa.order_id = o.id AND owa.status <> 'superseded' AND owa.dispatched_at IS NOT NULL
        )
      ),
      'lines', (SELECT jsonb_agg(jsonb_build_object('quantity', quantity, 'unitPrice', unit_price, 'lineTotal', line_total))
                FROM order_item WHERE order_id = o.id AND product_id = $2),
      'assignments', (SELECT jsonb_agg(jsonb_build_object('driver', driver_id, 'status', status))
                      FROM driver_assignments WHERE order_id = o.id),
      'warehouseAssignments', (SELECT jsonb_agg(jsonb_build_object('warehouseId', warehouse_id, 'status', status, 'dispatched', dispatched_at IS NOT NULL))
                               FROM order_warehouse_assignment WHERE order_id = o.id AND status <> 'superseded'),
      'reports', (SELECT jsonb_agg(jsonb_build_object('id', id, 'status', status, 'received', total_items_received,
                                                    'actualCost', total_actual_cost))
                  FROM receiving_report WHERE order_id = o.id),
      'invoices', (SELECT jsonb_agg(jsonb_build_object('id', id, 'status', status, 'currency', currency,
                                                     'tax', tax_amount, 'total', total_amount, 'balance', balance_due))
                   FROM invoice WHERE order_id = o.id),
      'movements', (SELECT jsonb_agg(jsonb_build_object('qty', quantity, 'before', balance_before, 'after', balance_after))
                    FROM inventory_movement_log
                    WHERE restaurant_id = o.restaurant_id AND product_id = $2
                      AND reference_id IN (SELECT id FROM receiving_report WHERE order_id = o.id)
                      AND reference_type = 'RECEIVING_REPORT'),
      'supplierStock', (SELECT jsonb_build_object('available', available_qty, 'reserved', reserved_qty)
                        FROM inventory WHERE product_id = $2),
      'warehouseStock', (SELECT jsonb_agg(jsonb_build_object('warehouseId', warehouse_id, 'available', quantity_available, 'reserved', quantity_reserved, 'onHand', quantity_on_hand))
                         FROM warehouse_inventory WHERE product_id = $2),
      'restaurantStock', (SELECT quantity FROM restaurant_inventory WHERE restaurant_id = o.restaurant_id AND product_id = $2)
    ) AS facts
    FROM customer_order o
    WHERE o.id = $1 AND o.restaurant_id = $3
  `, [recordedOrder.id, fixture.productId, fixture.restaurant.tenantId])

  const { facts } = actual
  await fs.writeFile(new URL(output, evidence), JSON.stringify({ orderId: recordedOrder.id, ...facts }, null, 2) + '\n')
  assert.equal(facts.orderStatus, 'INVOICED')
  assert.equal(facts.orderCurrency, 'USD')
  assert.equal(facts.orderTotal, 2.5)
  assert.equal(facts.reservationCommitted, true)
  assert.deepEqual(facts.lines, [{ quantity: 1, unitPrice: 2.5, lineTotal: 2.5 }])
  assert.deepEqual(facts.assignments, [{ driver: dispatch.driverId, status: 'delivered' }])
  assert.equal(facts.reports?.length, 1)
  const [{ id: reportId, ...report }] = facts.reports
  assert.ok(reportId)
  assert.deepEqual(report, { status: 'ACCEPTED', received: 1, actualCost: 2.5 })
  assert.equal(facts.invoices?.length, 1)
  const [{ id: invoiceId, ...invoice }] = facts.invoices
  assert.ok(invoiceId)
  assert.deepEqual(invoice, { status: 'ISSUED', currency: 'USD', tax: 0, total: 2.5, balance: 2.5 })
  if (recordedOrder.response) {
    assert.equal(reportId, recordedOrder.response.data.report.id)
    assert.equal(invoiceId, recordedOrder.response.data.invoice.id)
  }
  assert.equal(facts.movements.length, 1)
  const [movement] = facts.movements
  assert.equal(movement.qty, 1)
  assert.equal(movement.after - movement.before, 1)
  assert.ok(facts.restaurantStock >= movement.after)
  assert.ok(facts.supplierStock.available >= 0 && facts.supplierStock.reserved >= 0)
  console.log('Isolated PostgreSQL reconciled the order, driver assignment, receipt, invoice and stock movement.')
} finally {
  await client.end()
}
