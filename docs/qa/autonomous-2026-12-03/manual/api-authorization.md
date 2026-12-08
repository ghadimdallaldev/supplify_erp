# API Authorization

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-SEC-001 — Compare anonymous, restaurant owner and supplier owner resource access

**module:** Authorization

**submodule:** Executed critical scenarios

**feature:** Signed-fixture resource access

**application platform:** API

**user role:** Anonymous and owner roles

**required subscription:** Scale fixture

**preconditions:** [   "Revised fixture active; QA-E2E-001 generated order, driver and invoice" ]

**test data:** {   "identity": "Loopback JWKS" }

**expected result:** Both owners denied the platform audit; only supplier can see its assigned driver

**actual result:** HEAD retest: 12/12 signed authorization assertions (own/foreign order and invoice, admin and driver denial, branch switch allow/deny).

**priority:** P0

**risk level:** HIGH

**test category:** Security

**execution status:** PASS

**evidence:** [   "evidence/backend/signed-access-checks-2026-12-07-head.json" ]

**related bug id:** 

**automation eligibility:** Yes, with isolated fixture

**regression status:** PASS

**requirement id:** REQ-QA-SEC-001

**source reference:** scripts/qa/check-local-access.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + QA working tree

1. Read the synthetic invoice with no session and each owner
   Expected: Anonymous denied; both transaction parties can read it

2. Request platform audit and supplier driver lists with each role
   Expected: Both owners denied the platform audit; only supplier can see its assigned driver
