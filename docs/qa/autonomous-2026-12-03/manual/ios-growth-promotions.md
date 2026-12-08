# iOS Growth & Promotions

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 59; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-633017FCCAEF — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / Deals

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

**requirement id:** REQ-NAV-IOS-F47A03A2E13E

**source reference:** ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:688

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / Deals at ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:688; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Deals ({FeatureDeals}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-F7076D2A9DD2 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / ConsumerLoyalty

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

**requirement id:** REQ-NAV-IOS-F002DB7DE7DC

**source reference:** ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:720

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / ConsumerLoyalty at ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:720; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to ConsumerLoyalty ({DefaultOnConsumerLoyalty}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-3DE063BCEA94 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / QuoteRequests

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

**requirement id:** REQ-NAV-IOS-DAA3D39BDEC4

**source reference:** ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:776

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / QuoteRequests at ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:776; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to QuoteRequests ({DefaultOnQuoteRequests}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-CDEAC8760A47 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / CreateQuoteRequest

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

**requirement id:** REQ-NAV-IOS-1388865B61CC

**source reference:** ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:780

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / CreateQuoteRequest at ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:780; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to CreateQuoteRequest ({DefaultOnCreateQuoteRequest}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-CC933DF9B4F0 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** RestaurantNavigator.tsx / QuoteRequestDetail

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

**requirement id:** REQ-NAV-IOS-D880D1549520

**source reference:** ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:787

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for RestaurantNavigator.tsx / QuoteRequestDetail at ../supplify-mobile-ios/src/navigation/RestaurantNavigator.tsx:787; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to QuoteRequestDetail ({DefaultOnQuoteRequestDetail}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-D8B2C27BE7C1 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / QuoteInbox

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

**requirement id:** REQ-NAV-IOS-ECD5F5AC65B7

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:597

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / QuoteInbox at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:597; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to QuoteInbox ({DefaultOnQuoteInbox}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-278BA4F61C7D — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / QuoteResponse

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

**requirement id:** REQ-NAV-IOS-0084EFFDE402

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:600

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / QuoteResponse at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:600; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to QuoteResponse ({DefaultOnQuoteResponse}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-94BA7A0553DD — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / Promotions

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

**requirement id:** REQ-NAV-IOS-E42CB384B60A

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:603

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / Promotions at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:603; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to Promotions ({FeaturePromotions}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-3CEBDA78B12F — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / CreateDeal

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

**requirement id:** REQ-NAV-IOS-34DED27AD6FD

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:610

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / CreateDeal at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:610; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to CreateDeal ({FeatureCreateDeal}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-C1AAD2CD3C35 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / DealAnalytics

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

**requirement id:** REQ-NAV-IOS-1C2F090B9312

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:617

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / DealAnalytics at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:617; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to DealAnalytics ({FeatureDealAnalytics}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-C8D2E611FFAE — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / FeaturedPlacement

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

**requirement id:** REQ-NAV-IOS-29F21460C3C5

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:624

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / FeaturedPlacement at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:624; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to FeaturedPlacement ({FeatureFeatured}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-73D8ECDD1DF3 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / ContractPricing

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

**requirement id:** REQ-NAV-IOS-7CE7BB876764

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:645

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / ContractPricing at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:645; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to ContractPricing ({DefaultOnContractPricing}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-12E04FF168A8 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / SupplierLoyalty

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

**requirement id:** REQ-NAV-IOS-1CAC833CBF41

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:673

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / SupplierLoyalty at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:673; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to SupplierLoyalty ({DefaultOnSupplierLoyalty}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-97EE9F275B46 — Reach the declared native route and verify parameters, guards and Back

**module:** Growth & Promotions

**submodule:** Native navigation registration

**feature:** SupplierNavigator.tsx / CustomerGrowth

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

**requirement id:** REQ-NAV-IOS-625DF5A023BD

**source reference:** ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:680

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the allowed entry point for SupplierNavigator.tsx / CustomerGrowth at ../supplify-mobile-ios/src/navigation/SupplierNavigator.tsx:680; install the recorded iOS build and select the corresponding authorized fixture actor/workspace.
   Expected: The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass.

2. Navigate to CustomerGrowth ({FeatureCustomerGrowth}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.
   Expected: The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded.

3. Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.
   Expected: A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.

## QA-5108EDDA6C7E — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** ConsumerLoyaltyScreen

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

**requirement id:** REQ-IOS-6DA6A72E8350

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerLoyaltyScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach ConsumerLoyaltyScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-4F0196DA3886 — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** ConsumerLoyaltyScreen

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

**requirement id:** REQ-IOS-6DA6A72E8350

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerLoyaltyScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open ConsumerLoyaltyScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-A222488BA3AC — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** ConsumerLoyaltyScreen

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

**requirement id:** REQ-IOS-6DA6A72E8350

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/ConsumerLoyaltyScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render ConsumerLoyaltyScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-644A37552380 — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** CreateQuoteRequestScreen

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

**requirement id:** REQ-IOS-EA718038771D

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/CreateQuoteRequestScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach CreateQuoteRequestScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-B94E3957FB8E — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** CreateQuoteRequestScreen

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

**requirement id:** REQ-IOS-EA718038771D

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/CreateQuoteRequestScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open CreateQuoteRequestScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-E6D524A339BE — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** CreateQuoteRequestScreen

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

**requirement id:** REQ-IOS-EA718038771D

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/CreateQuoteRequestScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render CreateQuoteRequestScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-B01CEFE0356D — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** DealsScreen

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

**requirement id:** REQ-IOS-F4C2DAEE1EDB

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/DealsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach DealsScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-8FCCBE7AC9DB — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** DealsScreen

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

**requirement id:** REQ-IOS-F4C2DAEE1EDB

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/DealsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open DealsScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-C81F2D5E5274 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** DealsScreen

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

**requirement id:** REQ-IOS-F4C2DAEE1EDB

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/DealsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render DealsScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-BE0DE958F036 — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** QuoteRequestDetailScreen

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

**requirement id:** REQ-IOS-8F087AC02C9D

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/QuoteRequestDetailScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach QuoteRequestDetailScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-799FB9C4F574 — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** QuoteRequestDetailScreen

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

**requirement id:** REQ-IOS-8F087AC02C9D

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/QuoteRequestDetailScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open QuoteRequestDetailScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-CD5927702137 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** QuoteRequestDetailScreen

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

**requirement id:** REQ-IOS-8F087AC02C9D

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/QuoteRequestDetailScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render QuoteRequestDetailScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-7BE1E59A2771 — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** QuoteRequestsScreen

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

**requirement id:** REQ-IOS-19BF8DC4E55F

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/QuoteRequestsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach QuoteRequestsScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-E5923689A863 — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** QuoteRequestsScreen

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

**requirement id:** REQ-IOS-19BF8DC4E55F

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/QuoteRequestsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open QuoteRequestsScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-C8BA750DBA15 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** QuoteRequestsScreen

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

**requirement id:** REQ-IOS-19BF8DC4E55F

**source reference:** ../supplify-mobile-ios/src/features/restaurant/screens/QuoteRequestsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render QuoteRequestsScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-80230FA4F001 — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** ContractPricingScreen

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

**requirement id:** REQ-IOS-F379AC6C4503

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach ContractPricingScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-DD229D0ADD7A — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** ContractPricingScreen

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

**requirement id:** REQ-IOS-F379AC6C4503

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open ContractPricingScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-7AD98A81E2CA — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** ContractPricingScreen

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

**requirement id:** REQ-IOS-F379AC6C4503

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render ContractPricingScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-7ECB67938131 — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** CreateDealScreen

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

**requirement id:** REQ-IOS-F77DDB52CB2D

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/CreateDealScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach CreateDealScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-4668E5E36EC5 — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** CreateDealScreen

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

**requirement id:** REQ-IOS-F77DDB52CB2D

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/CreateDealScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open CreateDealScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-AB1BC1E649E9 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** CreateDealScreen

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

**requirement id:** REQ-IOS-F77DDB52CB2D

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/CreateDealScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render CreateDealScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-5222EAB94D4A — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** CustomerGrowthScreen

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

**requirement id:** REQ-IOS-BD91BB3B5FE6

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/CustomerGrowthScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach CustomerGrowthScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-C11BFE1D6072 — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** CustomerGrowthScreen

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

**requirement id:** REQ-IOS-BD91BB3B5FE6

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/CustomerGrowthScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open CustomerGrowthScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-849A359B1D8D — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** CustomerGrowthScreen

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

**requirement id:** REQ-IOS-BD91BB3B5FE6

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/CustomerGrowthScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render CustomerGrowthScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-AEC1C47950AE — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** DealAnalyticsScreen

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

**requirement id:** REQ-IOS-88F5A044EF63

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/DealAnalyticsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach DealAnalyticsScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-E1B8F956E3AF — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** DealAnalyticsScreen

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

**requirement id:** REQ-IOS-88F5A044EF63

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/DealAnalyticsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open DealAnalyticsScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-65DE75315411 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** DealAnalyticsScreen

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

**requirement id:** REQ-IOS-88F5A044EF63

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/DealAnalyticsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render DealAnalyticsScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-9866D7A843BA — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** FeaturedPlacementScreen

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

**requirement id:** REQ-IOS-66D9D4D825CF

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/FeaturedPlacementScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach FeaturedPlacementScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-72FAA8B8F1E2 — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** FeaturedPlacementScreen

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

**requirement id:** REQ-IOS-66D9D4D825CF

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/FeaturedPlacementScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open FeaturedPlacementScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-0C4A41CD9224 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** FeaturedPlacementScreen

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

**requirement id:** REQ-IOS-66D9D4D825CF

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/FeaturedPlacementScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render FeaturedPlacementScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-7C59F0E617EF — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** QuoteInboxScreen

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

**requirement id:** REQ-IOS-7293A2E87937

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/QuoteInboxScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach QuoteInboxScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-384BBDAB5C05 — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** QuoteInboxScreen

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

**requirement id:** REQ-IOS-7293A2E87937

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/QuoteInboxScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open QuoteInboxScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-7D00D44DAD80 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** QuoteInboxScreen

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

**requirement id:** REQ-IOS-7293A2E87937

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/QuoteInboxScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render QuoteInboxScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-8BA3FD518F84 — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** SupplierLoyaltyScreen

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

**requirement id:** REQ-IOS-7E9B1BF6AF1D

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierLoyaltyScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach SupplierLoyaltyScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-B144652BBD00 — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** SupplierLoyaltyScreen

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

**requirement id:** REQ-IOS-7E9B1BF6AF1D

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierLoyaltyScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open SupplierLoyaltyScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-285883CBD811 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** SupplierLoyaltyScreen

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

**requirement id:** REQ-IOS-7E9B1BF6AF1D

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierLoyaltyScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render SupplierLoyaltyScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-4395E36761D6 — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** SupplierPromotionsScreen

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

**requirement id:** REQ-IOS-5B4CDD6EC954

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierPromotionsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach SupplierPromotionsScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-07E401D3E47E — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** SupplierPromotionsScreen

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

**requirement id:** REQ-IOS-5B4CDD6EC954

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierPromotionsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open SupplierPromotionsScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-6BD01AA089B0 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** SupplierPromotionsScreen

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

**requirement id:** REQ-IOS-5B4CDD6EC954

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierPromotionsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render SupplierPromotionsScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-339F4BB704EF — Render screen on this operating system and exercise navigation

**module:** Growth & Promotions

**submodule:** Screen interaction

**feature:** SupplierQuoteResponseScreen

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

**requirement id:** REQ-IOS-BCFC1EE54B61

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierQuoteResponseScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach SupplierQuoteResponseScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-C57CC46E25CA — Disconnect, background and kill/reopen during work

**module:** Growth & Promotions

**submodule:** Native interruption

**feature:** SupplierQuoteResponseScreen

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

**requirement id:** REQ-IOS-BCFC1EE54B61

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierQuoteResponseScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open SupplierQuoteResponseScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-9E43224DB1E6 — Check Arabic, large text, safe areas and keyboard

**module:** Growth & Promotions

**submodule:** Native visual and accessibility

**feature:** SupplierQuoteResponseScreen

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

**requirement id:** REQ-IOS-BCFC1EE54B61

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/SupplierQuoteResponseScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render SupplierQuoteResponseScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-B3DC179529C2 — Open all supported states; validate, dismiss and restore focus

**module:** Growth & Promotions

**submodule:** Overlay

**feature:** Modal in ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx:283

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

**requirement id:** REQ-UI-D9D84EDDECC0

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx:283

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx:283; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-65403CE1EDBD — Open all supported states; validate, dismiss and restore focus

**module:** Growth & Promotions

**submodule:** Overlay

**feature:** Modal in ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx:354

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

**requirement id:** REQ-UI-FADCB0D83657

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx:354

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/features/supplier/screens/ContractPricingScreen.tsx:354; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-2032BAB75621 — Open all supported states; validate, dismiss and restore focus

**module:** Growth & Promotions

**submodule:** Overlay

**feature:** Sheet in ../supplify-mobile-ios/src/features/supplier/screens/CreateDealScreen.tsx:459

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

**requirement id:** REQ-UI-BB334E888994

**source reference:** ../supplify-mobile-ios/src/features/supplier/screens/CreateDealScreen.tsx:459

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/features/supplier/screens/CreateDealScreen.tsx:459; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
