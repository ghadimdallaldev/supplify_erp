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

**preconditions:** [   "Loopback browser API and JWKS started, PostgreSQL fixture active",   "Outbound notifications and payment collection off" ]

**test data:** {   "unit_price_USD": "2.50",   "quantity_kg": 1 }

**expected result:** One accepted report, one USD 2.50 invoice and one 1 kg inventory movement

**actual result:** Real business retest on the upgraded dependencies: restaurant order, supplier dispatch and delivery, restaurant receiving passed (4/4 with QA-E2E-002, QA-WH-001, QA-RECIPE-002).

**priority:** P0

**risk level:** HIGH

**test category:** End-to-end

**execution status:** PASS

**evidence:** [   "evidence/browser/real-business-warehouse-2026-12-08.json" ]

**related bug id:** 

**automation eligibility:** Yes, with isolated fixture

**regression status:** PASS

**requirement id:** REQ-QA-E2E-001

**source reference:** tests/qa/real-business.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. Open catalog, add 1 kg of tomatoes and place the order from the checkout dialog
   Expected: Order created for USD 2.50

2. Acknowledge and start processing; create and assign a driver; mark shipped and delivered
   Expected: Driver creation and assignment return 201 and order becomes deliverable and receivable

3. Receive the exact order and reconcile persisted records
   Expected: One accepted report, one USD 2.50 invoice and one 1 kg inventory movement
