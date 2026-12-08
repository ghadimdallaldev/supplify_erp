# Web Consumer storefront

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-CONSUMER-001 — Buy one synthetic menu item and replay the checkout request

**module:** Consumer storefront

**submodule:** Executed critical scenarios

**feature:** Idempotent takeaway checkout

**application platform:** Web

**user role:** Guest

**required subscription:** Restaurant with enabled Consumer Storefront

**preconditions:** [   "Named QA restaurant, takeaway counter and menu seeded, cash collection disabled" ]

**test data:** {   "item": "QA Tomato Salad",   "amount": 4.75 }

**expected result:** Existing order ID returned; single line and idempotency record persisted

**actual result:** Takeaway receipt appeared. The replay returned the same order ID, and PostgreSQL confirmed one order line and one checkout record (reverified 2026-12-07).

**priority:** P1

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS

**evidence:** [   "evidence/web/public-business-final.log",   "evidence/web/real-consumer-results.json",   "evidence/web/real-public-database.json",   "evidence/web/retest-2026-12-07/real-consumer-results.json",   "evidence/web/retest-2026-12-07/real-public-database.json" ]

**related bug id:** 

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS

**requirement id:** REQ-QA-CONSUMER-001

**source reference:** tests/qa/real-public.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open menu and add QA Tomato Salad
   Expected: Item appears in cart at 4.75

2. Place takeaway order without a consumer account
   Expected: Receipt opens with one line and total 4.75

3. Replay identical checkout
   Expected: Existing order ID returned; single line and idempotency record persisted
