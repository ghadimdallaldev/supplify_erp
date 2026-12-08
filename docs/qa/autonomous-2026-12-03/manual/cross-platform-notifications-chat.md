# Cross-platform Notifications & Chat

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 10; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-7D9B93327020 — Enforce enabled/disabled feature independently from role

**module:** Notifications & Chat

**submodule:** Feature entitlement

**feature:** chat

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

**requirement id:** REQ-FLAG-31E06F7D89FE

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record chat resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS, SUPPLIER_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-C539E0F294A3 — Enforce enabled/disabled feature independently from role

**module:** Notifications & Chat

**submodule:** Feature entitlement

**feature:** notification_center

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

**requirement id:** REQ-FLAG-F9CA72ECAD7A

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record notification_center resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-3EDE311A34BF — Enforce enabled/disabled feature independently from role

**module:** Notifications & Chat

**submodule:** Feature entitlement

**feature:** notifications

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

**requirement id:** REQ-FLAG-8BB6922758AD

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record notifications resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS, SUPPLIER_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-9A86B9E180EF — Enforce enabled/disabled feature independently from role

**module:** Notifications & Chat

**submodule:** Feature entitlement

**feature:** push_notifications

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

**requirement id:** REQ-FLAG-7E51BF64E6AA

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record push_notifications resolution across global, tenant and plan settings; groups: RESTAURANT_FEATURE_KEYS, SUPPLIER_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-3EAA77A145E0 — Enforce enabled/disabled feature independently from role

**module:** Notifications & Chat

**submodule:** Feature entitlement

**feature:** stripe_webhooks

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

**requirement id:** REQ-FLAG-838C07A5C24F

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record stripe_webhooks resolution across global, tenant and plan settings; groups: PLATFORM_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-60BDF3DFC5C9 — Enforce enabled/disabled feature independently from role

**module:** Notifications & Chat

**submodule:** Feature entitlement

**feature:** web_push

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

**requirement id:** REQ-FLAG-E99E74C2E3A9

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record web_push resolution across global, tenant and plan settings; groups: PLATFORM_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-00736BEDC486 — Preferences, duplicate events, retries and deep links

**module:** Notifications & Chat

**submodule:** Delivery reliability

**feature:** Preferences, duplicate events, retries and deep links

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

**requirement id:** REQ-FLOW-CC0A9D0FA3AF

**source reference:** docs/features/notifications-and-alerts.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Disable a fixture preference, generate order events, fail/retry local delivery, replay one event and open in-app/push/email links on each supported client.
   Expected: Preferences, deduplication, unread counts and authorized deep-link destination remain consistent without real customer communication.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-55322F3E26AB — Role and branch changes invalidate socket access

**module:** Notifications & Chat

**submodule:** Realtime authorization

**feature:** Role and branch changes invalidate socket access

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

**requirement id:** REQ-FLOW-D49A80EACB7B

**source reference:** docs/architecture/access-control.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Join a fixture chat/tenant event channel; revoke membership or switch branch; attempt to join foreign rooms and replay stale channel subscriptions.
   Expected: Only current authorized participants receive events; revoked/foreign subscriptions cannot observe tenant updates.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-37AC65F1CD26 — Reconcile documented invariants with actual client/API workflow

**module:** Notifications & Chat

**submodule:** Documented business requirements

**feature:** notifications-and-alerts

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

**requirement id:** REQ-DOC-B3E4850CD01F

**source reference:** docs/features/notifications-and-alerts.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/notifications-and-alerts.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-AAAF24C02D76 — Reconcile documented invariants with actual client/API workflow

**module:** Notifications & Chat

**submodule:** Documented business requirements

**feature:** email-system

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

**requirement id:** REQ-DOC-326D946CFD05

**source reference:** docs/operations/email-system.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/operations/email-system.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.
