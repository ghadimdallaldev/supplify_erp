# API (driver clients' endpoints) Driver app and logistics

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 2; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-DRIVER-001 — Supplier links two driver users; assigned driver completes delivery with GPS and POD while the other driver, the restaurant's peers and anonymous actors are denied

**module:** Driver app and logistics

**submodule:** Driver actor journey

**feature:** Linked driver user: restrictions, assignment, GPS session, proof of delivery

**application platform:** API (driver clients' endpoints)

**user role:** Supplier owner, Driver (x2), Restaurant owner, unrelated restaurant

**required subscription:** Supplier Scale

**preconditions:** [   "serve-reuse fixture with driver identities and GPS sessions enabled" ]

**test data:** {   "script": "scripts/qa/driver-journey.mjs" }

**expected result:** Own 200; unrelated 404

**actual result:** Driver journey rerun on the 2026-12-08 tree: 62/62 steps (scenarios 1 and 2).

**priority:** P0

**risk level:** HIGH

**test category:** End-to-end

**execution status:** PASS

**evidence:** [   "evidence/backend/driver-journey-2026-12-08.json" ]

**related bug id:** 

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-DRIVER-001

**source reference:** apps/api/src/routes/orders-driver.routes.js, driver-tracking.routes.js, drivers.routes.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. Supplier links driver records to driver users; driver tries to self-link
   Expected: Supplier 200; driver 403; second link of same user 400

2. Driver reads drivers, invoices, billing, team, admin, catalog, order list
   Expected: 403/404

3. Before assignment driver reads or updates the order
   Expected: 403

4. Supplier assigns driver A; driver B reads detail/updates status
   Expected: A 200 via driver-detail; B 403

5. Driver sets picked_up
   Expected: 403 (dispatcher-only); supplier 200

6. Driver starts tracking session, uploads GPS batch, heartbeat; B writes to A's session
   Expected: A 200; B 403/404; 3 pings stored

7. Driver completes with empty POD / foreign key / valid recipient; repeats completion
   Expected: 400 / 400 / 200; one POD row

8. Restaurant and unrelated restaurant read POD and tracking
   Expected: Own 200; unrelated 404

## QA-DRIVER-002 — Reassign A->B mid-delivery, B records a failed delivery, supplier retries with A, A completes

**module:** Driver app and logistics

**submodule:** Reassignment, failure and retry

**feature:** Reassign, failed delivery, retry with another driver

**application platform:** API (driver clients' endpoints)

**user role:** Supplier owner, Driver (x2)

**required subscription:** Supplier Scale

**preconditions:** [   "QA-DRIVER-001 setup" ]

**test data:** {   "script": "scripts/qa/driver-journey.mjs" }

**expected result:** Denied; 200 with one POD

**actual result:** 20 additional steps passed. Oracle for order 2: assignment chain reassigned (A) -> failed then superseded (B, reason recorded) -> delivered retry (A, retry_of_assignment_id set); duplicate retry rejected; one POD by driver A; stale drivers denied after reassignment and failure.

**priority:** P0

**risk level:** HIGH

**test category:** Negative

**execution status:** PASS

**evidence:** [   "evidence/backend/driver-journey-2026-12-07.json" ]

**related bug id:** 

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-DRIVER-002

**source reference:** apps/api/src/routes/orders-driver.routes.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + QA working tree

1. Reassign without reason; with reason
   Expected: 400; 200 and A loses access

2. B fails without reason; with reason; B schedules retry
   Expected: 400; 200; 403

3. Supplier retries with A; retries same failed leg again
   Expected: 201; 400/409

4. B acts on the failed leg; A completes the retry
   Expected: Denied; 200 with one POD
