# Android (Expo Go, emulator) Order lifecycle

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-AND-003 — Maestro places an order on Android, supplier ERP dispatches and delivers it, Maestro receives the exact order

**module:** Order lifecycle

**submodule:** Native purchase to receipt

**feature:** Maestro purchase and receiving with supplier ERP handoff

**application platform:** Android (Expo Go, emulator)

**user role:** Restaurant owner, Supplier owner

**required subscription:** Scale

**preconditions:** [   "Metro on 127.0.0.1:8097, ADB reverse 8097 and 3103, signed session from prepare-isolated-runtime.py" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** 1 accepted receipt, 1 movement, 1 issued invoice, delivered assignment

**actual result:** Retest on the 2026-12-08 trees: Maestro purchase (order 2D6BBE0A, USD 2.50), web supplier dispatch with no browser errors, Maestro receiving; PostgreSQL INVOICED, receiving ACCEPTED, invoice ISSUED 2.50, inventory 11 -> 12.

**priority:** P0

**risk level:** HIGH

**test category:** End-to-end

**execution status:** PASS

**evidence:** [   "evidence/native/maestro-purchase-2026-12-08/",   "evidence/native/maestro-receiving-2026-12-08/",   "evidence/native/maestro-business-postgres.json" ]

**related bug id:** 

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-AND-003

**source reference:** tests/qa/maestro/restaurant-purchase.yaml, restaurant-receiving.yaml

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** Android d5a50bc + working tree; ERP 9b11da44 + working tree

1. Run restaurant-purchase.yaml
   Expected: Order submitted with eight-character reference

2. QA-E2E-003 supplier dispatch and delivery of that order
   Expected: No page errors, delivered

3. Run restaurant-receiving.yaml with QA_ORDER_REF
   Expected: Receipt accepted

4. Reconcile PostgreSQL
   Expected: 1 accepted receipt, 1 movement, 1 issued invoice, delivered assignment
