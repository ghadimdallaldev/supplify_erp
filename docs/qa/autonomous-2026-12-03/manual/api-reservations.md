# API Reservations

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-COV-RES-022 — Reservation reminder checks current status at claim time

**module:** Reservations

**submodule:** Message claim race

**feature:** Reservation reminder checks current status at claim time

**application platform:** API

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare a due T-24h/T-2h reminder and post-complete review invite with local email/WhatsApp sinks; pause job before claim." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only still-eligible current statuses receive a claimed message; cancellation/revocation is respected and repeated cron execution does not deliver duplicate reminder/review invites. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Background race / deduplication

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-022

**source reference:** docs/features/reservations-foh.md; apps/api/src/jobs/reservation-guest-comms.job.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only still-eligible current statuses receive a claimed message; cancellation/revocation is respected and repeated cron execution does not deliver duplicate reminder/review invites.

**applicability:** Current implementation

1. Prepare a due T-24h/T-2h reminder and post-complete review invite with local email/WhatsApp sinks; pause job before claim.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Cancel or change reservation eligibility before releasing the claim; run job twice at the same clock.
   Expected: Only still-eligible current statuses receive a claimed message; cancellation/revocation is respected and repeated cron execution does not deliver duplicate reminder/review invites.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only still-eligible current statuses receive a claimed message; cancellation/revocation is respected and repeated cron execution does not deliver duplicate reminder/review invites. No unrelated tenant records or real external recipients are affected.
