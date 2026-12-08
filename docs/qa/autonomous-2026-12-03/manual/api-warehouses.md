# API Warehouses

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-WH-INV-001 — Auto-create MAIN warehouse for a paid supplier with legacy inventory and transfer inactive warehouse stock without PG 42725

**module:** Warehouses

**submodule:** Executed critical scenarios

**feature:** Default warehouse initialization preserves legacy stock and transfers inactive stock

**application platform:** API

**user role:** Supplier owner / Catalog reader

**required subscription:** Paid supplier plan with warehouses

**preconditions:** [   "Isolated disposable PostgreSQL 16 (rbac_audit)" ]

**test data:** {   "legacy_available": 25,   "legacy_reserved": 2,   "inactive_available": 7,   "inactive_reserved": 2 }

**expected result:** Inactive stock transfers cleanly (7 available, 2 reserved, 9 on-hand) without PostgreSQL 42725 operator errors

**actual result:** Before the fix, calling ensureDefaultWarehouseForPaidSupplier dropped legacy catalog stock from 25 to 0 with empty warehouse_inventory. After seeding inside createDefaultWarehouseForSupplier and casting $3::numeric + $4::numeric in seedMissingWarehouseInventoryForSupplier, stock remained 25 (25 available, 2 reserved, 27 on-hand) and inactive warehouse stock (7 available, 2 reserved, 9 on-hand) transferred cleanly without PG 42725.

**priority:** P0

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/backend/default-warehouse-stock-before.json",   "evidence/backend/default-warehouse-stock-after.json",   "evidence/web/retest-2026-12-07/business-results.json" ]

**related bug id:** QA-API-BUG-010

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-WH-INV-001

**source reference:** apps/api/src/lib/warehouse-helpers.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Seed legacy inventory (25 available, 2 reserved) for a supplier product with no warehouses and call ensureDefaultWarehouseForPaidSupplier
   Expected: MAIN warehouse is created and warehouse_inventory is seeded with 25 available, 2 reserved, 27 on-hand

2. Call overlayProductRowsWithAuthoritativeStock for that supplier product
   Expected: Authoritative stock reports 25 available instead of failing closed to 0

3. Deactivate a secondary warehouse holding 7 available and 2 reserved and invoke seedMissingWarehouseInventoryForSupplier
   Expected: Inactive stock transfers cleanly (7 available, 2 reserved, 9 on-hand) without PostgreSQL 42725 operator errors
