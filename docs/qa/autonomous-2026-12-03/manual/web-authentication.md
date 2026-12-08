# Web Authentication

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-AUTH-001 — Reject invalid login, follow valid internal redirect, renew session and then log out

**module:** Authentication

**submodule:** Executed critical scenarios

**feature:** Real localhost Keycloak OAuth and refresh

**application platform:** Web

**user role:** Restaurant owner

**required subscription:** Scale

**preconditions:** [   "Disposable Keycloak container with registered loopback callback and authorized local API" ]

**test data:** {   "issuer": "local Keycloak 24.0.5",   "protected_route": "/app/orders" }

**expected result:** Refresh creates a new access cookie; signed-out account request returns 401

**actual result:** Real Keycloak rejected the invalid password, returned the valid session to Orders, renewed the access cookie and cleared access on logout.

**priority:** P0

**risk level:** HIGH

**test category:** End-to-end

**execution status:** PASS

**evidence:** [   "evidence/web/keycloak-auth-outcomes.json",   "evidence/web/keycloak-auth-retest.log",   "evidence/web/keycloak-authenticated.png" ]

**related bug id:** 

**automation eligibility:** Yes with isolated fixtures and a supported browser/device

**regression status:** PASS

**requirement id:** REQ-QA-AUTH-001

**source reference:** tests/qa/real-keycloak.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree and Android a42b61f132f34a6b48190c8c9288a4f7d303366a where applicable

1. Open protected Orders without session and start sign-in
   Expected: Keycloak login form is shown

2. Submit invalid then valid fixture credential
   Expected: Invalid credential rejected; valid credential returns to Orders

3. Renew through the refresh endpoint and sign out in the account menu
   Expected: Refresh creates a new access cookie; signed-out account request returns 401
