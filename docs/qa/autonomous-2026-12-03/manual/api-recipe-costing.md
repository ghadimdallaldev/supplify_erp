# API Recipe costing

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-RECIPE-001 — Overlap receiving and invoice writes on the same ingredient scope

**module:** Recipe costing

**submodule:** Executed critical scenarios

**feature:** Concurrent ingredient cost writes

**application platform:** API

**user role:** Recipe receiving and invoicing hooks

**required subscription:** Recipe costing enabled

**preconditions:** [   "Isolated PostgreSQL 16 operations fixtures" ]

**test data:** {   "receipt_price": 2.5,   "invoice_price": 3.75 }

**expected result:** Newer invoice amount, currency and source remain

**actual result:** One write failed before the fix. After the atomic upsert, both writes succeeded and the older replay did not overwrite the newer invoice. All 21 restaurant PG tests passed.

**priority:** P1

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/backend/ingredient-cost-before.json",   "evidence/backend/ingredient-cost-after.json",   "evidence/web/business-resumed-results.json" ]

**related bug id:** QA-API-BUG-003

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-RECIPE-001

**source reference:** tests/integrity/restaurant.pg.test.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Overlap two scoped PostgreSQL writes with different effective times
   Expected: Both operations succeed without unique violations

2. Replay older receipt cost
   Expected: Newer invoice amount, currency and source remain
