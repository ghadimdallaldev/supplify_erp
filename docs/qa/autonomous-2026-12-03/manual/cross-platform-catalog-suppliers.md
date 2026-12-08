# Cross-platform Catalog & Suppliers

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 15; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-DCFECF9D588E — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** catalog_import

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-82C4F76F9C63

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record catalog_import resolution across global, tenant and plan settings; groups: SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-2648406DDA44 — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** global_search

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-C29B257F31B0

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record global_search resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-66C673327A61 — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** price_comparison

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-659D48D25BB6

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record price_comparison resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-2320CDEA3E07 — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** product_catalog

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-4652D01CB91A

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record product_catalog resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-B4E2E29B2ABC — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** product_substitutes

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-46F0886B7241

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record product_substitutes resolution across global, tenant and plan settings; groups: SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-96A612E8A2F2 — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** restaurant_profile

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-641AE96E6BFD

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record restaurant_profile resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-D76F32E8EA24 — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** supplier_connections

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-6DADD0F6770F

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record supplier_connections resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-96B6B92F2D02 — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** supplier_directory

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-E6FAACB7F11F

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record supplier_directory resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-26D4951759CD — Enforce enabled/disabled feature independently from role

**module:** Catalog & Suppliers

**submodule:** Feature entitlement

**feature:** supplier_following

**application platform:** Cross-platform

**user role:** Tenant owner and least-privileged fixture member; isolated admin for platform switch

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** Subscription / feature / RBAC

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-FLAG-C0F78522847B

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record supplier_following resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-1AB6F26B7820 — Reconcile documented invariants with actual client/API workflow

**module:** Catalog & Suppliers

**submodule:** Documented business requirements

**feature:** bulk-product-image-import

**application platform:** Cross-platform

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Requirements / exploratory

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Review then split into deterministic cases

**regression status:** NOT RUN

**requirement id:** REQ-DOC-4A4132C979E1

**source reference:** docs/features/bulk-product-image-import.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/bulk-product-image-import.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-599DA1E6FB33 — Reconcile documented invariants with actual client/API workflow

**module:** Catalog & Suppliers

**submodule:** Documented business requirements

**feature:** product-favorites

**application platform:** Cross-platform

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Requirements / exploratory

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Review then split into deterministic cases

**regression status:** NOT RUN

**requirement id:** REQ-DOC-BC5003C70841

**source reference:** docs/features/product-favorites.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/product-favorites.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-B0D77B6E0007 — Reconcile documented invariants with actual client/API workflow

**module:** Catalog & Suppliers

**submodule:** Documented business requirements

**feature:** search-and-discovery

**application platform:** Cross-platform

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Requirements / exploratory

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Review then split into deterministic cases

**regression status:** NOT RUN

**requirement id:** REQ-DOC-912C12CF942C

**source reference:** docs/features/search-and-discovery.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/search-and-discovery.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-D352415B9A97 — Reconcile documented invariants with actual client/API workflow

**module:** Catalog & Suppliers

**submodule:** Documented business requirements

**feature:** supplier-follow

**application platform:** Cross-platform

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Requirements / exploratory

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Review then split into deterministic cases

**regression status:** NOT RUN

**requirement id:** REQ-DOC-54B5F64B9F67

**source reference:** docs/features/supplier-follow.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/supplier-follow.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-A36F8A9AC667 — Reconcile documented invariants with actual client/API workflow

**module:** Catalog & Suppliers

**submodule:** Documented business requirements

**feature:** supplier-ops

**application platform:** Cross-platform

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Requirements / exploratory

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Review then split into deterministic cases

**regression status:** NOT RUN

**requirement id:** REQ-DOC-BF6A5A64F0C8

**source reference:** docs/features/supplier-ops.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/supplier-ops.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-81F2D3BCA98E — Reconcile documented invariants with actual client/API workflow

**module:** Catalog & Suppliers

**submodule:** Documented business requirements

**feature:** production-readiness

**application platform:** Cross-platform

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Requirements / exploratory

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Review then split into deterministic cases

**regression status:** NOT RUN

**requirement id:** REQ-DOC-770C149874D8

**source reference:** docs/operations/production-readiness.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/operations/production-readiness.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.
