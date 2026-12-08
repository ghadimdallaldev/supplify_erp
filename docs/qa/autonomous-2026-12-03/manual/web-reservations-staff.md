# Web Reservations & Staff

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 24; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-1362A020E7F8 — Open, navigate, reload and revisit declared route

**module:** Reservations & Staff

**submodule:** Navigation and render

**feature:** /staff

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

**requirement id:** REQ-WEB-D898A7755E51

**source reference:** apps/web/src/App.tsx:517

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /staff; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-717E6E298486 — Inspect desktop, tablet and phone in English and Arabic

**module:** Reservations & Staff

**submodule:** Responsive Arabic and accessibility

**feature:** /staff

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

**requirement id:** REQ-WEB-D898A7755E51

**source reference:** apps/web/src/App.tsx:517

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /staff with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-85F373FD739A — Open, navigate, reload and revisit declared route

**module:** Reservations & Staff

**submodule:** Navigation and render

**feature:** /staff/dashboard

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

**requirement id:** REQ-WEB-EF077EE904DB

**source reference:** apps/web/src/App.tsx:581

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /staff/dashboard; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-0E3F60AF4DCB — Inspect desktop, tablet and phone in English and Arabic

**module:** Reservations & Staff

**submodule:** Responsive Arabic and accessibility

**feature:** /staff/dashboard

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

**requirement id:** REQ-WEB-EF077EE904DB

**source reference:** apps/web/src/App.tsx:581

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /staff/dashboard with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-2A07EF58CDD2 — Direct navigation with no session and insufficient role

**module:** Reservations & Staff

**submodule:** Route authorization

**feature:** /staff/dashboard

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

**requirement id:** REQ-WEB-EF077EE904DB

**source reference:** apps/web/src/App.tsx:581

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /staff/dashboard in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-36FA489F0FBA — Open, navigate, reload and revisit declared route

**module:** Reservations & Staff

**submodule:** Navigation and render

**feature:** /app/reservations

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

**requirement id:** REQ-WEB-CF20E4B7E4D2

**source reference:** apps/web/src/App.tsx:976

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/reservations; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-06BD3C031827 — Inspect desktop, tablet and phone in English and Arabic

**module:** Reservations & Staff

**submodule:** Responsive Arabic and accessibility

**feature:** /app/reservations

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

**requirement id:** REQ-WEB-CF20E4B7E4D2

**source reference:** apps/web/src/App.tsx:976

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/reservations with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-3D34338C1D2E — Direct navigation with no session and insufficient role

**module:** Reservations & Staff

**submodule:** Route authorization

**feature:** /app/reservations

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

**requirement id:** REQ-WEB-CF20E4B7E4D2

**source reference:** apps/web/src/App.tsx:976

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/reservations in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-16FB220C2C61 — Open, navigate, reload and revisit declared route

**module:** Reservations & Staff

**submodule:** Navigation and render

**feature:** /app/staff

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

**requirement id:** REQ-WEB-9E4858DB803B

**source reference:** apps/web/src/App.tsx:1006

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create the fixture IDs needed by /app/staff; open the route through its normal navigation entry and direct URL.
   Expected: The correct page or documented guard renders; no uncaught error or unrelated tenant content appears.

2. Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.
   Expected: Navigation, selected tenant/branch and authorization remain correct after every action.

3. Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.
   Expected: No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.

## QA-3ED182B0F323 — Inspect desktop, tablet and phone in English and Arabic

**module:** Reservations & Staff

**submodule:** Responsive Arabic and accessibility

**feature:** /app/staff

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

**requirement id:** REQ-WEB-9E4858DB803B

**source reference:** apps/web/src/App.tsx:1006

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/staff with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.
   Expected: Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions.

2. Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.
   Expected: RTL, number/date/currency direction, focus order and labels remain understandable and actionable.

3. Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.
   Expected: Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.

## QA-D20E231DDCA8 — Direct navigation with no session and insufficient role

**module:** Reservations & Staff

**submodule:** Route authorization

**feature:** /app/staff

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

**requirement id:** REQ-WEB-9E4858DB803B

**source reference:** apps/web/src/App.tsx:1006

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open /app/staff in a fresh context without a session.
   Expected: The documented authentication/portal guard handles the route; protected data never renders.

2. Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.
   Expected: UI route and API access enforce the same permission policy independently from plan access.

3. Expire session, refresh page and revisit from browser history.
   Expected: No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.

## QA-F8CA1C1EA48D — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/reservations/ReservationCreateDrawer.tsx:115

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

**requirement id:** REQ-UI-C47811E3164D

**source reference:** apps/web/src/components/reservations/ReservationCreateDrawer.tsx:115

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/reservations/ReservationCreateDrawer.tsx:115; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-0816D5C696C8 — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Form

**feature:** form in apps/web/src/components/reservations/ReservationCreateDrawer.tsx:136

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

**requirement id:** REQ-UI-AB6A1E69524A

**source reference:** apps/web/src/components/reservations/ReservationCreateDrawer.tsx:136

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/reservations/ReservationCreateDrawer.tsx:136; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-0661A2D21A0C — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/staff/tabs/StaffPtoTab.tsx:194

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

**requirement id:** REQ-UI-9FCBD40F2F9D

**source reference:** apps/web/src/components/staff/tabs/StaffPtoTab.tsx:194

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/staff/tabs/StaffPtoTab.tsx:194; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-DABAFEF0869B — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/staff/tabs/StaffScheduleTab.tsx:156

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

**requirement id:** REQ-UI-4478B4FF166C

**source reference:** apps/web/src/components/staff/tabs/StaffScheduleTab.tsx:156

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/staff/tabs/StaffScheduleTab.tsx:156; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-3B4180D93A45 — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Overlay

**feature:** Dialog in apps/web/src/components/staff/tabs/StaffTeamTab.tsx:378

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

**requirement id:** REQ-UI-82F3EDF88B70

**source reference:** apps/web/src/components/staff/tabs/StaffTeamTab.tsx:378

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/components/staff/tabs/StaffTeamTab.tsx:378; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-3A962137AE4C — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Overlay

**feature:** Dialog in apps/web/src/pages/PublicReservationManage.tsx:233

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

**requirement id:** REQ-UI-2777E4346E8D

**source reference:** apps/web/src/pages/PublicReservationManage.tsx:233

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/PublicReservationManage.tsx:233; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-D8A314D82FCE — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Form

**feature:** form in apps/web/src/pages/PublicReservationManage.tsx:279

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

**requirement id:** REQ-UI-A5D509F72FF1

**source reference:** apps/web/src/pages/PublicReservationManage.tsx:279

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/PublicReservationManage.tsx:279; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-DCEB4AD02AF4 — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Form

**feature:** form in apps/web/src/pages/PublicReservationManage.tsx:346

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

**requirement id:** REQ-UI-D2DDE0233243

**source reference:** apps/web/src/pages/PublicReservationManage.tsx:346

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/PublicReservationManage.tsx:346; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-4AAB24427300 — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Form

**feature:** form in apps/web/src/pages/PublicReservationPortal.tsx:456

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

**requirement id:** REQ-UI-8A8009D6BA17

**source reference:** apps/web/src/pages/PublicReservationPortal.tsx:456

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/PublicReservationPortal.tsx:456; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-D1C94230600C — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Overlay

**feature:** ReservationCreateDrawer in apps/web/src/pages/ReservationsPage.tsx:204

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

**requirement id:** REQ-UI-CBFF7406E19C

**source reference:** apps/web/src/pages/ReservationsPage.tsx:204

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/ReservationsPage.tsx:204; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-5107DA651A78 — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Form

**feature:** form in apps/web/src/pages/StaffSelfServiceDashboard.tsx:549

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

**requirement id:** REQ-UI-0EEDD9DDDEE0

**source reference:** apps/web/src/pages/StaffSelfServiceDashboard.tsx:549

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/StaffSelfServiceDashboard.tsx:549; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-B7279CE51162 — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Form

**feature:** form in apps/web/src/pages/StaffSelfServiceDashboard.tsx:602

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

**requirement id:** REQ-UI-BA89599BB420

**source reference:** apps/web/src/pages/StaffSelfServiceDashboard.tsx:602

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/StaffSelfServiceDashboard.tsx:602; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-0234F695042C — Open all supported states; validate, dismiss and restore focus

**module:** Reservations & Staff

**submodule:** Form

**feature:** form in apps/web/src/pages/StaffSelfServiceDashboard.tsx:685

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

**requirement id:** REQ-UI-0C939FCDB30D

**source reference:** apps/web/src/pages/StaffSelfServiceDashboard.tsx:685

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for apps/web/src/pages/StaffSelfServiceDashboard.tsx:685; trigger this form with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
