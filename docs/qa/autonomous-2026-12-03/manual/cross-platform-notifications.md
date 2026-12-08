# Cross-platform Notifications

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 18; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-COV-NOTIF-001 — Notification list filters by current tenant and reference-domain permission

**module:** Notifications

**submodule:** Scoped list

**feature:** Notification list filters by current tenant and reference-domain permission

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed A/B notifications for one user, with ORDER, INVOICE, CHAT and SYSTEM references; grant only ORDERS_VIEW in A." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only current-tenant references permitted by current effective permissions are returned; a shared app_user identity does not reveal other workspace or forbidden-domain notifications. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** RBAC / isolation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-001

**source reference:** apps/api/src/services/notification/scoped-notifications.js:4

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only current-tenant references permitted by current effective permissions are returned; a shared app_user identity does not reveal other workspace or forbidden-domain notifications.

**applicability:** Current implementation

1. Seed A/B notifications for one user, with ORDER, INVOICE, CHAT and SYSTEM references; grant only ORDERS_VIEW in A.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. GET /api/notifications in A, switch to B, then add INVOICES_VIEW in A and reread.
   Expected: Only current-tenant references permitted by current effective permissions are returned; a shared app_user identity does not reveal other workspace or forbidden-domain notifications.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only current-tenant references permitted by current effective permissions are returned; a shared app_user identity does not reveal other workspace or forbidden-domain notifications. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-002 — Badge count and unread list share the same authorization predicate

**module:** Notifications

**submodule:** Unread count

**feature:** Badge count and unread list share the same authorization predicate

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed three permitted unread A records, two read records, one forbidden-domain record and one B record; choose a list page smaller than the unread total." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "permitted_unread": 3,   "after_one_read": 2 }

**expected result:** Badge initially reports3 independent of page size, then2; forbidden-domain/B/read records do not inflate scoped unread count. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-002

**source reference:** apps/api/src/routes/notifications.routes.js:113; apps/api/src/services/notification/scoped-notifications.js:52

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Badge initially reports3 independent of page size, then2; forbidden-domain/B/read records do not inflate scoped unread count.

**applicability:** Current implementation

1. Seed three permitted unread A records, two read records, one forbidden-domain record and one B record; choose a list page smaller than the unread total.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. GET unread-count and unreadOnly=true list, then mark one permitted notification read and reload both.
   Expected: Badge initially reports3 independent of page size, then2; forbidden-domain/B/read records do not inflate scoped unread count.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Badge initially reports3 independent of page size, then2; forbidden-domain/B/read records do not inflate scoped unread count. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-003 — Mark-read rejects malformed, foreign and inaccessible IDs

**module:** Notifications

**submodule:** Read IDOR

**feature:** Mark-read rejects malformed, foreign and inaccessible IDs

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create an own accessible notification, foreign tenant ID, another user ID and an own forbidden-domain ID." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Malformed and out-of-scope tenant notifications return404; only the accessible own record changes and caches invalidate after the permitted update. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-003

**source reference:** apps/api/src/routes/notifications.routes.js:360

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Malformed and out-of-scope tenant notifications return404; only the accessible own record changes and caches invalidate after the permitted update.

**applicability:** Current implementation

1. Create an own accessible notification, foreign tenant ID, another user ID and an own forbidden-domain ID.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST each /api/notifications/:id/read including a malformed UUID; compare read flags/timestamps and unread counts.
   Expected: Malformed and out-of-scope tenant notifications return404; only the accessible own record changes and caches invalidate after the permitted update.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Malformed and out-of-scope tenant notifications return404; only the accessible own record changes and caches invalidate after the permitted update. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-004 — Read-all only updates authorized current-workspace records

**module:** Notifications

**submodule:** Read-all scope

**feature:** Read-all only updates authorized current-workspace records

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed own A allowed/forbidden references, own B records and another user records, all unread." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only current authorized A records are marked read; markedRead equals changed count and second call changes0; other scopes remain unread. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-004

**source reference:** apps/api/src/routes/notifications.routes.js:428

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only current authorized A records are marked read; markedRead equals changed count and second call changes0; other scopes remain unread.

**applicability:** Current implementation

1. Seed own A allowed/forbidden references, own B records and another user records, all unread.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST /api/notifications/read-all in A and inspect markedRead plus all fixture flags; repeat.
   Expected: Only current authorized A records are marked read; markedRead equals changed count and second call changes0; other scopes remain unread.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only current authorized A records are marked read; markedRead equals changed count and second call changes0; other scopes remain unread. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-005 — Notification reads do not reuse a previously granted authorization cache

**module:** Notifications

**submodule:** Revocation

**feature:** Notification reads do not reuse a previously granted authorization cache

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Read an A invoice notification with INVOICES_VIEW, then revoke permission without deleting the notification." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Previously visible invoice records disappear and cannot be marked through stale IDs; current permissions apply on every request. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Permission revocation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-005

**source reference:** apps/api/src/services/notification/scoped-notifications.js:51

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Previously visible invoice records disappear and cannot be marked through stale IDs; current permissions apply on every request.

**applicability:** Current implementation

1. Read an A invoice notification with INVOICES_VIEW, then revoke permission without deleting the notification.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Repeat list, unread-count and mark-read in the same browser/native session and a direct API request.
   Expected: Previously visible invoice records disappear and cannot be marked through stale IDs; current permissions apply on every request.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Previously visible invoice records disappear and cannot be marked through stale IDs; current permissions apply on every request. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-006 — Assigned warehouse users see only orders whose active legs are all accessible

**module:** Notifications

**submodule:** Warehouse isolation

**feature:** Assigned warehouse users see only orders whose active legs are all accessible

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Assign user only W1; create order notifications for W1-only, W2-only, W1+W2, and W1 with superseded W2 assignment." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only active assignments wholly within W1 qualify; W1+W2 is excluded and superseded W2 assignment does not falsely block an otherwise W1-only order. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Warehouse isolation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-006

**source reference:** apps/api/src/services/notification/scoped-notifications.js:29

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only active assignments wholly within W1 qualify; W1+W2 is excluded and superseded W2 assignment does not falsely block an otherwise W1-only order.

**applicability:** Current implementation

1. Assign user only W1; create order notifications for W1-only, W2-only, W1+W2, and W1 with superseded W2 assignment.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. GET notifications/unread-count then attempt mark-read for each order.
   Expected: Only active assignments wholly within W1 qualify; W1+W2 is excluded and superseded W2 assignment does not falsely block an otherwise W1-only order.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only active assignments wholly within W1 qualify; W1+W2 is excluded and superseded W2 assignment does not falsely block an otherwise W1-only order. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-007 — Driver-only notification visibility follows current assignment ownership

**module:** Notifications

**submodule:** Driver scope

**feature:** Driver-only notification visibility follows current assignment ownership

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use a supplier member with DRIVER_DELIVERIES_VIEW but no ORDERS_VIEW; seed own assigned order, another driver order and a reassigned/failed leg." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Driver-only visibility is restricted to qualifying current assignments linked to that app user; stale reassigned/failed access and unrelated reference domains remain excluded. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-007

**source reference:** apps/api/src/services/notification/scoped-notifications.js:18

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Driver-only visibility is restricted to qualifying current assignments linked to that app user; stale reassigned/failed access and unrelated reference domains remain excluded.

**applicability:** Current implementation

1. Use a supplier member with DRIVER_DELIVERIES_VIEW but no ORDERS_VIEW; seed own assigned order, another driver order and a reassigned/failed leg.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read notifications, then reassign the own order and repeat list/count/read by ID.
   Expected: Driver-only visibility is restricted to qualifying current assignments linked to that app user; stale reassigned/failed access and unrelated reference domains remain excluded.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Driver-only visibility is restricted to qualifying current assignments linked to that app user; stale reassigned/failed access and unrelated reference domains remain excluded. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-008 — Preferences accept booleans and reject empty or invalid updates

**module:** Notifications

**submodule:** Preference validation

**feature:** Preferences accept booleans and reject empty or invalid updates

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Ensure A preferences exist and retain an unchanged B preference row." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Boolean changes persist only for the caller/user type; empty and invalid typed updates return400 and do not modify either preference row. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Validation / cache

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-008

**source reference:** apps/api/src/routes/notifications.routes.js:35; apps/api/src/routes/notifications.routes.js:181

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Boolean changes persist only for the caller/user type; empty and invalid typed updates return400 and do not modify either preference row.

**applicability:** Current implementation

1. Ensure A preferences exist and retain an unchanged B preference row.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. PATCH notifyOrderNew=false/pushEnabled=false, read back; then send empty body and string false; inspect cache invalidation.
   Expected: Boolean changes persist only for the caller/user type; empty and invalid typed updates return400 and do not modify either preference row.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Boolean changes persist only for the caller/user type; empty and invalid typed updates return400 and do not modify either preference row. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-009 — Disabled category suppresses its tenant delivery channels

**module:** Notifications

**submodule:** Category suppression

**feature:** Disabled category suppresses its tenant delivery channels

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Enable in-app/email/push/WhatsApp sandbox sinks but set notifyOrderNew=false for one recipient and true for another." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** The disabled recipient receives no category delivery; the enabled authorized recipient receives channels permitted by its independent preferences and plan. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-009

**source reference:** docs/features/notifications-and-alerts.md; apps/api/src/services/notification.service.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** The disabled recipient receives no category delivery; the enabled authorized recipient receives channels permitted by its independent preferences and plan.

**applicability:** Current implementation

1. Enable in-app/email/push/WhatsApp sandbox sinks but set notifyOrderNew=false for one recipient and true for another.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Create a synthetic PLACED order and inspect each recipient channel log/outbox.
   Expected: The disabled recipient receives no category delivery; the enabled authorized recipient receives channels permitted by its independent preferences and plan.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: The disabled recipient receives no category delivery; the enabled authorized recipient receives channels permitted by its independent preferences and plan. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-010 — Guest reservation updates use their direct transactional path

**module:** Notifications

**submodule:** Guest communication

**feature:** Guest reservation updates use their direct transactional path

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Set restaurant team email preferences off; seed a guest reservation with example.invalid email and local WhatsApp sink." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Guest confirmation/staff update uses the direct guest path rather than tenant preferences; guest self-cancel notifies staff without redundantly notifying the guest. All deliveries remain captured locally. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-010

**source reference:** docs/features/reservations-foh.md; apps/api/src/services/notification/email.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Guest confirmation/staff update uses the direct guest path rather than tenant preferences; guest self-cancel notifies staff without redundantly notifying the guest. All deliveries remain captured locally.

**applicability:** Current implementation

1. Set restaurant team email preferences off; seed a guest reservation with example.invalid email and local WhatsApp sink.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Confirm, staff-cancel and reschedule in reset fixtures, then test guest self-cancel.
   Expected: Guest confirmation/staff update uses the direct guest path rather than tenant preferences; guest self-cancel notifies staff without redundantly notifying the guest. All deliveries remain captured locally.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Guest confirmation/staff update uses the direct guest path rather than tenant preferences; guest self-cancel notifies staff without redundantly notifying the guest. All deliveries remain captured locally. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-011 — Quote response deduplication is per supplier row within sixty minutes

**module:** Notifications

**submodule:** Quote deduplication

**feature:** Quote response deduplication is per supplier row within sixty minutes

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create one RFQ with supplier rows S1/S2 and enable notify_order_new; use a deterministic clock." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "window_minutes": 60 }

**expected result:** Duplicate S1 event within the window is suppressed; independent S2 response is not lost to RFQ-wide dedup and outside-window behavior matches the60minute key policy. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Deduplication / timing

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-011

**source reference:** docs/features/notifications-and-alerts.md; apps/api/src/services/notification/quote-notification-dedup.test.js:29

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Duplicate S1 event within the window is suppressed; independent S2 response is not lost to RFQ-wide dedup and outside-window behavior matches the60minute key policy.

**applicability:** Current implementation

1. Create one RFQ with supplier rows S1/S2 and enable notify_order_new; use a deterministic clock.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Notify S1 response twice within60minutes, S2 response once and S1 again after the window; inspect quoteRequestSupplierId keys.
   Expected: Duplicate S1 event within the window is suppressed; independent S2 response is not lost to RFQ-wide dedup and outside-window behavior matches the60minute key policy.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Duplicate S1 event within the window is suppressed; independent S2 response is not lost to RFQ-wide dedup and outside-window behavior matches the60minute key policy. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-012 — Driver milestone pings remain in-app only

**module:** Notifications

**submodule:** Delivery channel policy

**feature:** Driver milestone pings remain in-app only

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Enable local email/WhatsApp capture and in-app notifications for an authorized fixture recipient." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Milestone in-app notifications are created as allowed, while skipEmail/skipWhatsapp suppress external channel sends; rollover batch notification remains a separate cron event. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-012

**source reference:** docs/features/notifications-and-alerts.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Milestone in-app notifications are created as allowed, while skipEmail/skipWhatsapp suppress external channel sends; rollover batch notification remains a separate cron event.

**applicability:** Current implementation

1. Enable local email/WhatsApp capture and in-app notifications for an authorized fixture recipient.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Trigger driver_assigned, out_for_delivery, delivered, failed_delivery and delivery_rescheduled milestones.
   Expected: Milestone in-app notifications are created as allowed, while skipEmail/skipWhatsapp suppress external channel sends; rollover batch notification remains a separate cron event.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Milestone in-app notifications are created as allowed, while skipEmail/skipWhatsapp suppress external channel sends; rollover batch notification remains a separate cron event. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-013 — One push endpoint cannot be claimed by another account

**module:** Notifications

**submodule:** Push ownership

**feature:** One push endpoint cannot be claimed by another account

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Register one synthetic Expo endpoint for A with push_notifications enabled; use B with the same entitlement." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Same-user registration refreshes metadata; cross-user ownership conflict is409 and B cannot hijack A endpoint. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Push security

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-013

**source reference:** docs/features/notifications-and-alerts.md; apps/api/src/routes/push.routes.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Same-user registration refreshes metadata; cross-user ownership conflict is409 and B cannot hijack A endpoint.

**applicability:** Current implementation

1. Register one synthetic Expo endpoint for A with push_notifications enabled; use B with the same entitlement.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Re-register as A, then POST /api/push/devices as B with the same token.
   Expected: Same-user registration refreshes metadata; cross-user ownership conflict is409 and B cannot hijack A endpoint.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Same-user registration refreshes metadata; cross-user ownership conflict is409 and B cannot hijack A endpoint. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-014 — Push device unregister remains available after a plan downgrade

**module:** Notifications

**submodule:** Logout cleanup

**feature:** Push device unregister remains available after a plan downgrade

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Register a device under an entitled plan; downgrade/remove push entitlement while the access token is still valid." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Authenticated cleanup succeeds despite the downgrade; new gated registration is denied and subsequent captured notifications do not target the removed device. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-014

**source reference:** docs/features/notifications-and-alerts.md; apps/api/src/routes/push.routes.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Authenticated cleanup succeeds despite the downgrade; new gated registration is denied and subsequent captured notifications do not target the removed device.

**applicability:** Current implementation

1. Register a device under an entitled plan; downgrade/remove push entitlement while the access token is still valid.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. DELETE /api/push/devices as part of logout before clearing tokens; then attempt a new registration.
   Expected: Authenticated cleanup succeeds despite the downgrade; new gated registration is denied and subsequent captured notifications do not target the removed device.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Authenticated cleanup succeeds despite the downgrade; new gated registration is denied and subsequent captured notifications do not target the removed device. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-015 — Push ticket acceptance does not mean delivery

**module:** Notifications

**submodule:** Expo receipts

**feature:** Push ticket acceptance does not mean delivery

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use an Expo provider stub returning an accepted ticket, then success receipt in one fixture and DeviceNotRegistered in another." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** push_sent remains unconfirmed on ticket acceptance; successful receipt confirms delivery, and DeviceNotRegistered removes stale subscription without claiming delivery. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Delivery correctness

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-015

**source reference:** docs/features/notifications-and-alerts.md; apps/api/src/services/notification/push.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** push_sent remains unconfirmed on ticket acceptance; successful receipt confirms delivery, and DeviceNotRegistered removes stale subscription without claiming delivery.

**applicability:** Current implementation

1. Use an Expo provider stub returning an accepted ticket, then success receipt in one fixture and DeviceNotRegistered in another.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Send a notification, inspect push_sent before receipt reconciliation, then run receipt reconciliation.
   Expected: push_sent remains unconfirmed on ticket acceptance; successful receipt confirms delivery, and DeviceNotRegistered removes stale subscription without claiming delivery.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: push_sent remains unconfirmed on ticket acceptance; successful receipt confirms delivery, and DeviceNotRegistered removes stale subscription without claiming delivery. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-016 — Permanent web-push endpoint failures remove stale subscriptions

**module:** Notifications

**submodule:** Web push cleanup

**feature:** Permanent web-push endpoint failures remove stale subscriptions

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create separate local web-push subscription fixtures returning404,410 and transient503." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** 404/410 stale endpoints are removed; transient failure is not treated as successful delivery or a permanent revoked subscription. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-016

**source reference:** docs/features/notifications-and-alerts.md; apps/api/src/services/notification/push.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** 404/410 stale endpoints are removed; transient failure is not treated as successful delivery or a permanent revoked subscription.

**applicability:** Current implementation

1. Create separate local web-push subscription fixtures returning404,410 and transient503.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Deliver one notification to each and inspect subscription retention, delivery flags and retries.
   Expected: 404/410 stale endpoints are removed; transient failure is not treated as successful delivery or a permanent revoked subscription.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: 404/410 stale endpoints are removed; transient failure is not treated as successful delivery or a permanent revoked subscription. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-017 — Notification links cannot restore inaccessible objects after role or branch change

**module:** Notifications

**submodule:** Deep-link authorization

**feature:** Notification links cannot restore inaccessible objects after role or branch change

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Capture ORDER, CONVERSATION and INVOICE notification links for A, then revoke corresponding view permission or switch branch." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** The destination applies current authentication/tenant/domain guards; notification metadata is not an authorization grant and no old object data flashes. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Deep links / isolation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-017

**source reference:** docs/features/notifications-and-alerts.md; apps/api/src/services/notification/scoped-notifications.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** The destination applies current authentication/tenant/domain guards; notification metadata is not an authorization grant and no old object data flashes.

**applicability:** Current implementation

1. Capture ORDER, CONVERSATION and INVOICE notification links for A, then revoke corresponding view permission or switch branch.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Open each stale in-app/push link in web and separately on Android/iOS builds where available.
   Expected: The destination applies current authentication/tenant/domain guards; notification metadata is not an authorization grant and no old object data flashes.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: The destination applies current authentication/tenant/domain guards; notification metadata is not an authorization grant and no old object data flashes. No unrelated tenant records or real external recipients are affected.

## QA-COV-NOTIF-018 — Outbound tenant webhook rejects private or unsafe destinations

**module:** Notifications

**submodule:** Webhook destination

**feature:** Outbound tenant webhook rejects private or unsafe destinations

**application platform:** Cross-platform

**user role:** Restaurant/Supplier fixture user with the scenario reference-domain permission

**required subscription:** notification_center enabled; exact channel plan entitlement recorded per scenario

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use an entitled webhook fixture and only controlled local DNS/HTTP harness; never probe a real internal network." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** SSRF protections reject unsafe destinations/redirects before sensitive network access; the allowed request carries the configured signature and remains tenant-scoped. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** SSRF / webhook security

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-NOTIF-018

**source reference:** apps/api/src/routes/notifications.routes.js:301; apps/api/src/services/notification/webhook.js; apps/api/src/lib/ssrf-guard.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** SSRF protections reject unsafe destinations/redirects before sensitive network access; the allowed request carries the configured signature and remains tenant-scoped.

**applicability:** Current implementation

1. Use an entitled webhook fixture and only controlled local DNS/HTTP harness; never probe a real internal network.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt loopback/private/link-local and public-host-to-private redirect destinations; send a permitted inert sandbox event to an allowed controlled destination.
   Expected: SSRF protections reject unsafe destinations/redirects before sensitive network access; the allowed request carries the configured signature and remains tenant-scoped.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: SSRF protections reject unsafe destinations/redirects before sensitive network access; the allowed request carries the configured signature and remains tenant-scoped. No unrelated tenant records or real external recipients are affected.
