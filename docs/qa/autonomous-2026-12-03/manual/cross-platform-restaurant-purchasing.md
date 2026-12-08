# Cross-platform Restaurant Purchasing

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 34; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-7E4CBBD12C0A — Enforce enabled/disabled feature independently from role

**module:** Restaurant Purchasing

**submodule:** Feature entitlement

**feature:** order_amendments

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

**requirement id:** REQ-FLAG-C4127A624B36

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record order_amendments resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS, SUPPLIER_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-895C4EA4D9CE — Enforce enabled/disabled feature independently from role

**module:** Restaurant Purchasing

**submodule:** Feature entitlement

**feature:** order_calendar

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

**requirement id:** REQ-FLAG-7B486FA379DE

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record order_calendar resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS, SUPPLIER_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-E998CDDE1B86 — Enforce enabled/disabled feature independently from role

**module:** Restaurant Purchasing

**submodule:** Feature entitlement

**feature:** order_management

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

**requirement id:** REQ-FLAG-2F07B0D3B10D

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record order_management resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-DD7D5BDF5043 — Enforce enabled/disabled feature independently from role

**module:** Restaurant Purchasing

**submodule:** Feature entitlement

**feature:** order_reminders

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

**requirement id:** REQ-FLAG-F4CD01E602D9

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record order_reminders resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-3BED0D23124F — Enforce enabled/disabled feature independently from role

**module:** Restaurant Purchasing

**submodule:** Feature entitlement

**feature:** ordering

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

**requirement id:** REQ-FLAG-EEE949668040

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record ordering resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-25524B87E797 — Enforce enabled/disabled feature independently from role

**module:** Restaurant Purchasing

**submodule:** Feature entitlement

**feature:** quick_lists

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

**requirement id:** REQ-FLAG-BC61FCF6C27E

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record quick_lists resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS, SUPPLIER_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-8A86D4A627DB — Enforce enabled/disabled feature independently from role

**module:** Restaurant Purchasing

**submodule:** Feature entitlement

**feature:** receiving_quality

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

**requirement id:** REQ-FLAG-2D0C36527275

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record receiving_quality resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-F8E5F36AB890 — Enforce enabled/disabled feature independently from role

**module:** Restaurant Purchasing

**submodule:** Feature entitlement

**feature:** whatsapp_ordering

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

**requirement id:** REQ-FLAG-A0B9420EB96D

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record whatsapp_ordering resolution across global, tenant and plan settings; groups: PLATFORM_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-50B5393CFFB4 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** RESTAURANT: DRAFT → PLACED

**application platform:** Cross-platform

**user role:** RESTAURANT

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-C0105DD9F8AC

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in DRAFT with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As RESTAURANT, transition to PLACED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-49C50B3F08A4 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** RESTAURANT: DRAFT → CANCELLED

**application platform:** Cross-platform

**user role:** RESTAURANT

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-EB76F8092DC3

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in DRAFT with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As RESTAURANT, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-9BA0DB18BD18 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** RESTAURANT: PLACED → CANCELLED

**application platform:** Cross-platform

**user role:** RESTAURANT

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-E737F79910F0

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in PLACED with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As RESTAURANT, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-7855C7DF66B2 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** RESTAURANT: ACKNOWLEDGED → CANCELLED

**application platform:** Cross-platform

**user role:** RESTAURANT

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-4CE29CE4F661

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in ACKNOWLEDGED with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As RESTAURANT, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-1958E216FA6D — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** RESTAURANT: PROCESSING → CANCELLED

**application platform:** Cross-platform

**user role:** RESTAURANT

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-8DF8C836629B

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in PROCESSING with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As RESTAURANT, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-D4B2FB219ED6 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: DRAFT → PLACED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-C9B5C6732373

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in DRAFT with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to PLACED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-52267C09AF05 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: DRAFT → CANCELLED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-A34FDDC9D84B

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in DRAFT with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-68826EADB66C — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: PLACED → ACKNOWLEDGED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-2A26251720A1

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in PLACED with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to ACKNOWLEDGED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-DBFAE8D11383 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: PLACED → CANCELLED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-18B8CD3E79AB

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in PLACED with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-021A47ED25D0 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: ACKNOWLEDGED → PROCESSING

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-27C0D0C984DA

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in ACKNOWLEDGED with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to PROCESSING once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-E50A71410F3B — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: ACKNOWLEDGED → CANCELLED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-5325A894B09D

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in ACKNOWLEDGED with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-7AE584504327 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: PROCESSING → SHIPPED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-F8B1EE146EF8

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in PROCESSING with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to SHIPPED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-8E2B98724283 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: PROCESSING → CANCELLED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-1AB74AD1C79D

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in PROCESSING with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-A9566DDB8FD3 — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: SHIPPED → DELIVERED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-54CE2845ACCA

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in SHIPPED with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to DELIVERED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-3D0782032DBC — Execute forward transition and verify dependent invariants

**module:** Restaurant Purchasing

**submodule:** Order state machine

**feature:** SUPPLIER: SHIPPED → CANCELLED

**application platform:** Cross-platform

**user role:** SUPPLIER

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** State transition / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-STATE-003181FA96CA

**source reference:** apps/api/src/lib/order-status-transitions.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Create an order in SHIPPED with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.
   Expected: Starting state and transition prerequisites satisfy the documented business rules.

2. As SUPPLIER, transition to CANCELLED once; observe supplier/restaurant/driver screens, API and database.
   Expected: The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold.

3. Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.
   Expected: Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.

## QA-EA87B1D6D580 — Restaurant mobile → supplier web → driver → restaurant receiving

**module:** Restaurant Purchasing

**submodule:** Cross-application lifecycle

**feature:** Restaurant mobile → supplier web → driver → restaurant receiving

**application platform:** Cross-platform

**user role:** Fixture roles specified by the scenario

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** End-to-end / exploratory / integrity

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Mixed — deterministic API/device automation plus exploratory review

**regression status:** NOT RUN

**requirement id:** REQ-FLOW-55B649F49A7F

**source reference:** docs/architecture/order-fulfillment-routing.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Create an order from restaurant mobile; acknowledge in supplier ERP; reserve/allocate stock; assign a fixture driver; complete all delivery legs with proof; receive in restaurant app; inspect every affected client and report.
   Expected: One coherent lifecycle synchronizes status, price/tax/totals, warehouse stock, driver access, receipts, invoices and notifications across applications.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-A1B8B53E2D94 — Cancel at every supported pre/post-allocation stage

**module:** Restaurant Purchasing

**submodule:** Cancellation and rejection

**feature:** Cancel at every supported pre/post-allocation stage

**application platform:** Cross-platform

**user role:** Fixture roles specified by the scenario

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** End-to-end / exploratory / integrity

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Mixed — deterministic API/device automation plus exploratory review

**regression status:** NOT RUN

**requirement id:** REQ-FLOW-43D0C791B1A0

**source reference:** docs/features/ordering-decline.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Create fixture orders in every cancellable state; cancel/decline before and after warehouse reservation and driver planning; retry duplicate cancellation and concurrent fulfillment.
   Expected: Only supported transitions succeed; reservations/routes release exactly once and invoices/payments follow documented cancellation rules.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-32E84D5E77DF — Concurrent amendment approvals and stale line prices

**module:** Restaurant Purchasing

**submodule:** Amendments

**feature:** Concurrent amendment approvals and stale line prices

**application platform:** Cross-platform

**user role:** Fixture roles specified by the scenario

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** End-to-end / exploratory / integrity

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Mixed — deterministic API/device automation plus exploratory review

**regression status:** NOT RUN

**requirement id:** REQ-FLOW-593EFED5B35B

**source reference:** docs/features/ordering-amendments.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Propose quantity/product changes after order placement; approve/reject from supplier; race stale previews, branch changes and stock depletion; repeat accepted request.
   Expected: Documented approval, pricing, stock and stale-version checks hold; only one consistent approved order is persisted.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-5372A5E38BA4 — Partial, excess, damaged, duplicate and disputed receiving

**module:** Restaurant Purchasing

**submodule:** Receiving

**feature:** Partial, excess, damaged, duplicate and disputed receiving

**application platform:** Cross-platform

**user role:** Fixture roles specified by the scenario

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** End-to-end / exploratory / integrity

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Mixed — deterministic API/device automation plus exploratory review

**regression status:** NOT RUN

**requirement id:** REQ-FLOW-CF60D9993161

**source reference:** docs/features/receiving.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Receive a delivered order partially, then the balance; attempt excess/negative quantities, duplicate submission, wrong branch and receipt after dispute/cancellation.
   Expected: Supported receipt states, quantity caps, stock movements and discrepancy records are accurate and applied once.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-D1A2C5B57725 — Quick-list reuse with discontinued items and changed prices

**module:** Restaurant Purchasing

**submodule:** Quick lists and scheduling

**feature:** Quick-list reuse with discontinued items and changed prices

**application platform:** Cross-platform

**user role:** Fixture roles specified by the scenario

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** End-to-end / exploratory / integrity

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Mixed — deterministic API/device automation plus exploratory review

**regression status:** NOT RUN

**requirement id:** REQ-FLOW-BF5AA6F52C9E

**source reference:** docs/features/ai-quick-lists.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Create and reorder a list; deactivate a supplier/product, change price/pack/minimum quantity and branch; inspect scheduled/recurring affordances and execute only supported workflow.
   Expected: Unavailable/changed lines are disclosed, quantities are validated and no unsupported recurring behavior is invented.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-4D833507F3B0 — Reconcile documented invariants with actual client/API workflow

**module:** Restaurant Purchasing

**submodule:** Documented business requirements

**feature:** ai-quick-lists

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

**requirement id:** REQ-DOC-5DB90F3ADD43

**source reference:** docs/features/ai-quick-lists.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/ai-quick-lists.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-F970BB124FC3 — Reconcile documented invariants with actual client/API workflow

**module:** Restaurant Purchasing

**submodule:** Documented business requirements

**feature:** consumer-ordering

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

**requirement id:** REQ-DOC-91E1FF6777AE

**source reference:** docs/features/consumer-ordering.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/consumer-ordering.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-7D6802F6465A — Reconcile documented invariants with actual client/API workflow

**module:** Restaurant Purchasing

**submodule:** Documented business requirements

**feature:** ordering-amendments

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

**requirement id:** REQ-DOC-0F30AAC680A7

**source reference:** docs/features/ordering-amendments.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/ordering-amendments.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-CDDCC27DDD25 — Reconcile documented invariants with actual client/API workflow

**module:** Restaurant Purchasing

**submodule:** Documented business requirements

**feature:** ordering-decline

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

**requirement id:** REQ-DOC-AE5C493FFB1F

**source reference:** docs/features/ordering-decline.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/ordering-decline.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-7DEDD2D1A1F8 — Reconcile documented invariants with actual client/API workflow

**module:** Restaurant Purchasing

**submodule:** Documented business requirements

**feature:** ordering-reliability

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

**requirement id:** REQ-DOC-267E38114173

**source reference:** docs/features/ordering-reliability.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/ordering-reliability.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-DB5D3F534770 — Reconcile documented invariants with actual client/API workflow

**module:** Restaurant Purchasing

**submodule:** Documented business requirements

**feature:** receiving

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

**requirement id:** REQ-DOC-3A32647F0EB0

**source reference:** docs/features/receiving.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/receiving.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.
