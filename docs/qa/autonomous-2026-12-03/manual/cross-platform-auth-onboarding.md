# Cross-platform Auth & Onboarding

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 14; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-F961EC3AB489 — Enforce enabled/disabled feature independently from role

**module:** Auth & Onboarding

**submodule:** Feature entitlement

**feature:** invitation_acceptance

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

**requirement id:** REQ-FLAG-E98EB328F2DC

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record invitation_acceptance resolution across global, tenant and plan settings; groups: PLATFORM_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-D95ECA10AF03 — Enforce enabled/disabled feature independently from role

**module:** Auth & Onboarding

**submodule:** Feature entitlement

**feature:** team_invitations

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

**requirement id:** REQ-FLAG-13A1E23D5834

**source reference:** apps/api/src/lib/feature-keys.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Select an isolated actor with the necessary permission and record team_invitations resolution across global, tenant and plan settings; groups: RESTAURANT_DEFAULT_ON_FEATURE_KEYS, SUPPLIER_DEFAULT_ON_FEATURE_KEYS.
   Expected: Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements.

2. Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.
   Expected: Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request.

3. Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.
   Expected: Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.

## QA-FC814C447C0D — Valid login, invalid password, OTP expiry and back navigation

**module:** Auth & Onboarding

**submodule:** Hosted sign-in and recovery

**feature:** Valid login, invalid password, OTP expiry and back navigation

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

**requirement id:** REQ-FLOW-AF19F7221F2E

**source reference:** docs/features/email-otp-authentication.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Open B2B login; submit valid and invalid fixture credentials; request/reuse/expire OTP through a local email sink; test browser/native Back at each hosted-auth boundary.
   Expected: Only valid fresh credentials/OTP authenticate; errors do not enumerate accounts; Back returns safely without a stuck authorization loop.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-44D24E04B8EE — Resume restaurant/supplier setup without duplicate accounts

**module:** Auth & Onboarding

**submodule:** Interrupted registration

**feature:** Resume restaurant/supplier setup without duplicate accounts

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

**requirement id:** REQ-FLOW-92C0B6F7823D

**source reference:** docs/features/tenant-registration.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Start restaurant and supplier onboarding separately; interrupt after identity creation, organization step, legal acceptance and plan activation; reopen each client and finish once.
   Expected: Setup resumes at the documented step; one account, membership, legal record and activation are persisted.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-B8F9FE12A844 — Simultaneous refresh, expiry, logout and account switching

**module:** Auth & Onboarding

**submodule:** Session concurrency

**feature:** Simultaneous refresh, expiry, logout and account switching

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

**requirement id:** REQ-FLOW-158267BC0984

**source reference:** docs/features/auth-session-management.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Use two devices/tabs for one fixture actor; race refresh requests, revoke a session, logout one/all sessions according to supported UI and switch account/branch.
   Expected: Refresh and revocation follow documented session policy; tokens and cached records never cross actors or workspaces.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-28E8E528D5FB — Delete a synthetic account with active business obligations

**module:** Auth & Onboarding

**submodule:** Account deletion

**feature:** Delete a synthetic account with active business obligations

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

**requirement id:** REQ-FLOW-46252907AB20

**source reference:** apps/web/src/pages/AccountDeletionPage.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.
   Expected: Fixture scope, documented expected behavior and independent calculation/state oracle are recorded.

2. Request account deletion for an isolated user with owned organization, pending orders and staff membership; inspect confirmation, rejection/transfer policy and subsequent access.
   Expected: Documented ownership/retention checks apply; deletion is confirmed deliberately and revoked sessions cannot regain access.

3. Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.
   Expected: Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.

## QA-9EB1EFC1B441 — Reconcile documented invariants with actual client/API workflow

**module:** Auth & Onboarding

**submodule:** Documented business requirements

**feature:** AUTH_ONBOARDING_V5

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

**requirement id:** REQ-DOC-862749A3F702

**source reference:** docs/features/AUTH_ONBOARDING_V5.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/AUTH_ONBOARDING_V5.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-2164D780BCC5 — Reconcile documented invariants with actual client/API workflow

**module:** Auth & Onboarding

**submodule:** Documented business requirements

**feature:** auth-session-management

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

**requirement id:** REQ-DOC-A0D33BCE17FA

**source reference:** docs/features/auth-session-management.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/auth-session-management.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-DA964A3E5594 — Reconcile documented invariants with actual client/API workflow

**module:** Auth & Onboarding

**submodule:** Documented business requirements

**feature:** branch-invitations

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

**requirement id:** REQ-DOC-2DC0770964DB

**source reference:** docs/features/branch-invitations.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/branch-invitations.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-F8904051CD4A — Reconcile documented invariants with actual client/API workflow

**module:** Auth & Onboarding

**submodule:** Documented business requirements

**feature:** email-otp-authentication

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

**requirement id:** REQ-DOC-8C12365FC8B6

**source reference:** docs/features/email-otp-authentication.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/features/email-otp-authentication.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-68F748FED929 — Reconcile documented invariants with actual client/API workflow

**module:** Auth & Onboarding

**submodule:** Documented business requirements

**feature:** auth-session-troubleshooting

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

**requirement id:** REQ-DOC-3EAFD19F3BDA

**source reference:** docs/operations/runbooks/auth-session-troubleshooting.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/operations/runbooks/auth-session-troubleshooting.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-D162BD1A4704 — Reconcile documented invariants with actual client/API workflow

**module:** Auth & Onboarding

**submodule:** Documented business requirements

**feature:** email-otp-troubleshooting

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

**requirement id:** REQ-DOC-DCACE6DEB968

**source reference:** docs/operations/runbooks/email-otp-troubleshooting.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/operations/runbooks/email-otp-troubleshooting.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-7E0FDE4EA592 — Reconcile documented invariants with actual client/API workflow

**module:** Auth & Onboarding

**submodule:** Documented business requirements

**feature:** keycloak-session-configuration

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

**requirement id:** REQ-DOC-46B3C1AC5FB9

**source reference:** docs/operations/runbooks/keycloak-session-configuration.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/operations/runbooks/keycloak-session-configuration.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.

## QA-1EFD22F317ED — Reconcile documented invariants with actual client/API workflow

**module:** Auth & Onboarding

**submodule:** Documented business requirements

**feature:** resend-auth-email-setup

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

**requirement id:** REQ-DOC-B0C484427601

**source reference:** docs/operations/runbooks/resend-auth-email-setup.md

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Read docs/operations/runbooks/resend-auth-email-setup.md; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.
   Expected: Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation.

2. Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.
   Expected: Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly.

3. Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.
   Expected: Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.
