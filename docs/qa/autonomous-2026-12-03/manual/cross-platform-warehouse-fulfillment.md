# Cross-platform Warehouse fulfillment

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-WH-001 — Place a warehouse-backed purchase, reject reserved stock overwrite, and dispatch it

**module:** Warehouse fulfillment

**submodule:** Executed critical scenarios

**feature:** Physical, available and reserved quantities

**application platform:** Cross-platform

**user role:** Restaurant owner and supplier owner

**required subscription:** Supplier warehouse-enabled Scale

**preconditions:** [ "Isolated paid supplier warehouse and dedicated product" ]

**test data:** { "initial": 10, "purchase": 1 }

**expected result:** Dispatch clears reservation and leaves 9 available and 9 physical

**actual result:** Both USD and EUR warehouse browser journeys passed. Available/reserved/physical stock moved 10/0/10 to 9/1/10 to 9/0/9. Reserved stock overwrite returned 400.

**priority:** P0

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS

**evidence:** [ "evidence/web/warehouse-currency-retest.json", "evidence/web/real-warehouse-database.json", "evidence/web/real-warehouse-eur-database.json" ]

**related bug id:**

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS

**requirement id:** REQ-QA-WH-001

**source reference:** tests/qa/real-business.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Set 10 units in the fixture warehouse
   Expected: 10 available, 0 reserved, 10 physical

2. Place a 1 kg purchase and attempt to modify the reservation through inventory adjustment
   Expected: 9 available, 1 reserved, 10 physical. Overwrite rejected with no state change

3. Assign driver, ship and mark the exact order delivered
   Expected: Dispatch clears reservation and leaves 9 available and 9 physical
