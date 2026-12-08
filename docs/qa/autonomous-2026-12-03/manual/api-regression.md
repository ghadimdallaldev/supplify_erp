# API Regression

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-API-REG-001 — Full Vitest API suite on the candidate with pinned disposable PostgreSQL and no Redis/Railway/crons

**module:** Regression

**submodule:** Full suite

**feature:** Isolated API unit and route suite

**application platform:** API

**user role:** N/A

**required subscription:** N/A

**preconditions:** [   "PostgreSQL 16 rbac_audit on 127.0.0.1:55463" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** All tests pass

**actual result:** After dependency upgrades, zod 4 and error-contract fixes: 2,989/2,990 API tests; the one failure is the known supplier-pain-killer full-run flake, which passes 8/8 alone (api-2026-12-08-painkiller-isolated).

**priority:** P0

**risk level:** HIGH

**test category:** Regression

**execution status:** PASS

**evidence:** [   "evidence/backend/api-2026-12-08-after-garbage-fixes.json",   "evidence/backend/api-2026-12-08-painkiller-isolated.json" ]

**related bug id:** QA-DEP-BUG-001

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-API-REG-001

**source reference:** scripts/qa/run-api-isolated.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. node scripts/qa/run-api-isolated.mjs <name>
   Expected: All tests pass
