# Cross-platform Billing & Payments

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 18; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-COV-BILL-001 — Locked account can inspect its billing recovery status

**module:** Billing & Payments

**submodule:** Recovery access

**feature:** Locked account can inspect its billing recovery status

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed one expired/locked subscription and an authorized billing actor, with no real payment method." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Billing status/recovery remains available while prohibited operational writes remain blocked; the user can see reason and amountDue without regaining paid feature access. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-001

**source reference:** apps/api/src/routes/billing.routes.js:70; docs/features/free-trial-expiry.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Billing status/recovery remains available while prohibited operational writes remain blocked; the user can see reason and amountDue without regaining paid feature access.

**applicability:** Current implementation

1. Seed one expired/locked subscription and an authorized billing actor, with no real payment method.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Open activation/billing UI and GET /api/billing/status while a normal operational mutation remains locked.
   Expected: Billing status/recovery remains available while prohibited operational writes remain blocked; the user can see reason and amountDue without regaining paid feature access.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Billing status/recovery remains available while prohibited operational writes remain blocked; the user can see reason and amountDue without regaining paid feature access. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-002 — self_serve_billing off blocks mutations but preserves reads

**module:** Billing & Payments

**submodule:** Feature switch

**feature:** self_serve_billing off blocks mutations but preserves reads

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Enable billing role/plan then force only self_serve_billing=false for tenant A; leave tenant B unchanged." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** A billing reads still work and its billing mutations are rejected before gateway calls; B is governed by its own switch. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Feature / isolation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-002

**source reference:** apps/api/src/routes/billing.routes.js:34

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** A billing reads still work and its billing mutations are rejected before gateway calls; B is governed by its own switch.

**applicability:** Current implementation

1. Enable billing role/plan then force only self_serve_billing=false for tenant A; leave tenant B unchanged.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read status/payment methods, then POST checkout/payment-methods/pay-now and PATCH auto-renew; repeat in B.
   Expected: A billing reads still work and its billing mutations are rejected before gateway calls; B is governed by its own switch.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: A billing reads still work and its billing mutations are rejected before gateway calls; B is governed by its own switch. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-003 — Checkout rejects inactive or wrong-tenant-type plan IDs

**module:** Billing & Payments

**submodule:** Plan ownership

**feature:** Checkout rejects inactive or wrong-tenant-type plan IDs

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use a restaurant owner, an active restaurant plan, an inactive restaurant plan and an active supplier plan." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only the active restaurant plan is eligible; inactive/supplier plan requests return not-found/validation behavior without an invoice charge or subscription change. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-003

**source reference:** apps/api/src/lib/billing/billing-service.js:420

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only the active restaurant plan is eligible; inactive/supplier plan requests return not-found/validation behavior without an invoice charge or subscription change.

**applicability:** Current implementation

1. Use a restaurant owner, an active restaurant plan, an inactive restaurant plan and an active supplier plan.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST /api/billing/checkout with each planId and valid MONTHLY body using a local capture gateway.
   Expected: Only the active restaurant plan is eligible; inactive/supplier plan requests return not-found/validation behavior without an invoice charge or subscription change.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only the active restaurant plan is eligible; inactive/supplier plan requests return not-found/validation behavior without an invoice charge or subscription change. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-004 — Billing cycle, method UUID and idempotency key length validation

**module:** Billing & Payments

**submodule:** Envelope validation

**feature:** Billing cycle, method UUID and idempotency key length validation

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Snapshot subscription and provider-call count for a valid tenant." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "key_lengths": [     7,     8,     128,     129   ] }

**expected result:** Invalid enum/UUID and keys outside 8–128 characters return 400 before charging; accepted boundary keys remain intact in captured payment requests. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Boundary / validation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-004

**source reference:** apps/api/src/routes/billing.routes.js:56

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Invalid enum/UUID and keys outside 8–128 characters return 400 before charging; accepted boundary keys remain intact in captured payment requests.

**applicability:** Current implementation

1. Snapshot subscription and provider-call count for a valid tenant.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST checkout with WEEKLY, malformed plan/method UUIDs, and 7/8/128/129-character idempotency keys; use MONTHLY/YEARLY for valid controls.
   Expected: Invalid enum/UUID and keys outside 8–128 characters return 400 before charging; accepted boundary keys remain intact in captured payment requests.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Invalid enum/UUID and keys outside 8–128 characters return 400 before charging; accepted boundary keys remain intact in captured payment requests. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-005 — A foreign payment method cannot be listed, removed or charged

**module:** Billing & Payments

**submodule:** Method isolation

**feature:** A foreign payment method cannot be listed, removed or charged

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Store separate A/B gateway-tokenized payment methods; authenticate only as A." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** B method is absent from A list and cannot be removed or selected for charge; gateway sees no B token from A request. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** IDOR / payment security

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-005

**source reference:** apps/api/src/lib/billing/billing-service.js:269; apps/api/src/lib/billing/billing-service.js:662

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** B method is absent from A list and cannot be removed or selected for charge; gateway sees no B token from A request.

**applicability:** Current implementation

1. Store separate A/B gateway-tokenized payment methods; authenticate only as A.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. List A methods, DELETE B method ID and submit checkout/pay-now with B paymentMethodId.
   Expected: B method is absent from A list and cannot be removed or selected for charge; gateway sees no B token from A request.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: B method is absent from A list and cannot be removed or selected for charge; gateway sees no B token from A request. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-006 — Stored payment-method provider chooses the charge gateway

**module:** Billing & Payments

**submodule:** Provider identity

**feature:** Stored payment-method provider chooses the charge gateway

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Tokenize an A fixture method with provider P1 and configure a distinct P2 capture stub." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only the gateway recorded on the stored method is used; client extra fields cannot reroute a charge or expose its provider token. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-006

**source reference:** apps/api/src/lib/billing/billing-service.js:687

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only the gateway recorded on the stored method is used; client extra fields cannot reroute a charge or expose its provider token.

**applicability:** Current implementation

1. Tokenize an A fixture method with provider P1 and configure a distinct P2 capture stub.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Submit checkout with extra client provider fields pointing to P2 and record which gateway receives the stored token.
   Expected: Only the gateway recorded on the stored method is used; client extra fields cannot reroute a charge or expose its provider token.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only the gateway recorded on the stored method is used; client extra fields cannot reroute a charge or expose its provider token. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-007 — Successful pay-now clears past-due and account-lock markers

**module:** Billing & Payments

**submodule:** Successful charge

**feature:** Successful pay-now clears past-due and account-lock markers

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed A as PAST_DUE with an open USD invoice, grace/lock/failure markers and a local gateway that succeeds." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Payment becomes SUCCEEDED, invoice PAID, eligible subscription becomes ACTIVE and past_due/grace/lock/failure markers clear; access refresh reflects the recovered subscription. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-007

**source reference:** apps/api/src/lib/billing/billing-service.js:730

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Payment becomes SUCCEEDED, invoice PAID, eligible subscription becomes ACTIVE and past_due/grace/lock/failure markers clear; access refresh reflects the recovered subscription.

**applicability:** Current implementation

1. Seed A as PAST_DUE with an open USD invoice, grace/lock/failure markers and a local gateway that succeeds.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST /api/billing/pay-now with an explicit unique idempotencyKey; inspect invoice, billing_payment, subscription and subsequent entitlements.
   Expected: Payment becomes SUCCEEDED, invoice PAID, eligible subscription becomes ACTIVE and past_due/grace/lock/failure markers clear; access refresh reflects the recovered subscription.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Payment becomes SUCCEEDED, invoice PAID, eligible subscription becomes ACTIVE and past_due/grace/lock/failure markers clear; access refresh reflects the recovered subscription. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-008 — Failed payment returns 402 with truthful invoice and subscription state

**module:** Billing & Payments

**submodule:** Failed charge

**feature:** Failed payment returns 402 with truthful invoice and subscription state

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed an open invoice and a local gateway returning a deterministic decline, with recorded current access state." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Failure is 402 PAYMENT_FAILED; failed payment/failure event is recorded, invoice is not falsely PAID and paid activation does not silently succeed. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Payment failure / consistency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-008

**source reference:** apps/api/src/routes/billing.routes.js:335; apps/api/src/lib/billing/billing-service.js:759

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Failure is 402 PAYMENT_FAILED; failed payment/failure event is recorded, invoice is not falsely PAID and paid activation does not silently succeed.

**applicability:** Current implementation

1. Seed an open invoice and a local gateway returning a deterministic decline, with recorded current access state.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt pay-now and checkout in separate reset fixtures; capture response details and persisted payment/invoice/subscription records.
   Expected: Failure is 402 PAYMENT_FAILED; failed payment/failure event is recorded, invoice is not falsely PAID and paid activation does not silently succeed.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Failure is 402 PAYMENT_FAILED; failed payment/failure event is recorded, invoice is not falsely PAID and paid activation does not silently succeed. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-009 — A repeated successful payment key cannot charge twice

**module:** Billing & Payments

**submodule:** Idempotent retry

**feature:** A repeated successful payment key cannot charge twice

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use one open invoice and a counting local gateway with provider-side idempotency; record a fixed explicit key." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** The successful key is recognized as duplicate; exactly one intended invoice settlement/provider charge remains and no repeated paid event or notification is created. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-009

**source reference:** apps/api/src/lib/billing/billing-service.js:694

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** The successful key is recognized as duplicate; exactly one intended invoice settlement/provider charge remains and no repeated paid event or notification is created.

**applicability:** Current implementation

1. Use one open invoice and a counting local gateway with provider-side idempotency; record a fixed explicit key.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Pay once successfully, retry the same request/key sequentially and inspect payment rows and captured charges.
   Expected: The successful key is recognized as duplicate; exactly one intended invoice settlement/provider charge remains and no repeated paid event or notification is created.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: The successful key is recognized as duplicate; exactly one intended invoice settlement/provider charge remains and no repeated paid event or notification is created. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-010 — Concurrent identical checkout or pay-now retries preserve one logical settlement

**module:** Billing & Payments

**submodule:** Concurrent checkout

**feature:** Concurrent identical checkout or pay-now retries preserve one logical settlement

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use a disposable subscription, one explicit request key and a blocking gateway stub to synchronize two requests; count new invoices and payments." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** No double charge or duplicate logical settlement occurs; newly created invoices do not leave an extra payable balance for a retried checkout. Any observed invoice/key ambiguity is recorded as a reproducible defect. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Concurrency / billing integrity

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-010

**source reference:** apps/api/src/lib/billing/billing-service.js:420; apps/api/src/lib/billing/billing-service.js:687

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** No double charge or duplicate logical settlement occurs; newly created invoices do not leave an extra payable balance for a retried checkout. Any observed invoice/key ambiguity is recorded as a reproducible defect.

**applicability:** Current implementation

1. Use a disposable subscription, one explicit request key and a blocking gateway stub to synchronize two requests; count new invoices and payments.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Race the same checkout request/key, then separately race the same pay-now request/key after reset.
   Expected: No double charge or duplicate logical settlement occurs; newly created invoices do not leave an extra payable balance for a retried checkout. Any observed invoice/key ambiguity is recorded as a reproducible defect.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: No double charge or duplicate logical settlement occurs; newly created invoices do not leave an extra payable balance for a retried checkout. Any observed invoice/key ambiguity is recorded as a reproducible defect. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-011 — Free trial target belongs to the same tenant type

**module:** Billing & Payments

**submodule:** Trial target

**feature:** Free trial target belongs to the same tenant type

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare a free-plan selection with an active same-type paid target, a foreign-type paid target and an inactive target." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only an eligible active same-type target is applied; invalid target selection cannot grant another tenant type features or start a paid charge. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-011

**source reference:** apps/api/src/lib/billing/billing-service.js:565

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only an eligible active same-type target is applied; invalid target selection cannot grant another tenant type features or start a paid charge.

**applicability:** Current implementation

1. Prepare a free-plan selection with an active same-type paid target, a foreign-type paid target and an inactive target.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST checkout for the free plan with each trialTargetPlanId; inspect target entitlement and trial markers.
   Expected: Only an eligible active same-type target is applied; invalid target selection cannot grant another tenant type features or start a paid charge.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only an eligible active same-type target is applied; invalid target selection cannot grant another tenant type features or start a paid charge. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-014 — pay-now creates a distinct deterministic key per invoice

**module:** Billing & Payments

**submodule:** Multiple invoices

**feature:** pay-now creates a distinct deterministic key per invoice

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed two open A invoices and one B invoice; use one explicit pay-now key and a gateway-call sink." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** A invoice charge keys use the request key plus each invoice ID, retries do not duplicate successful settlements and B invoice remains unchanged. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-014

**source reference:** apps/api/src/lib/billing/billing-service.js:816

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** A invoice charge keys use the request key plus each invoice ID, retries do not duplicate successful settlements and B invoice remains unchanged.

**applicability:** Current implementation

1. Seed two open A invoices and one B invoice; use one explicit pay-now key and a gateway-call sink.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST A pay-now twice with the same key; inspect per-invoice keys and B state.
   Expected: A invoice charge keys use the request key plus each invoice ID, retries do not duplicate successful settlements and B invoice remains unchanged.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: A invoice charge keys use the request key plus each invoice ID, retries do not duplicate successful settlements and B invoice remains unchanged. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-015 — One failed invoice does not hide successful sibling settlements

**module:** Billing & Payments

**submodule:** Partial settlement failure

**feature:** One failed invoice does not hide successful sibling settlements

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed two A invoices; configure first sandbox charge success and second failure." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Response reports partial failure truthfully; already successful invoices are not charged again and retry targets remaining open balance only. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Partial failure / recovery

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-015

**source reference:** apps/api/src/routes/billing.routes.js:335; apps/api/src/lib/billing/billing-service.js:816

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Response reports partial failure truthfully; already successful invoices are not charged again and retry targets remaining open balance only.

**applicability:** Current implementation

1. Seed two A invoices; configure first sandbox charge success and second failure.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Pay-now and inspect 402 details, allPaid flag and each persisted invoice/payment; restore gateway and retry.
   Expected: Response reports partial failure truthfully; already successful invoices are not charged again and retry targets remaining open balance only.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Response reports partial failure truthfully; already successful invoices are not charged again and retry targets remaining open balance only. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-016 — Billing mutations are forbidden while impersonating

**module:** Billing & Payments

**submodule:** Impersonation

**feature:** Billing mutations are forbidden while impersonating

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use an authorized admin impersonating A with read access and a captured sandbox payment method." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Read behavior follows documented view-as policy, but every billing mutation is denied before provider calls or data writes. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Authorization / impersonation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-016

**source reference:** apps/api/src/routes/billing.routes.js:159; apps/api/src/lib/impersonation-guards.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Read behavior follows documented view-as policy, but every billing mutation is denied before provider calls or data writes.

**applicability:** Current implementation

1. Use an authorized admin impersonating A with read access and a captured sandbox payment method.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read status, then attempt method add/delete, checkout, pay-now and auto-renew changes.
   Expected: Read behavior follows documented view-as policy, but every billing mutation is denied before provider calls or data writes.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Read behavior follows documented view-as policy, but every billing mutation is denied before provider calls or data writes. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-017 — Stripe webhook verifies exact raw body and signature

**module:** Billing & Payments

**submodule:** Webhook signature

**feature:** Stripe webhook verifies exact raw body and signature

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Configure a local sandbox webhook secret and inert dispute fixture; keep raw bytes and timestamp available only to the test harness." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Invalid signature/body variants return400 without billing changes; the valid event is processed by its supported event handler using the raw-body contract. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Webhook authentication

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-017

**source reference:** apps/api/src/routes/stripe-webhook.routes.js:18; apps/api/src/lib/billing/stripe-webhook.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Invalid signature/body variants return400 without billing changes; the valid event is processed by its supported event handler using the raw-body contract.

**applicability:** Current implementation

1. Configure a local sandbox webhook secret and inert dispute fixture; keep raw bytes and timestamp available only to the test harness.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST /webhooks/stripe with missing/bad signature, altered signed body and one valid signed body.
   Expected: Invalid signature/body variants return400 without billing changes; the valid event is processed by its supported event handler using the raw-body contract.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Invalid signature/body variants return400 without billing changes; the valid event is processed by its supported event handler using the raw-body contract. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-018 — Disabled Stripe webhook gate asks provider to retry

**module:** Billing & Payments

**submodule:** Webhook switch

**feature:** Disabled Stripe webhook gate asks provider to retry

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Disable stripe_webhooks globally in an isolated settings fixture and prepare a valid signed dispute event." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Disabled gate returns503 with no handled mutation; re-enabled delivery can be processed rather than acknowledged and lost. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-018

**source reference:** apps/api/src/routes/stripe-webhook.routes.js:15

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Disabled gate returns503 with no handled mutation; re-enabled delivery can be processed rather than acknowledged and lost.

**applicability:** Current implementation

1. Disable stripe_webhooks globally in an isolated settings fixture and prepare a valid signed dispute event.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST the event while off, re-enable and replay the same event.
   Expected: Disabled gate returns503 with no handled mutation; re-enabled delivery can be processed rather than acknowledged and lost.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Disabled gate returns503 with no handled mutation; re-enabled delivery can be processed rather than acknowledged and lost. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-019 — Stripe only handles supported promotion-dispute events

**module:** Billing & Payments

**submodule:** Event routing

**feature:** Stripe only handles supported promotion-dispute events

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create a promotion ad payment and valid signed charge.dispute.created, charge.dispute.funds_withdrawn and unrelated event fixtures." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Supported disputes reach the promotion dispute handler safely on replay; unrelated events return handled=false and cannot be mistaken for subscription payment success. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-019

**source reference:** apps/api/src/routes/stripe-webhook.routes.js:33

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Supported disputes reach the promotion dispute handler safely on replay; unrelated events return handled=false and cannot be mistaken for subscription payment success.

**applicability:** Current implementation

1. Create a promotion ad payment and valid signed charge.dispute.created, charge.dispute.funds_withdrawn and unrelated event fixtures.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Deliver each event with its provider payment ID; replay a dispute and inspect promotion billing and delivery state.
   Expected: Supported disputes reach the promotion dispute handler safely on replay; unrelated events return handled=false and cannot be mistaken for subscription payment success.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Supported disputes reach the promotion dispute handler safely on replay; unrelated events return handled=false and cannot be mistaken for subscription payment success. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-020 — Auto-renew request typing needs an explicit accepted-input contract

**module:** Billing & Payments

**submodule:** Auto-renew typing

**feature:** Auto-renew request typing needs an explicit accepted-input contract

**application platform:** Cross-platform

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Record current auto_renew and retain true/false boolean plus string false, missing and null payload variants." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Boolean true/false round-trip correctly. Acceptance or rejection of string/missing/null bodies remains a product/API validation decision; do not accept string false silently enabling renewal as a proven business requirement. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Requirements decision / validation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-020

**source reference:** apps/api/src/routes/billing.routes.js:401

**requirements review:** DECISION REQUIRED — Route currently coerces arbitrary values with Boolean; documented public request schema for non-boolean or omitted autoRenew is absent.

**requirement state:** DECISION REQUIRED

**decision required:** Route currently coerces arbitrary values with Boolean; documented public request schema for non-boolean or omitted autoRenew is absent.

**oracle:** Boolean true/false round-trip correctly. Acceptance or rejection of string/missing/null bodies remains a product/API validation decision; do not accept string false silently enabling renewal as a proven business requirement.

**applicability:** Requirement decision must be resolved before a behavioral PASS can be recorded

1. Record current auto_renew and retain true/false boolean plus string false, missing and null payload variants.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Send boolean controls and inspect status; document current Boolean(req.body.autoRenew) coercion for the non-boolean variants without defining them as valid.
   Expected: Boolean true/false round-trip correctly. Acceptance or rejection of string/missing/null bodies remains a product/API validation decision; do not accept string false silently enabling renewal as a proven business requirement.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Boolean true/false round-trip correctly. Acceptance or rejection of string/missing/null bodies remains a product/API validation decision; do not accept string false silently enabling renewal as a proven business requirement. No unrelated tenant records or real external recipients are affected.
