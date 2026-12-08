# Android Auth & Onboarding

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 26; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-357CA1B83E1A — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** AuthNavigator.tsx / Login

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

**requirement id:** REQ-NAV-ANDROID-FB071C22E68C

**source reference:** ../supplify-mobile/src/navigation/AuthNavigator.tsx:37

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for AuthNavigator.tsx / Login at ../supplify-mobile/src/navigation/AuthNavigator.tsx:37; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Login ({LoginScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-557E58E21801 — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** AuthNavigator.tsx / Pending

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

**requirement id:** REQ-NAV-ANDROID-565888156267

**source reference:** ../supplify-mobile/src/navigation/AuthNavigator.tsx:38

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for AuthNavigator.tsx / Pending at ../supplify-mobile/src/navigation/AuthNavigator.tsx:38; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Pending ({PendingScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-8DD52AC28C0B — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** AuthNavigator.tsx / ChooseWorkspace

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

**requirement id:** REQ-NAV-ANDROID-15D2BEE2CF32

**source reference:** ../supplify-mobile/src/navigation/AuthNavigator.tsx:39

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for AuthNavigator.tsx / ChooseWorkspace at ../supplify-mobile/src/navigation/AuthNavigator.tsx:39; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to ChooseWorkspace ({ChooseWorkspaceScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-83CB7BD2E548 — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** AuthNavigator.tsx / OrganizationSetup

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

**requirement id:** REQ-NAV-ANDROID-7DF87C7D14D9

**source reference:** ../supplify-mobile/src/navigation/AuthNavigator.tsx:40

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for AuthNavigator.tsx / OrganizationSetup at ../supplify-mobile/src/navigation/AuthNavigator.tsx:40; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to OrganizationSetup ({OrganizationSetupScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-17944137153F — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** AuthNavigator.tsx / StaffDeferred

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

**requirement id:** REQ-NAV-ANDROID-2DFB3B1129C9

**source reference:** ../supplify-mobile/src/navigation/AuthNavigator.tsx:45

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for AuthNavigator.tsx / StaffDeferred at ../supplify-mobile/src/navigation/AuthNavigator.tsx:45; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to StaffDeferred ({DeferredScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-EC35FC3F555A — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** AuthNavigator.tsx / BillingLocked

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

**requirement id:** REQ-NAV-ANDROID-DF232C0A0D01

**source reference:** ../supplify-mobile/src/navigation/AuthNavigator.tsx:46

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for AuthNavigator.tsx / BillingLocked at ../supplify-mobile/src/navigation/AuthNavigator.tsx:46; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to BillingLocked ({BillingLockedScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-F77487C9BB01 — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** AuthNavigator.tsx / GuestShop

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

**requirement id:** REQ-NAV-ANDROID-455362D2DF48

**source reference:** ../supplify-mobile/src/navigation/AuthNavigator.tsx:47

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for AuthNavigator.tsx / GuestShop at ../supplify-mobile/src/navigation/AuthNavigator.tsx:47; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to GuestShop ({PublicShopNavigator}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-2C708E5A75DD — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** ConsumerNavigator.tsx / DeleteAccount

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

**requirement id:** REQ-NAV-ANDROID-EE5EE105C83D

**source reference:** ../supplify-mobile/src/navigation/ConsumerNavigator.tsx:117

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for ConsumerNavigator.tsx / DeleteAccount at ../supplify-mobile/src/navigation/ConsumerNavigator.tsx:117; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to DeleteAccount ({DeleteAccountScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-763010F98260 — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** DriverNavigator.tsx / DeleteAccount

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

**requirement id:** REQ-NAV-ANDROID-5E72823112C2

**source reference:** ../supplify-mobile/src/navigation/DriverNavigator.tsx:154

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for DriverNavigator.tsx / DeleteAccount at ../supplify-mobile/src/navigation/DriverNavigator.tsx:154; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to DeleteAccount ({DeleteAccountScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-70EFDE57493A — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** PublicShopNavigator.tsx / Login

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

**requirement id:** REQ-NAV-ANDROID-76BE7A3A3AF6

**source reference:** ../supplify-mobile/src/navigation/PublicShopNavigator.tsx:54

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for PublicShopNavigator.tsx / Login at ../supplify-mobile/src/navigation/PublicShopNavigator.tsx:54; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Login ({LoginScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-5C293DA215C6 — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / DeleteAccount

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

**requirement id:** REQ-NAV-ANDROID-6E8DFFE979F5

**source reference:** ../supplify-mobile/src/navigation/RestaurantNavigator.tsx:653

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / DeleteAccount at ../supplify-mobile/src/navigation/RestaurantNavigator.tsx:653; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to DeleteAccount ({DeleteAccountScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-43D658E499E6 — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** RootNavigator.tsx / Invitation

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

**requirement id:** REQ-NAV-ANDROID-AB498D4A7887

**source reference:** ../supplify-mobile/src/navigation/RootNavigator.tsx:62

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RootNavigator.tsx / Invitation at ../supplify-mobile/src/navigation/RootNavigator.tsx:62; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Invitation ({InvitationScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-0B4749BEE571 — Reach the declared native route and verify parameters, guards and Back

**module:** Auth & Onboarding

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / DeleteAccount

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

**requirement id:** REQ-NAV-ANDROID-830E16EF9C6F

**source reference:** ../supplify-mobile/src/navigation/SupplierNavigator.tsx:538

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / DeleteAccount at ../supplify-mobile/src/navigation/SupplierNavigator.tsx:538; install the recorded Android build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to DeleteAccount ({DeleteAccountScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-50906F13D836 — Render screen on this operating system and exercise navigation

**module:** Auth & Onboarding

**submodule:** Screen interaction

**feature:** DeleteAccountScreen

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

**requirement id:** REQ-ANDROID-6BF821F9B410

**source reference:** ../supplify-mobile/src/features/settings/DeleteAccountScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded Android build, sign in as the authorized fixture actor and reach DeleteAccountScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-4B0C1310497E — Disconnect, background and kill/reopen during work

**module:** Auth & Onboarding

**submodule:** Native interruption

**feature:** DeleteAccountScreen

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

**requirement id:** REQ-ANDROID-6BF821F9B410

**source reference:** ../supplify-mobile/src/features/settings/DeleteAccountScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open DeleteAccountScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-A6563EE6C7E0 — Check Arabic, large text, safe areas and keyboard

**module:** Auth & Onboarding

**submodule:** Native visual and accessibility

**feature:** DeleteAccountScreen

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

**requirement id:** REQ-ANDROID-6BF821F9B410

**source reference:** ../supplify-mobile/src/features/settings/DeleteAccountScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render DeleteAccountScreen in English and Arabic with long names, empty data and large data on the actual Android runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-69A6523926EE — Render screen on this operating system and exercise navigation

**module:** Auth & Onboarding

**submodule:** Screen interaction

**feature:** InvitationScreen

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

**requirement id:** REQ-ANDROID-0E76203C3425

**source reference:** ../supplify-mobile/src/screens/InvitationScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded Android build, sign in as the authorized fixture actor and reach InvitationScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-AFCEC20A7037 — Disconnect, background and kill/reopen during work

**module:** Auth & Onboarding

**submodule:** Native interruption

**feature:** InvitationScreen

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

**requirement id:** REQ-ANDROID-0E76203C3425

**source reference:** ../supplify-mobile/src/screens/InvitationScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open InvitationScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-EB208C1D8DE1 — Check Arabic, large text, safe areas and keyboard

**module:** Auth & Onboarding

**submodule:** Native visual and accessibility

**feature:** InvitationScreen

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

**requirement id:** REQ-ANDROID-0E76203C3425

**source reference:** ../supplify-mobile/src/screens/InvitationScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render InvitationScreen in English and Arabic with long names, empty data and large data on the actual Android runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-835FF780EE57 — Render screen on this operating system and exercise navigation

**module:** Auth & Onboarding

**submodule:** Screen interaction

**feature:** LoginScreen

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

**requirement id:** REQ-ANDROID-09451323D801

**source reference:** ../supplify-mobile/src/screens/LoginScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded Android build, sign in as the authorized fixture actor and reach LoginScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-A28082BE9732 — Disconnect, background and kill/reopen during work

**module:** Auth & Onboarding

**submodule:** Native interruption

**feature:** LoginScreen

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

**requirement id:** REQ-ANDROID-09451323D801

**source reference:** ../supplify-mobile/src/screens/LoginScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open LoginScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-682FF6D03CE7 — Check Arabic, large text, safe areas and keyboard

**module:** Auth & Onboarding

**submodule:** Native visual and accessibility

**feature:** LoginScreen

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

**requirement id:** REQ-ANDROID-09451323D801

**source reference:** ../supplify-mobile/src/screens/LoginScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render LoginScreen in English and Arabic with long names, empty data and large data on the actual Android runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-C059205F28D0 — Render screen on this operating system and exercise navigation

**module:** Auth & Onboarding

**submodule:** Screen interaction

**feature:** PendingScreen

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

**requirement id:** REQ-ANDROID-D7417FD4FBB2

**source reference:** ../supplify-mobile/src/screens/PendingScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded Android build, sign in as the authorized fixture actor and reach PendingScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-6CD700BCFECD — Disconnect, background and kill/reopen during work

**module:** Auth & Onboarding

**submodule:** Native interruption

**feature:** PendingScreen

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

**requirement id:** REQ-ANDROID-D7417FD4FBB2

**source reference:** ../supplify-mobile/src/screens/PendingScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open PendingScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-A6C7E409473E — Check Arabic, large text, safe areas and keyboard

**module:** Auth & Onboarding

**submodule:** Native visual and accessibility

**feature:** PendingScreen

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

**requirement id:** REQ-ANDROID-D7417FD4FBB2

**source reference:** ../supplify-mobile/src/screens/PendingScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render PendingScreen in English and Arabic with long names, empty data and large data on the actual Android runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-431539A9FF6E — Open all supported states; validate, dismiss and restore focus

**module:** Auth & Onboarding

**submodule:** Overlay

**feature:** Sheet in ../supplify-mobile/src/features/restaurant/screens/reservations/ReservationBoard.tsx:358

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

**requirement id:** REQ-UI-BF83A25E81F9

**source reference:** ../supplify-mobile/src/features/restaurant/screens/reservations/ReservationBoard.tsx:358

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile/src/features/restaurant/screens/reservations/ReservationBoard.tsx:358; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
