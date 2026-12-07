# Cross-platform Recipe costing

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-RECIPE-002 — Dispatch and receive a EUR order with a linked recipe ingredient

**module:** Recipe costing

**submodule:** Executed critical scenarios

**feature:** Receipt-origin ingredient costing mislabels non-USD currency

**application platform:** Cross-platform

**user role:** Restaurant and supplier owners

**required subscription:** Recipe costing enabled

**preconditions:** [ "Isolated, synthetic fixture" ]

**test data:** { "currency": "EUR", "amount": 2.5 }

**expected result:** The cost is 2.50 EUR

**actual result:** The baseline hook passed USD for a EUR receipt. The focused retest passed, and the EUR warehouse journey persisted a 2.50 EUR invoice and ingredient cost.

**priority:** P1

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [ "evidence/backend/receive-currency-before.json", "evidence/backend/receive-currency-after.json", "evidence/web/real-warehouse-eur-database.json" ]

**related bug id:** QA-API-BUG-004

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-RECIPE-002

**source reference:** tests/qa/real-business.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Dispatch and receive a EUR order with a linked recipe ingredient
   Expected: The exact 1 kg receipt has one EUR invoice and stock movement

2. Read the ingredient cost cache
   Expected: The cost is 2.50 EUR
