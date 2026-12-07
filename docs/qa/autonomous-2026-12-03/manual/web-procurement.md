# Web Procurement

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-E2E-001 — Place, acknowledge, dispatch, deliver and receive one exact synthetic order

**module:** Procurement

**submodule:** Executed critical scenarios

**feature:** Purchase to receiving and invoice

**application platform:** Web

**user role:** Restaurant owner and supplier owner

**required subscription:** Scale for both accounts

**preconditions:** [ "Loopback browser API and JWKS started, PostgreSQL fixture active", "Outbound notifications and payment collection off" ]

**test data:** { "unit_price_USD": "2.50", "quantity_kg": 1 }

**expected result:** One accepted report, one USD 2.50 invoice and one 1 kg inventory movement

**actual result:** Browser purchase, supplier progress and delivery, receiving and invoicing passed; PostgreSQL confirmed the resulting movement and USD 2.50 invoice.

**priority:** P0

**risk level:** HIGH

**test category:** End-to-end

**execution status:** PASS AFTER FIX

**evidence:** [ "evidence/web/business-resumed-results.json", "evidence/web/real-order-database.json", "evidence/web/real-driver-assignment.json" ]

**related bug id:** QA-API-BUG-002

**automation eligibility:** Yes, with isolated fixture

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-E2E-001

**source reference:** tests/qa/real-business.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open catalog, add 1 kg of tomatoes and place the order from the checkout dialog
   Expected: Order created for USD 2.50

2. Acknowledge and start processing; create and assign a driver; mark shipped and delivered
   Expected: Driver creation and assignment return 201 and order becomes deliverable and receivable

3. Receive the exact order and reconcile persisted records
   Expected: One accepted report, one USD 2.50 invoice and one 1 kg inventory movement
