# Web Assistant

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 5; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-CF4DB22298D7 — Open, navigate, reload and revisit declared route

**module:** Assistant

**submodule:** Navigation and render

**feature:** /app/price-intelligence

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

**requirement id:** REQ-WEB-317520DCF52E

**source reference:** apps/web/src/App.tsx:966

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/price-intelligence; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-64337063A50C — Inspect desktop, tablet and phone in English and Arabic

**module:** Assistant

**submodule:** Responsive Arabic and accessibility

**feature:** /app/price-intelligence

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

**requirement id:** REQ-WEB-317520DCF52E

**source reference:** apps/web/src/App.tsx:966

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/price-intelligence with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-F2B25DAE0C1F — Direct navigation with no session and insufficient role

**module:** Assistant

**submodule:** Route authorization

**feature:** /app/price-intelligence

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

**requirement id:** REQ-WEB-317520DCF52E

**source reference:** apps/web/src/App.tsx:966

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/price-intelligence in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-2DCED063D954 — Open all supported states; validate, dismiss and restore focus

**module:** Assistant

**submodule:** Overlay

**feature:** Sheet in apps/web/src/components/assistant/AssistantFab.tsx:124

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

**requirement id:** REQ-UI-632834BEFA30

**source reference:** apps/web/src/components/assistant/AssistantFab.tsx:124

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/assistant/AssistantFab.tsx:124; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-F48EE2262451 — Open all supported states; validate, dismiss and restore focus

**module:** Assistant

**submodule:** Form

**feature:** form in apps/web/src/components/assistant/AssistantFab.tsx:591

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

**requirement id:** REQ-UI-9D7710BFA34B

**source reference:** apps/web/src/components/assistant/AssistantFab.tsx:591

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/assistant/AssistantFab.tsx:591; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
