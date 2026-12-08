# API Platform

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 2; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-API-SWEEP-001 — Call all enumerated routes with empty bodies and placeholder ids as supplier owner, restaurant owner and anonymous

**module:** Platform

**submodule:** Error contract

**feature:** Every route answers client errors without 5xx or a crash

**application platform:** API

**user role:** Supplier Owner; Restaurant Owner; anonymous

**required subscription:** Fixture plans

**preconditions:** [   "Isolated fixture serve-reuse on 3103" ]

**test data:** {   "routes": 783,   "skipped": "85 destructive or session-ending routes" }

**expected result:** No 5xx except /health (503 by fixture design: storage endpoint unreachable); the API process stays up

**actual result:** Before: the first sweep crashed the API process (QA-API-BUG-013); pass 1 then found 20 routes answering 500. After fixes: 783 routes, 2,094 calls, only GET /health 503 (fixture storage endpoint is intentionally unreachable).

**priority:** P1

**risk level:** HIGH

**test category:** Negative / robustness

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/backend/api-error-sweep-2026-12-08-before.json",   "evidence/backend/api-error-sweep-2026-12-08-pass1.json",   "evidence/backend/api-error-sweep-2026-12-08-empty-final.json" ]

**related bug id:** QA-API-BUG-013; QA-API-BUG-014; QA-API-BUG-015

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-API-SWEEP-001

**source reference:** scripts/qa/api-error-sweep.mjs; scripts/qa/list-api-routes.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. node scripts/qa/api-error-sweep.mjs <name> empty against the isolated fixture
   Expected: No 5xx except /health (503 by fixture design: storage endpoint unreachable); the API process stays up

## QA-API-SWEEP-002 — Same sweep with wrong-typed bodies and non-UUID path ids

**module:** Platform

**submodule:** Error contract

**feature:** Garbage input is rejected as a client error

**application platform:** API

**user role:** Supplier Owner; Restaurant Owner; anonymous

**required subscription:** Fixture plans

**preconditions:** [   "Isolated fixture serve-reuse on 3103" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No 5xx except /health

**actual result:** Before: 6 routes answered 500 to garbage input. After: only GET /health 503 (by design).

**priority:** P1

**risk level:** HIGH

**test category:** Negative / robustness

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/backend/api-error-sweep-2026-12-08-garbage1.json",   "evidence/backend/api-error-sweep-2026-12-08-garbage2.json" ]

**related bug id:** QA-API-BUG-015

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-API-SWEEP-002

**source reference:** scripts/qa/api-error-sweep.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. node scripts/qa/api-error-sweep.mjs <name> garbage
   Expected: No 5xx except /health
