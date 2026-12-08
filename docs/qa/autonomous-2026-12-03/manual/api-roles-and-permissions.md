# API Roles and permissions

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-SEC-002 — Every non-owner supplier and restaurant system role against single-permission GET endpoints, with the Owner as baseline and the role definitions as oracle

**module:** Roles and permissions

**submodule:** Runtime role x endpoint matrix

**feature:** System role permissions, warehouse scope and tenant-type isolation

**application platform:** API

**user role:** All 16 system roles

**required subscription:** Scale

**preconditions:** [   "serve-reuse fixture with role members" ]

**test data:** {   "script": "scripts/qa/role-matrix-check.mjs" }

**expected result:** 403/404

**actual result:** Role matrix retest on zod 4: 419/419.

**priority:** P0

**risk level:** HIGH

**test category:** Security

**execution status:** PASS

**evidence:** [   "evidence/backend/role-matrix-2026-12-08-zod4.json" ]

**related bug id:** 

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-SEC-002

**source reference:** apps/api/src/lib/tenant-roles.js, apps/api/src/lib/warehouse-access.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. Member with the guard permission calls the endpoint
   Expected: 2xx

2. Member without it calls the endpoint
   Expected: 403

3. Warehouse-scoped staff with no locations call tenant-wide endpoints
   Expected: 403 WAREHOUSE_ACCESS_REQUIRED (fail closed); GET /api/warehouses allowed

4. Scoped staff try to grant themselves all-warehouse access
   Expected: 403

5. Owner grants all-warehouse access; rescore; restore
   Expected: Permission oracle holds; restore 200

6. Each role calls the other tenant type's endpoints
   Expected: 403/404
