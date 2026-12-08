# API Background Jobs

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 19; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-5089E9981755 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** collections-reminders.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-BB2312BE7218

**source reference:** apps/api/src/jobs/collections-reminders.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/collections-reminders.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-8A20C94AEEA8 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** delivery-rollover.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-308D826EB79A

**source reference:** apps/api/src/jobs/delivery-rollover.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/delivery-rollover.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-FC95021FE183 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** driver-location-retention.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-697C801AA133

**source reference:** apps/api/src/jobs/driver-location-retention.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/driver-location-retention.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-BE5274D19295 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** email-digest.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-BF644A03D6F3

**source reference:** apps/api/src/jobs/email-digest.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/email-digest.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-3CCA85D5BBAD — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** email-retry.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-45C18C49CDAB

**source reference:** apps/api/src/jobs/email-retry.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/email-retry.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-B692A01ECAB7 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** free-sandbox-expiry.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-56797816CBCC

**source reference:** apps/api/src/jobs/free-sandbox-expiry.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/free-sandbox-expiry.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-1ABF640E11B5 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** fulfillment-exceptions.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-2527E7E68CA7

**source reference:** apps/api/src/jobs/fulfillment-exceptions.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/fulfillment-exceptions.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-C210310EC554 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** invoice-overdue.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-B91772B36849

**source reference:** apps/api/src/jobs/invoice-overdue.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/invoice-overdue.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-9B4E5AC259C0 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** log-retention.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-E2A6FF69C146

**source reference:** apps/api/src/jobs/log-retention.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/log-retention.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-1A1CBD3D031A — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** operational-reminders.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-23E2B91DBDB9

**source reference:** apps/api/src/jobs/operational-reminders.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/operational-reminders.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-9EFA952F51B5 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** promotions-expiry.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-EAB819E0A385

**source reference:** apps/api/src/jobs/promotions-expiry.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/promotions-expiry.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-E2C279C645D0 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** prospect-invite.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-490240636C1A

**source reference:** apps/api/src/jobs/prospect-invite.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/prospect-invite.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-B371FAD333A9 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** recipe-recalc.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-B0B7BAF1951B

**source reference:** apps/api/src/jobs/recipe-recalc.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/recipe-recalc.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-4828CC20C9EB — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** reorder-forecast.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-708C8BE2C762

**source reference:** apps/api/src/jobs/reorder-forecast.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/reorder-forecast.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-245D89E0B096 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** reservation-guest-comms.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-963811050B2A

**source reference:** apps/api/src/jobs/reservation-guest-comms.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/reservation-guest-comms.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-7B2C743BF393 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** sponsorship-expiry.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-8568A1154E2E

**source reference:** apps/api/src/jobs/sponsorship-expiry.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/sponsorship-expiry.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-040124FE0A2D — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** stale-gps-alerts.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-0BA15BBDCC71

**source reference:** apps/api/src/jobs/stale-gps-alerts.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/stale-gps-alerts.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-8FD136CFC44A — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** subscription-billing.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-F8E6B53CF8F3

**source reference:** apps/api/src/jobs/subscription-billing.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/subscription-billing.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.

## QA-1AE67F9B54F9 — Execute deterministic job twice and recover from controlled failure

**module:** Background Jobs

**submodule:** Reliability and isolation

**feature:** trial-ending-soon.job.js

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Failures are observable and recoverable; tenant isolation and final records remain consistent.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Background integration / retry / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-JOB-E733F2DD8AFA

**source reference:** apps/api/src/jobs/trial-ending-soon.job.js

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Inspect schedule/selection rules in apps/api/src/jobs/trial-ending-soon.job.js; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.
   Expected: The test clock, timezone, eligible rows and suppressed external side effects are explicit.

2. Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.
   Expected: Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes.

3. Compare logs, job/audit state and outbox records against independent expected eligibility counts.
   Expected: Failures are observable and recoverable; tenant isolation and final records remain consistent.
