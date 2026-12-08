# Web Auth & Public Flows

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 14; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-WEB-001 — Login language, RTL and persisted locale

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Login language, RTL and persisted locale

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Arabic sets lang=ar, dir=rtl and persisted locale=ar without overflow; reload preserves RTL and English restores ltr.

**actual result:** Browser contract suite on the upgraded dependencies: 45/45 over desktop Chromium, Pixel 7 Chromium and iPad WebKit.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/browser/contract-2026-12-08.json" ]

**related bug id:** QA-DEP-BUG-001

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-001

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. Open /login in English and inspect login button plus document overflow.
   Expected: Login page and enabled primary button render without horizontal overflow.

2. Select Arabic; inspect html lang/dir and stored supplify.locale; reload, then select English again.
   Expected: Arabic sets lang=ar, dir=rtl and persisted locale=ar without overflow; reload preserves RTL and English restores ltr.

## QA-WEB-002 — Preserve an internal login return path

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Preserve an internal login return path

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** The /auth/login redirect parameter is http://127.0.0.1:5179/app/orders?status=PENDING.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P0

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-002

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /login?returnTo=%2Fapp%2Forders%3Fstatus%3DPENDING and click sign in.
   Expected: The /auth/login redirect parameter is http://127.0.0.1:5179/app/orders?status=PENDING.

## QA-WEB-003 — Reject an external login return target

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Reject an external login return target

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Navigation stays at the local /auth/login with no attacker redirect parameter.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P0

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-003

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /login?returnTo=https%3A%2F%2Fattacker.invalid%2F and click sign in.
   Expected: Navigation stays at the local /auth/login with no attacker redirect parameter.

## QA-WEB-004 — Open registration from create-account control

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Open registration from create-account control

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Browser navigates to local /auth/register; hosted registration content remains outside this UI fixture.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-004

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /login and click Create account.
   Expected: Browser navigates to local /auth/register; hosted registration content remains outside this UI fixture.

## QA-WEB-005 — Signed-out deep-link context

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Signed-out deep-link context

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Login page renders and returnTo preserves /app/orders?status=PENDING.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P0

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-005

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /app/orders?status=PENDING with intercepted /auth/me returning 401.
   Expected: Login page renders and returnTo preserves /app/orders?status=PENDING.

## QA-WEB-006 — Legal document navigation and Back

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Legal document navigation and Back

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Document article is readable; Back restores Legal center without overflow.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-006

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /legal, follow Privacy Policy, inspect heading/article and overflow, then use Back.
   Expected: Document article is readable; Back restores Legal center without overflow.

## QA-WEB-007 — Staff email validation and success feedback

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Staff email validation and success feedback

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Exactly one request contains that email; synthetic success feedback appears and no horizontal overflow.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P0

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-007

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /staff/login and submit an empty email, then invalid-email.
   Expected: Browser reports valueMissing/typeMismatch and no request-link API submission occurs.

2. Enter qa-staff@example.invalid and submit against the intercepted successful response.
   Expected: Exactly one request contains that email; synthetic success feedback appears and no horizontal overflow.

## QA-WEB-008 — Staff request service failure recovery

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Staff request service failure recovery

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Synthetic service-unavailable text renders and submit becomes enabled for retry.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-008

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Intercept request-link as 503; enter fixture email and submit.
   Expected: Synthetic service-unavailable text renders and submit becomes enabled for retry.

## QA-WEB-009 — Public shop empty state and account link

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Public shop empty state and account link

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Discover suppliers and No catalogs available render without overflow; the signed-out account link reaches login with returnTo=/shop/account.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-009

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /shop with an intercepted empty supplier list; follow Account.
   Expected: Discover suppliers and No catalogs available render without overflow; the signed-out account link reaches login with returnTo=/shop/account.

## QA-WEB-010 — Unknown route and legal-document recovery

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Unknown route and legal-document recovery

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Unknown route shows Page not found and Go to home; invalid legal document offers a legal-center recovery link without overflow.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-010

**source reference:** tests/qa/public-flows.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /qa-no-such-route and then /legal/qa-no-such-document.
   Expected: Unknown route shows Page not found and Go to home; invalid legal document offers a legal-center recovery link without overflow.

## QA-WEB-011 — Permissionless role cannot render protected order data

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Permissionless role cannot render protected order data

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Access restricted alert renders and no protected /api/orders fetch is attempted; this fixture does not represent canonical Viewer permissions.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-011

**source reference:** tests/qa/app-contract.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Intercept /auth/me with Custom No Access fixture membership and an empty tenantPermissions array; record /api/orders requests; open /app/orders.
   Expected: Access restricted alert renders and no protected /api/orders fetch is attempted; this fixture does not represent canonical Viewer permissions.

## QA-WEB-012 — Recover from transient auth failure without losing deep link

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Recover from transient auth failure without losing deep link

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** A new auth request succeeds, Orders page renders and /app/orders remains active without a login redirect. Exact mount/subscription request count is not a documented contract.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-012

**source reference:** tests/qa/app-contract.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Keep every /auth/me fixture request at 503 until an explicit Retry action; open /app/orders and record attempts before clicking.
   Expected: An actionable connection/retry alert appears while the URL remains /app/orders; no successful session response has been supplied.

2. Allow a successful fixture response, click Retry/Try again and observe the new successful response.
   Expected: A new auth request succeeds, Orders page renders and /app/orders remains active without a login redirect. Exact mount/subscription request count is not a documented contract.

## QA-WEB-013 — Order tabs and reload survive empty data

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Order tabs and reload survive empty data

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Orders page remains visible and no uncaught browser error occurred; tab persistence is not asserted unless separately tested.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS

**evidence:** [   "evidence/web/playwright-results.json" ]

**related bug id:** 

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS

**requirement id:** REQ-QA-WEB-013

**source reference:** tests/qa/app-contract.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open authenticated /app/orders with an intercepted empty list; select Completed tab.
   Expected: Orders heading and page render; selected Completed tab has aria-selected=true.

2. Reload and inspect page errors.
   Expected: Orders page remains visible and no uncaught browser error occurred; tab persistence is not asserted unless separately tested.

## QA-WEB-014 — Malformed URL hash cannot crash authenticated shell

**module:** Auth & Public Flows

**submodule:** Isolated browser regression

**feature:** Malformed URL hash cannot crash authenticated shell

**application platform:** Web

**user role:** Synthetic authenticated role / signed-out guest as declared by spec

**required subscription:** Synthetic declared entitlement contract; no live billing coverage

**preconditions:** [   "Local web server on 127.0.0.1:5179",   "Playwright browser engines available",   "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec",   "Run each configured browser project independently; do not infer native or backend success" ]

**test data:** {   "web_origin": "http://127.0.0.1:5179",   "staff_email": "qa-staff@example.invalid",   "api": "Explicit route interception; no live API/Keycloak/DB coverage",   "projects": "See tests/qa/playwright.config.ts and per-project evidence" }

**expected result:** Orders page renders without an error heading or uncaught URIError.

**actual result:** Assertions passed on desktop Chromium, mobile Chromium and tablet WebKit with intercepted HTTP fixtures.

**priority:** P1

**risk level:** HIGH

**test category:** Browser interactive / mocked contract

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/web/playwright-results.json",   "evidence/web/bugs/QA-WEB-BUG-001/before/" ]

**related bug id:** QA-WEB-BUG-001

**automation eligibility:** Implemented — Playwright; execute all configured browser projects

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-WEB-014

**source reference:** tests/qa/app-contract.spec.ts

**requirements review:** Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered.

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open /app/orders#% with authenticated intercepted fixture; capture page errors.
   Expected: Orders page renders without an error heading or uncaught URIError.
