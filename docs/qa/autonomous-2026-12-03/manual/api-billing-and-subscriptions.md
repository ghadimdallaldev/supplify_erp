# API Billing and subscriptions

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-BILLING-LIMIT-001 — Tenant at a plan cap receives only plans that raise that cap

**module:** Billing and subscriptions

**submodule:** Plan limits

**feature:** Upgrade recommendation on LIMIT_EXCEEDED

**application platform:** API

**user role:** Supplier owner

**required subscription:** Supplier Scale / Free Trial

**preconditions:** [   "Driver usage at the plan limit" ]

**test data:** {   "plans": "seeded supplier plans" }

**expected result:** recommendedPlans lists Supplier Scale only

**actual result:** Before: Scale tenant at 20/20 drivers received recommendedPlans ['Supplier Growth','Supplier Scale']. After: live fixture returned 403 LIMIT_EXCEEDED with recommendedPlans []; unit cases cover Free Trial -> Scale only, unlimited plans, and unchanged no-context behavior. 191 related API tests pass. Free Trial live case not exercised in the browser.

**priority:** P2

**risk level:** HIGH

**test category:** Boundary

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/web/retest-2026-12-07-head/business-after-abort-fix-driver-limit.log",   "evidence/backend/recommended-plans-before.json",   "evidence/backend/recommended-plans-after.json",   "evidence/backend/recommended-plans-live-after.json" ]

**related bug id:** QA-API-BUG-011

**automation eligibility:** Yes

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-BILLING-LIMIT-001

**source reference:** apps/api/src/lib/subscription/plans.js#getRecommendedPlanNames

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + QA working tree

1. Supplier Scale at 20/20 drivers creates a driver
   Expected: 403 LIMIT_EXCEEDED, recommendedPlans excludes Scale and Growth

2. Free Trial at 5/5 drivers creates a driver
   Expected: recommendedPlans lists Supplier Scale only
