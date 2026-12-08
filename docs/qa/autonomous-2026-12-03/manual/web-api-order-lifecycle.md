# Web + API Order lifecycle

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-ORDER-CANCEL-001 — Supplier declines a PROCESSING order with a reason; the warehouse reservation is released

**module:** Order lifecycle

**submodule:** Cancellation

**feature:** Supplier cancels a PROCESSING warehouse order

**application platform:** Web + API

**user role:** Supplier owner

**required subscription:** Supplier Scale

**preconditions:** [   "Order placed against warehouse stock and moved to PROCESSING" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** 200; warehouse_inventory.quantity_reserved for the product returns to 0

**actual result:** Supplier cancel without reason returned DECLINE_REASON_REQUIRED. With a reason, two stale PROCESSING orders (USD and EUR products) returned 200 and PostgreSQL reserved quantity for each product returned to 0.

**priority:** P1

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS

**evidence:** [   "evidence/web/retest-2026-12-07-head/business-stale-reservation.log",   "evidence/web/retest-2026-12-07-head/real-warehouse-stale-cancellation.json",   "evidence/web/retest-2026-12-07-head/real-warehouse-eur-stale-cancellation.json" ]

**related bug id:** 

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-ORDER-CANCEL-001

**source reference:** apps/api/src/routes/orders/update.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + QA working tree

1. PATCH /api/orders/:id {status: CANCELLED} without a reason
   Expected: 400 DECLINE_REASON_REQUIRED

2. Repeat with decline_reason
   Expected: 200; warehouse_inventory.quantity_reserved for the product returns to 0
