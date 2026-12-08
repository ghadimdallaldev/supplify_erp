# Android Supplier

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-NAT-SUP-DLV-001 — Acknowledge, start preparing, shipping blocked without a driver, assign from Dispatch, ship, mark delivered

**module:** Supplier

**submodule:** Order lifecycle

**feature:** Supplier advances an order to delivered on mobile

**application platform:** Android

**user role:** Supplier Owner

**required subscription:** Fixture plans

**preconditions:** [   "Placed order" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Order DELIVERED; driver assignment delivered

**actual result:** Before: no action after Mark as shipped. After: order 0A0446F3 taken from PLACED to DELIVERED on Android; shipping without a driver correctly blocked; assignment from Dispatch worked.

**priority:** P1

**risk level:** HIGH

**test category:** Functional

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/native/android-supplier-2026-12-08/" ]

**related bug id:** QA-AND-BUG-003

**automation eligibility:** Partial

**regression status:** PASS

**requirement id:** REQ-QA-NAT-SUP-DLV-001

**source reference:** supplify-mobile src/features/supplier/orderActions.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** Android d5a50bc + working tree

1. Review & confirm, Acknowledge order, Start preparing, Mark as shipped (expect driver message), Dispatch > Assign, Mark as shipped, Mark as delivered
   Expected: Order DELIVERED; driver assignment delivered
