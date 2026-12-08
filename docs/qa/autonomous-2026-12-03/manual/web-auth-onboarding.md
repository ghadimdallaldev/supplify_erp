# Web Auth & Onboarding

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 37; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-156786C17AC8 — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /login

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

**requirement id:** REQ-WEB-7E93FBA0BC7A

**source reference:** apps/web/src/App.tsx:313

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /login; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-74202CD607A0 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /login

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

**requirement id:** REQ-WEB-7E93FBA0BC7A

**source reference:** apps/web/src/App.tsx:313

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /login with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-1EF5DB873F73 — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /auth/login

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

**requirement id:** REQ-WEB-0A0795774070

**source reference:** apps/web/src/App.tsx:325

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /auth/login; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-C014886C9EB4 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /auth/login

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

**requirement id:** REQ-WEB-0A0795774070

**source reference:** apps/web/src/App.tsx:325

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /auth/login with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-A49AC5D45131 — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /auth/register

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

**requirement id:** REQ-WEB-976C9E8B4857

**source reference:** apps/web/src/App.tsx:329

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /auth/register; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-B58E05BFE454 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /auth/register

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

**requirement id:** REQ-WEB-976C9E8B4857

**source reference:** apps/web/src/App.tsx:329

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /auth/register with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-3DDD5BC05C7C — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /register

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

**requirement id:** REQ-WEB-D4699C05385A

**source reference:** apps/web/src/App.tsx:333

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /register; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-2D07615DA470 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /register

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

**requirement id:** REQ-WEB-D4699C05385A

**source reference:** apps/web/src/App.tsx:333

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /register with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-030255FC7F17 — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /staff/login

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

**requirement id:** REQ-WEB-1A01B7150AC9

**source reference:** apps/web/src/App.tsx:525

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /staff/login; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-FEB718AD4E7B — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /staff/login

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

**requirement id:** REQ-WEB-1A01B7150AC9

**source reference:** apps/web/src/App.tsx:525

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /staff/login with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-D127CCC166F2 — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /register/complete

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

**requirement id:** REQ-WEB-92B2D75D9EB7

**source reference:** apps/web/src/App.tsx:533

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /register/complete; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-24F52CD06FD6 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /register/complete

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

**requirement id:** REQ-WEB-92B2D75D9EB7

**source reference:** apps/web/src/App.tsx:533

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /register/complete with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-066D763693CB — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /legal/reaccept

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

**requirement id:** REQ-WEB-C2348C611933

**source reference:** apps/web/src/App.tsx:541

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /legal/reaccept; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-D50001763693 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /legal/reaccept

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

**requirement id:** REQ-WEB-C2348C611933

**source reference:** apps/web/src/App.tsx:541

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /legal/reaccept with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-9A3F483F61BC — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /invite/branch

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

**requirement id:** REQ-WEB-2516553C5F1D

**source reference:** apps/web/src/App.tsx:549

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /invite/branch; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-49B28D2BA547 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /invite/branch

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

**requirement id:** REQ-WEB-2516553C5F1D

**source reference:** apps/web/src/App.tsx:549

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /invite/branch with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-74DA99109A56 — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /invite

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

**requirement id:** REQ-WEB-103F7C9F127C

**source reference:** apps/web/src/App.tsx:557

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /invite; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-296A0B060D82 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /invite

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

**requirement id:** REQ-WEB-103F7C9F127C

**source reference:** apps/web/src/App.tsx:557

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /invite with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-CED60AF136D0 — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /legal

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

**requirement id:** REQ-WEB-0596A980F7D6

**source reference:** apps/web/src/App.tsx:565

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /legal; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-B39B04EA20BD — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /legal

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

**requirement id:** REQ-WEB-0596A980F7D6

**source reference:** apps/web/src/App.tsx:565

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /legal with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-AB0C71AFF17D — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /legal/:slug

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

**requirement id:** REQ-WEB-626E620614AF

**source reference:** apps/web/src/App.tsx:573

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /legal/:slug; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-DA33ED51FBEB — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /legal/:slug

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

**requirement id:** REQ-WEB-626E620614AF

**source reference:** apps/web/src/App.tsx:573

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /legal/:slug with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-F0B5C16B9982 — Open, navigate, reload and revisit declared route

**module:** Auth & Onboarding

**submodule:** Navigation and render

**feature:** /app/onboarding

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

**requirement id:** REQ-WEB-BC6FA72B6CDE

**source reference:** apps/web/src/App.tsx:877

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/onboarding; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-26A4ED48BC19 — Inspect desktop, tablet and phone in English and Arabic

**module:** Auth & Onboarding

**submodule:** Responsive Arabic and accessibility

**feature:** /app/onboarding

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

**requirement id:** REQ-WEB-BC6FA72B6CDE

**source reference:** apps/web/src/App.tsx:877

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/onboarding with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-58BEC5FE76EF — Direct navigation with no session and insufficient role

**module:** Auth & Onboarding

**submodule:** Route authorization

**feature:** /app/onboarding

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

**requirement id:** REQ-WEB-BC6FA72B6CDE

**source reference:** apps/web/src/App.tsx:877

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/onboarding in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-C7ABDE604657 — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/admin/AdminResetPasswordDialog.tsx:89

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

**requirement id:** REQ-UI-B4ECBD3DDB23

**source reference:** apps/web/src/components/admin/AdminResetPasswordDialog.tsx:89

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/admin/AdminResetPasswordDialog.tsx:89; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-27B74440035A — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** BranchInviteModal in apps/web/src/components/org/BranchInvitationsPanel.tsx:120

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

**requirement id:** REQ-UI-8897C84F60C7

**source reference:** apps/web/src/components/org/BranchInvitationsPanel.tsx:120

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/org/BranchInvitationsPanel.tsx:120; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-085550B2C846 — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/org/BranchInvitationsPanel.tsx:127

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

**requirement id:** REQ-UI-5C8DF0B48A8E

**source reference:** apps/web/src/components/org/BranchInvitationsPanel.tsx:127

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/org/BranchInvitationsPanel.tsx:127; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-286466135B67 — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/org/BranchInviteModal.tsx:80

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

**requirement id:** REQ-UI-836C2D63272D

**source reference:** apps/web/src/components/org/BranchInviteModal.tsx:80

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/org/BranchInviteModal.tsx:80; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-F01410BA0E49 — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/org/RestaurantMemberInviteModal.tsx:78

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

**requirement id:** REQ-UI-942F3EF0A070

**source reference:** apps/web/src/components/org/RestaurantMemberInviteModal.tsx:78

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/org/RestaurantMemberInviteModal.tsx:78; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-2C20CCA23C0D — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/restaurant/onboarding/OnboardingBranchesTab.tsx:210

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

**requirement id:** REQ-UI-F2A544F389A1

**source reference:** apps/web/src/components/restaurant/onboarding/OnboardingBranchesTab.tsx:210

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/restaurant/onboarding/OnboardingBranchesTab.tsx:210; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-F607CB1970A1 — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** RestaurantAddBranchModal in apps/web/src/components/restaurant/onboarding/OnboardingBranchesTab.tsx:259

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

**requirement id:** REQ-UI-2DB1BA94326A

**source reference:** apps/web/src/components/restaurant/onboarding/OnboardingBranchesTab.tsx:259

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/restaurant/onboarding/OnboardingBranchesTab.tsx:259; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-C946582C0363 — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** RestaurantMemberInviteModal in apps/web/src/components/restaurant/onboarding/OnboardingTeamTab.tsx:64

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

**requirement id:** REQ-UI-1D9E21442113

**source reference:** apps/web/src/components/restaurant/onboarding/OnboardingTeamTab.tsx:64

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/restaurant/onboarding/OnboardingTeamTab.tsx:64; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-AF408AB9693D — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Form

**feature:** form in apps/web/src/pages/BranchInviteAcceptPage.tsx:254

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

**requirement id:** REQ-UI-D24995FA70F0

**source reference:** apps/web/src/pages/BranchInviteAcceptPage.tsx:254

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/BranchInviteAcceptPage.tsx:254; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-13989DF9318A — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Form

**feature:** form in apps/web/src/pages/InviteAcceptPage.tsx:304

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

**requirement id:** REQ-UI-5B4B07312082

**source reference:** apps/web/src/pages/InviteAcceptPage.tsx:304

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/InviteAcceptPage.tsx:304; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-04E5C20B7078 — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Form

**feature:** form in apps/web/src/pages/RegisterCompletePage.tsx:286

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

**requirement id:** REQ-UI-5A6044730A9C

**source reference:** apps/web/src/pages/RegisterCompletePage.tsx:286

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/RegisterCompletePage.tsx:286; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-D7A89179F171 — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Form

**feature:** form in apps/web/src/pages/StaffSelfServiceLogin.tsx:79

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

**requirement id:** REQ-UI-83786E58477D

**source reference:** apps/web/src/pages/StaffSelfServiceLogin.tsx:79

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/StaffSelfServiceLogin.tsx:79; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
