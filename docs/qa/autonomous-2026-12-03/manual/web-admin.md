# Web Admin

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 36; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-B31235F27E3E — Open, navigate, reload and revisit declared route

**module:** Admin

**submodule:** Navigation and render

**feature:** /app/admin/restaurants/:tab

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Interactive / navigation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-C0314586CD13

**source reference:** apps/web/src/App.tsx:1203

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/admin/restaurants/:tab; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-A8D0ADF3634A — Inspect desktop, tablet and phone in English and Arabic

**module:** Admin

**submodule:** Responsive Arabic and accessibility

**feature:** /app/admin/restaurants/:tab

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-C0314586CD13

**source reference:** apps/web/src/App.tsx:1203

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/restaurants/:tab with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-5A79524E908C — Direct navigation with no session and insufficient role

**module:** Admin

**submodule:** Route authorization

**feature:** /app/admin/restaurants/:tab

**application platform:** Web

**user role:** Guest, then authenticated least-privileged fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-C0314586CD13

**source reference:** apps/web/src/App.tsx:1203

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/restaurants/:tab in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-0D3EDDCFDB22 — Open, navigate, reload and revisit declared route

**module:** Admin

**submodule:** Navigation and render

**feature:** /app/admin/restaurants

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Interactive / navigation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-D692726DA1C3

**source reference:** apps/web/src/App.tsx:1211

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/admin/restaurants; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-288ACF2A6327 — Inspect desktop, tablet and phone in English and Arabic

**module:** Admin

**submodule:** Responsive Arabic and accessibility

**feature:** /app/admin/restaurants

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-D692726DA1C3

**source reference:** apps/web/src/App.tsx:1211

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/restaurants with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-004DDEB240B3 — Direct navigation with no session and insufficient role

**module:** Admin

**submodule:** Route authorization

**feature:** /app/admin/restaurants

**application platform:** Web

**user role:** Guest, then authenticated least-privileged fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-D692726DA1C3

**source reference:** apps/web/src/App.tsx:1211

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/restaurants in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-E0189FB85D91 — Open, navigate, reload and revisit declared route

**module:** Admin

**submodule:** Navigation and render

**feature:** /app/admin/suppliers/:tab

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Interactive / navigation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-D6C9379754E1

**source reference:** apps/web/src/App.tsx:1219

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/admin/suppliers/:tab; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-2ED279FA2971 — Inspect desktop, tablet and phone in English and Arabic

**module:** Admin

**submodule:** Responsive Arabic and accessibility

**feature:** /app/admin/suppliers/:tab

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-D6C9379754E1

**source reference:** apps/web/src/App.tsx:1219

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/suppliers/:tab with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-5CD9F403D4DC — Direct navigation with no session and insufficient role

**module:** Admin

**submodule:** Route authorization

**feature:** /app/admin/suppliers/:tab

**application platform:** Web

**user role:** Guest, then authenticated least-privileged fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-D6C9379754E1

**source reference:** apps/web/src/App.tsx:1219

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/suppliers/:tab in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-6E313B10A882 — Open, navigate, reload and revisit declared route

**module:** Admin

**submodule:** Navigation and render

**feature:** /app/admin/suppliers

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Interactive / navigation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-EA5011DCA449

**source reference:** apps/web/src/App.tsx:1227

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/admin/suppliers; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-490C0A6E24A9 — Inspect desktop, tablet and phone in English and Arabic

**module:** Admin

**submodule:** Responsive Arabic and accessibility

**feature:** /app/admin/suppliers

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-EA5011DCA449

**source reference:** apps/web/src/App.tsx:1227

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/suppliers with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-B08F40B39099 — Direct navigation with no session and insufficient role

**module:** Admin

**submodule:** Route authorization

**feature:** /app/admin/suppliers

**application platform:** Web

**user role:** Guest, then authenticated least-privileged fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-EA5011DCA449

**source reference:** apps/web/src/App.tsx:1227

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/suppliers in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-B9FC2885E2FF — Open, navigate, reload and revisit declared route

**module:** Admin

**submodule:** Navigation and render

**feature:** /app/admin/:tab

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Interactive / navigation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-39EEF5EE02FB

**source reference:** apps/web/src/App.tsx:1235

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/admin/:tab; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-62D8AADC231B — Inspect desktop, tablet and phone in English and Arabic

**module:** Admin

**submodule:** Responsive Arabic and accessibility

**feature:** /app/admin/:tab

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-39EEF5EE02FB

**source reference:** apps/web/src/App.tsx:1235

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/:tab with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-18A966FCAD84 — Direct navigation with no session and insufficient role

**module:** Admin

**submodule:** Route authorization

**feature:** /app/admin/:tab

**application platform:** Web

**user role:** Guest, then authenticated least-privileged fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-39EEF5EE02FB

**source reference:** apps/web/src/App.tsx:1235

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin/:tab in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-5742A648D8F0 — Open, navigate, reload and revisit declared route

**module:** Admin

**submodule:** Navigation and render

**feature:** /app/admin

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Interactive / navigation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-ABF4B136E4BA

**source reference:** apps/web/src/App.tsx:1243

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/admin; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-0C033BF8CA76 — Inspect desktop, tablet and phone in English and Arabic

**module:** Admin

**submodule:** Responsive Arabic and accessibility

**feature:** /app/admin

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-ABF4B136E4BA

**source reference:** apps/web/src/App.tsx:1243

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-3F910A3F5283 — Direct navigation with no session and insufficient role

**module:** Admin

**submodule:** Route authorization

**feature:** /app/admin

**application platform:** Web

**user role:** Guest, then authenticated least-privileged fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-WEB-ABF4B136E4BA

**source reference:** apps/web/src/App.tsx:1243

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/admin in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-62F89AA3379D — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** AdminTenantDiagnosticsDrawer in apps/web/src/components/admin/AdminOperationsPanel.tsx:522

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-7D3AD1605F51

**source reference:** apps/web/src/components/admin/AdminOperationsPanel.tsx:522

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/AdminOperationsPanel.tsx:522; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-10CCF9F1C8EB — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** Sheet in apps/web/src/components/admin/AdminTenantDiagnosticsDrawer.tsx:52

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-1BFFB1816F9F

**source reference:** apps/web/src/components/admin/AdminTenantDiagnosticsDrawer.tsx:52

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/AdminTenantDiagnosticsDrawer.tsx:52; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-7FF1B79C8473 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** AdminResetPasswordDialog in apps/web/src/components/admin/AdminUsersTab.tsx:366

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-326DA2561F4D

**source reference:** apps/web/src/components/admin/AdminUsersTab.tsx:366

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/AdminUsersTab.tsx:366; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-6F3BC1E4B75D — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** RequestActionDialog in apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:189

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-9324A1CFACD5

**source reference:** apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:189

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:189; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-A194578CDF07 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:273

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-0B3F86D8DA7A

**source reference:** apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:273

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:273; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-9C550B3D109F — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Form

**feature:** form in apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:444

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-2684F83A1090

**source reference:** apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:444

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:444; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-B555D2CCEB93 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Form

**feature:** form in apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:523

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-29CFC61ACBD5

**source reference:** apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:523

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/dashboard/AdminCatalogTab.tsx:523; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-EC3DF65EF4D3 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/admin/dashboard/AdminChangePlanDialog.tsx:152

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-2201D2F7656B

**source reference:** apps/web/src/components/admin/dashboard/AdminChangePlanDialog.tsx:152

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/dashboard/AdminChangePlanDialog.tsx:152; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-C823FCE7AA94 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/admin/dashboard/AdminPlansTab.tsx:215

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-9A146F387D3D

**source reference:** apps/web/src/components/admin/dashboard/AdminPlansTab.tsx:215

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/dashboard/AdminPlansTab.tsx:215; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-6FEFBBAF36C2 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/admin/dashboard/AdminPlansTab.tsx:418

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-84898CB4EAC7

**source reference:** apps/web/src/components/admin/dashboard/AdminPlansTab.tsx:418

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/dashboard/AdminPlansTab.tsx:418; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-DD5DE36D35B7 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** AdminResetPasswordDialog in apps/web/src/pages/AdminDashboardPage.tsx:227

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-48C6292AC7AF

**source reference:** apps/web/src/pages/AdminDashboardPage.tsx:227

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/AdminDashboardPage.tsx:227; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-D85164B9FDF5 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Overlay

**feature:** AdminTenantDiagnosticsDrawer in apps/web/src/pages/AdminDashboardPage.tsx:234

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-A42375046C49

**source reference:** apps/web/src/pages/AdminDashboardPage.tsx:234

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/AdminDashboardPage.tsx:234; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-4831EE96BA50 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Form

**feature:** form in apps/web/src/pages/consumer/MenuAdminPage.tsx:567

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-E2486A3F3279

**source reference:** apps/web/src/pages/consumer/MenuAdminPage.tsx:567

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/consumer/MenuAdminPage.tsx:567; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-F65B8B7CEE3C — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Form

**feature:** form in apps/web/src/pages/consumer/MenuAdminPage.tsx:723

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-0525A7B7E04B

**source reference:** apps/web/src/pages/consumer/MenuAdminPage.tsx:723

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/consumer/MenuAdminPage.tsx:723; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-362DA11B53CB — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Form

**feature:** form in apps/web/src/pages/consumer/MenuAdminPage.tsx:832

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-5816C59FC1F5

**source reference:** apps/web/src/pages/consumer/MenuAdminPage.tsx:832

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/consumer/MenuAdminPage.tsx:832; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-3DF7BD65C729 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Form

**feature:** form in apps/web/src/pages/consumer/MenuAdminPage.tsx:864

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-6B772DC0803F

**source reference:** apps/web/src/pages/consumer/MenuAdminPage.tsx:864

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/consumer/MenuAdminPage.tsx:864; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-82B4A9A9417A — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Form

**feature:** form in apps/web/src/pages/consumer/MenuAdminPage.tsx:952

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-7078E30271B2

**source reference:** apps/web/src/pages/consumer/MenuAdminPage.tsx:952

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/consumer/MenuAdminPage.tsx:952; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-45F0B1BD9CE4 — Open all supported states; validate, dismiss and restore focus

**module:** Admin

**submodule:** Form

**feature:** form in apps/web/src/pages/consumer/MenuAdminPage.tsx:1223

**application platform:** Web

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-8411DCDEE385

**source reference:** apps/web/src/pages/consumer/MenuAdminPage.tsx:1223

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/consumer/MenuAdminPage.tsx:1223; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
