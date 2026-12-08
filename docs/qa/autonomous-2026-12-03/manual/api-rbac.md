# API RBAC

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 2; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-RBAC-MUT-001 — Probe mutating routes per system role with empty bodies and random ids; create, assign and revoke a custom role; attempt escalation

**module:** RBAC

**submodule:** Mutations and custom roles

**feature:** Mutating routes enforce permissions; custom roles cannot escalate

**application platform:** API

**user role:** 9 supplier and 7 restaurant system roles

**required subscription:** Fixture plans

**preconditions:** [   "Isolated fixture serve-reuse on 3103" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Allowed roles get 2xx/4xx validation, denied roles get 403, no 5xx; escalation refused; staff warehouse scope restored afterwards

**actual result:** Before: 357/364 (500s on empty bodies and the supplier Viewer assignment refusal). After: 390/390 including custom role create/assign/revoke and escalation refusal.

**priority:** P1

**risk level:** HIGH

**test category:** Security

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/backend/role-mutation-2026-12-08.json",   "evidence/backend/role-mutation-2026-12-08-after.json" ]

**related bug id:** QA-API-BUG-015; QA-API-BUG-016

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-RBAC-MUT-001

**source reference:** scripts/qa/role-mutation-check.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. node scripts/qa/role-mutation-check.mjs <name>
   Expected: Allowed roles get 2xx/4xx validation, denied roles get 403, no 5xx; escalation refused; staff warehouse scope restored afterwards

## QA-RBAC-ROLE-SUBSET-001 — Each supplier and restaurant system role's permissions are a subset of the matching Owner

**module:** RBAC

**submodule:** System roles

**feature:** Every system role is assignable by its Owner

**application platform:** API

**user role:** n/a

**required subscription:** n/a

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** All roles are subsets

**actual result:** Before: supplier Viewer contained RESERVATIONS_VIEW and RECIPES_VIEW. After: all system roles are subsets of their Owner.

**priority:** P2

**risk level:** HIGH

**test category:** Security

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/backend/api-2026-12-08-roles-within-owner-before.json",   "evidence/backend/api-2026-12-08-roles-within-owner-after.json" ]

**related bug id:** QA-API-BUG-016

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-RBAC-ROLE-SUBSET-001

**source reference:** apps/api/src/lib/system-roles-within-owner.test.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. node scripts/qa/run-api-isolated.mjs <name> system-roles-within-owner
   Expected: All roles are subsets
