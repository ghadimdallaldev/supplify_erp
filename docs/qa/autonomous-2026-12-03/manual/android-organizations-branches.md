# Android Organizations & Branches

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 12; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-601EB7152C56 — Reach the declared native route and verify parameters, guards and Back

**module:** Organizations & Branches

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / Workspace

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Native navigation / authorization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — native route fixture and device required

**regression status:** NOT RUN

**requirement id:** REQ-NAV-ANDROID-D08812412DF8

**source reference:** ../supplify-mobile/src/navigation/RestaurantNavigator.tsx:584

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / Workspace at ../supplify-mobile/src/navigation/RestaurantNavigator.tsx:584; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Workspace ({WorkspaceScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-693E818D8FD7 — Reach the declared native route and verify parameters, guards and Back

**module:** Organizations & Branches

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / Workspace

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Native navigation / authorization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — native route fixture and device required

**regression status:** NOT RUN

**requirement id:** REQ-NAV-ANDROID-B23F0CCA70DB

**source reference:** ../supplify-mobile/src/navigation/SupplierNavigator.tsx:484

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / Workspace at ../supplify-mobile/src/navigation/SupplierNavigator.tsx:484; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Workspace ({WorkspaceScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-71E60181CB30 — Render screen on this operating system and exercise navigation

**module:** Organizations & Branches

**submodule:** Screen interaction

**feature:** WorkspaceScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Native interactive

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — Maestro/device fixture required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-034BB5DDD825

**source reference:** ../supplify-mobile/src/features/shared/WorkspaceScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded Android build, sign in as the authorized fixture actor and reach WorkspaceScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-D4DB294D4BDB — Disconnect, background and kill/reopen during work

**module:** Organizations & Branches

**submodule:** Native interruption

**feature:** WorkspaceScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** One intended operation is reflected consistently; stale or failed actions remain recoverable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Exploratory / offline / interruption

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — device network/process control required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-034BB5DDD825

**source reference:** ../supplify-mobile/src/features/shared/WorkspaceScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open WorkspaceScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-69D04ECE4B36 — Check Arabic, large text, safe areas and keyboard

**module:** Organizations & Branches

**submodule:** Native visual and accessibility

**feature:** WorkspaceScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-034BB5DDD825

**source reference:** ../supplify-mobile/src/features/shared/WorkspaceScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render WorkspaceScreen in English and Arabic with long names, empty data and large data on the actual Android runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-D5D273A1754B — Render screen on this operating system and exercise navigation

**module:** Organizations & Branches

**submodule:** Screen interaction

**feature:** WorkspaceTeamScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Native interactive

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — Maestro/device fixture required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-6D68940DA283

**source reference:** ../supplify-mobile/src/features/shared/screens/WorkspaceTeamScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded Android build, sign in as the authorized fixture actor and reach WorkspaceTeamScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-5EF535A65FF2 — Disconnect, background and kill/reopen during work

**module:** Organizations & Branches

**submodule:** Native interruption

**feature:** WorkspaceTeamScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** One intended operation is reflected consistently; stale or failed actions remain recoverable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Exploratory / offline / interruption

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — device network/process control required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-6D68940DA283

**source reference:** ../supplify-mobile/src/features/shared/screens/WorkspaceTeamScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open WorkspaceTeamScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-7E200D5FB0B9 — Check Arabic, large text, safe areas and keyboard

**module:** Organizations & Branches

**submodule:** Native visual and accessibility

**feature:** WorkspaceTeamScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-6D68940DA283

**source reference:** ../supplify-mobile/src/features/shared/screens/WorkspaceTeamScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render WorkspaceTeamScreen in English and Arabic with long names, empty data and large data on the actual Android runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-453C918ECEFD — Render screen on this operating system and exercise navigation

**module:** Organizations & Branches

**submodule:** Screen interaction

**feature:** OrganizationSetupScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Native interactive

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — Maestro/device fixture required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-BA6C4078AEE4

**source reference:** ../supplify-mobile/src/screens/OrganizationSetupScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded Android build, sign in as the authorized fixture actor and reach OrganizationSetupScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-7DB78401BFCB — Disconnect, background and kill/reopen during work

**module:** Organizations & Branches

**submodule:** Native interruption

**feature:** OrganizationSetupScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** One intended operation is reflected consistently; stale or failed actions remain recoverable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Exploratory / offline / interruption

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — device network/process control required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-BA6C4078AEE4

**source reference:** ../supplify-mobile/src/screens/OrganizationSetupScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open OrganizationSetupScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-304402EE1047 — Check Arabic, large text, safe areas and keyboard

**module:** Organizations & Branches

**submodule:** Native visual and accessibility

**feature:** OrganizationSetupScreen

**application platform:** Android

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-ANDROID-BA6C4078AEE4

**source reference:** ../supplify-mobile/src/screens/OrganizationSetupScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render OrganizationSetupScreen in English and Arabic with long names, empty data and large data on the actual Android runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-565AF5729688 — Open all supported states; validate, dismiss and restore focus

**module:** Organizations & Branches

**submodule:** Overlay

**feature:** DesignSheet in ../supplify-mobile/src/features/shared/BranchPickerSheet.tsx:32

**application platform:** Android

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

**requirement id:** REQ-UI-5ED5A643D55C

**source reference:** ../supplify-mobile/src/features/shared/BranchPickerSheet.tsx:32

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile/src/features/shared/BranchPickerSheet.tsx:32; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
