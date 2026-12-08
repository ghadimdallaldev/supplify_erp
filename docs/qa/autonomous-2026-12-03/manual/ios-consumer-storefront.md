# iOS Consumer Storefront

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 21; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-2DA78EE98EEE — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** ConsumerNavigator.tsx / Discover

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-04FF90DE79A9

**source reference:** ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:73

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for ConsumerNavigator.tsx / Discover at ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:73; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Discover ({DiscoverGate}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-511CF1D5D455 — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** ConsumerNavigator.tsx / Notifications

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-E3B8D045FD1D

**source reference:** ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:78

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for ConsumerNavigator.tsx / Notifications at ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:78; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Notifications ({ConsumerNotificationsScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-B57CC1E03A99 — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** ConsumerNavigator.tsx / Account

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-0BE819EF5BE6

**source reference:** ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:83

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for ConsumerNavigator.tsx / Account at ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:83; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Account ({ConsumerAccountScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-9783FC1E8E5E — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** ConsumerNavigator.tsx / Tabs

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-67749AFF3069

**source reference:** ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:95

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for ConsumerNavigator.tsx / Tabs at ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:95; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Tabs ({ConsumerTabsScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-7775C6D324DD — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** ConsumerNavigator.tsx / Storefront

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-7301A0140513

**source reference:** ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:102

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for ConsumerNavigator.tsx / Storefront at ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:102; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Storefront ({PublicStorefrontScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-7652AE9640CD — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** ConsumerNavigator.tsx / Receipt

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-3F58ABF3E161

**source reference:** ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:109

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for ConsumerNavigator.tsx / Receipt at ../supplify-mobile-ios/src/navigation/ConsumerNavigator.tsx:109; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Receipt ({PublicReceiptScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-FDDC3F73EFFD — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** PublicShopNavigator.tsx / Discover

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-56D042181069

**source reference:** ../supplify-mobile-ios/src/navigation/PublicShopNavigator.tsx:36

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for PublicShopNavigator.tsx / Discover at ../supplify-mobile-ios/src/navigation/PublicShopNavigator.tsx:36; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Discover ({PublicDiscoveryScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-65B13FB57B39 — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** PublicShopNavigator.tsx / Storefront

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-379B63228AB2

**source reference:** ../supplify-mobile-ios/src/navigation/PublicShopNavigator.tsx:41

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for PublicShopNavigator.tsx / Storefront at ../supplify-mobile-ios/src/navigation/PublicShopNavigator.tsx:41; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Storefront ({PublicStorefrontScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-C8544AE2FD61 — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** PublicShopNavigator.tsx / Receipt

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-FF420F1DCD55

**source reference:** ../supplify-mobile-ios/src/navigation/PublicShopNavigator.tsx:48

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for PublicShopNavigator.tsx / Receipt at ../supplify-mobile-ios/src/navigation/PublicShopNavigator.tsx:48; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Receipt ({PublicReceiptScreen}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-BE9E45B79636 — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / Shop

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-5A58B19C4EF6

**source reference:** ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:518

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / Shop at ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:518; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Shop ({DefaultOnShop}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-DBD57C673903 — Reach the declared native route and verify parameters, guards and Back

**module:** Consumer Storefront

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / ConsumerMenu

**application platform:** iOS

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

**requirement id:** REQ-NAV-IOS-E0A4473AA072

**source reference:** ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:704

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / ConsumerMenu at ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:704; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to ConsumerMenu ({DefaultOnConsumerMenu}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-C0776A97CAE7 — Render screen on this operating system and exercise navigation

**module:** Consumer Storefront

**submodule:** Screen interaction

**feature:** SupplierPublicSalesScreen

**application platform:** iOS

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

**requirement id:** REQ-IOS-EA7C651CE9E6

**source reference:** ../supplify-mobile-ios/src/features/publicShop/SupplierPublicSalesScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach SupplierPublicSalesScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-E8C3AA58AEA4 — Disconnect, background and kill/reopen during work

**module:** Consumer Storefront

**submodule:** Native interruption

**feature:** SupplierPublicSalesScreen

**application platform:** iOS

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

**requirement id:** REQ-IOS-EA7C651CE9E6

**source reference:** ../supplify-mobile-ios/src/features/publicShop/SupplierPublicSalesScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open SupplierPublicSalesScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-0D85079B83DE — Check Arabic, large text, safe areas and keyboard

**module:** Consumer Storefront

**submodule:** Native visual and accessibility

**feature:** SupplierPublicSalesScreen

**application platform:** iOS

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

**requirement id:** REQ-IOS-EA7C651CE9E6

**source reference:** ../supplify-mobile-ios/src/features/publicShop/SupplierPublicSalesScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render SupplierPublicSalesScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-002B490EC73F — Render screen on this operating system and exercise navigation

**module:** Consumer Storefront

**submodule:** Screen interaction

**feature:** ConsumerMenuScreen

**application platform:** iOS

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

**requirement id:** REQ-IOS-55C16017AC16

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach ConsumerMenuScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-FAC2D1EE8FED — Disconnect, background and kill/reopen during work

**module:** Consumer Storefront

**submodule:** Native interruption

**feature:** ConsumerMenuScreen

**application platform:** iOS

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

**requirement id:** REQ-IOS-55C16017AC16

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open ConsumerMenuScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-4A9B4F7087F0 — Check Arabic, large text, safe areas and keyboard

**module:** Consumer Storefront

**submodule:** Native visual and accessibility

**feature:** ConsumerMenuScreen

**application platform:** iOS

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

**requirement id:** REQ-IOS-55C16017AC16

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render ConsumerMenuScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-EA25BF130015 — Open all supported states; validate, dismiss and restore focus

**module:** Consumer Storefront

**submodule:** Overlay

**feature:** ProductDetailSheet in ../supplify-mobile-ios/src/features/publicShop/BrowseScreens.tsx:297

**application platform:** iOS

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

**requirement id:** REQ-UI-E01EA581DA98

**source reference:** ../supplify-mobile-ios/src/features/publicShop/BrowseScreens.tsx:297

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/features/publicShop/BrowseScreens.tsx:297; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-3F8643EB14E6 — Open all supported states; validate, dismiss and restore focus

**module:** Consumer Storefront

**submodule:** Overlay

**feature:** DesignSheet in ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:274

**application platform:** iOS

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

**requirement id:** REQ-UI-A8893794CEDC

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:274

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:274; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-712F3264438D — Open all supported states; validate, dismiss and restore focus

**module:** Consumer Storefront

**submodule:** Overlay

**feature:** DesignSheet in ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:288

**application platform:** iOS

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

**requirement id:** REQ-UI-704FB548623A

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:288

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:288; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-62CD150D60F6 — Open all supported states; validate, dismiss and restore focus

**module:** Consumer Storefront

**submodule:** Overlay

**feature:** DesignSheet in ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:320

**application platform:** iOS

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

**requirement id:** REQ-UI-A06EA9E335BD

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:320

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerMenuScreen.tsx:320; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
