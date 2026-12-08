# Cross-platform Growth & Promotions

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 25; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-0BAF61036F6F — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** consumer_reviews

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

**requirement id:** REQ-FLAG-2C64DBB1189F

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record consumer_reviews resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-6D8A9BEC468D — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** contract_pricing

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

**requirement id:** REQ-FLAG-52C84C140C45

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record contract_pricing resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-F16E5375E077 — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** featured_placement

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

**requirement id:** REQ-FLAG-7BA40873A982

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record featured_placement resolution across global, tenant and plan settings; groups: SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-F6501EA7B17B — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** loyalty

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

**requirement id:** REQ-FLAG-E931AAC0A6A7

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record loyalty resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-A2B7F2419DB7 — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** promotions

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

**requirement id:** REQ-FLAG-1A4E31EEBBD1

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record promotions resolution across global, tenant and plan settings; groups: SUPPLIER_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-9B70E8987992 — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** quote_requests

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

**requirement id:** REQ-FLAG-2CBA4D424A1A

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record quote_requests resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-DD8276BB294B — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** referral_landing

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

**requirement id:** REQ-FLAG-CBA0E2BDD617

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record referral_landing resolution across global, tenant and plan settings; groups: PLATFORM_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-E60A8906133F — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** supplier_deals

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

**requirement id:** REQ-FLAG-71291D50516C

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record supplier_deals resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-D99CA7819D20 — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** supplier_deals_redeem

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

**requirement id:** REQ-FLAG-BAABEEE1DAB7

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record supplier_deals_redeem resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-2F20401E5FF7 — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** supplier_growth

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

**requirement id:** REQ-FLAG-FFBE98FEE2C4

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record supplier_growth resolution across global, tenant and plan settings; groups: SUPPLIER_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-E05333C85430 — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** supplier_reviews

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

**requirement id:** REQ-FLAG-2119B5F7F240

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record supplier_reviews resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-4FE64FEB9CB0 — Enforce enabled/disabled feature independently from role

**module:** Growth & Promotions

**submodule:** Feature entitlement

**feature:** supplier_reviews_read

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

**requirement id:** REQ-FLAG-52754D549531

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record supplier_reviews_read resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-69DB7168AB9F — Expiry, timezone, coupon limits and stacking

**module:** Growth & Promotions

**submodule:** Promotion eligibility

**feature:** Expiry, timezone, coupon limits and stacking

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

**requirement id:** REQ-FLOW-70ECF32FA8B9

**source reference:** docs/features/deals-and-promotions.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Create fixture deals spanning midnight/expiry, minimum spend, product eligibility, usage limits and concurrent redemption; combine contract pricing and loyalty according to documented policy.
   Expected: Eligibility, usage counts, discount precedence and totals follow documented policy consistently across clients.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-C8DB44F878C4 — Quote visibility, approval and contract price precedence

**module:** Growth & Promotions

**submodule:** Quotes and contracts

**feature:** Quote visibility, approval and contract price precedence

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

**requirement id:** REQ-FLOW-5E60B659C1A7

**source reference:** docs/features/quote-requests.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Request a quote for multiple suppliers; respond as intended/foreign supplier; expire/accept twice and order before/after contract validity boundaries.
   Expected: Only invited counterparties see/act on their quote; accepted contract and price validity are tenant-scoped and deterministic.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-D44A4E90B8B4 — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** consumer-loyalty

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

**requirement id:** REQ-DOC-FB386C03751C

**source reference:** docs/features/consumer-loyalty.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/consumer-loyalty.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-D481650B5F16 — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** contract-pricing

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

**requirement id:** REQ-DOC-EE0E1A2E4A9F

**source reference:** docs/features/contract-pricing.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/contract-pricing.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-DC398A4416CA — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** deals-and-promotions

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

**requirement id:** REQ-DOC-79BA8B972363

**source reference:** docs/features/deals-and-promotions.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/deals-and-promotions.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-A9188F20079F — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** quote-requests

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

**requirement id:** REQ-DOC-B29A5B8C9746

**source reference:** docs/features/quote-requests.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/quote-requests.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-A44CA5F330BB — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** restaurant-reviews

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

**requirement id:** REQ-DOC-586F6CFE1A69

**source reference:** docs/features/restaurant-reviews.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/restaurant-reviews.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-3CC840E61D42 — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** store-wide-deal-badges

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

**requirement id:** REQ-DOC-158C7515AA0A

**source reference:** docs/features/store-wide-deal-badges.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/store-wide-deal-badges.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-3385E5402460 — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** supplier-customer-growth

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

**requirement id:** REQ-DOC-0F6F63A5E721

**source reference:** docs/features/supplier-customer-growth.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/supplier-customer-growth.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-9301C3759A62 — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** supplier-loyalty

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

**requirement id:** REQ-DOC-E890224AA4F8

**source reference:** docs/features/supplier-loyalty.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/supplier-loyalty.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-88B36AB6B512 — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** supplier-reviews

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

**requirement id:** REQ-DOC-67340CD8A4F3

**source reference:** docs/features/supplier-reviews.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/supplier-reviews.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-8AAAAB1185B3 — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** waitlist-auto-promotion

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

**requirement id:** REQ-DOC-1F710E05ACFA

**source reference:** docs/features/waitlist-auto-promotion.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/waitlist-auto-promotion.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-37B2BD84DA7A — Reconcile documented invariants with actual client/API workflow

**module:** Growth & Promotions

**submodule:** Documented business requirements

**feature:** IPAD_WEB_REVIEW_2026-11-13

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

**requirement id:** REQ-DOC-3EF6BB654B60

**source reference:** docs/operations/IPAD_WEB_REVIEW_2026-11-13.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/operations/IPAD_WEB_REVIEW_2026-11-13.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.
