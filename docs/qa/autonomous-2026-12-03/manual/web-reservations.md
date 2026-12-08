# Web Reservations

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 3; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-RES-001 — Book the only two-seat table and undo the booking through the guest portal

**module:** Reservations

**submodule:** Executed critical scenarios

**feature:** Guest capacity and cancellation

**application platform:** Web

**user role:** Guest

**required subscription:** Restaurant with enabled Reservations

**preconditions:** [   "Named QA restaurant, one active table seating two" ]

**test data:** {   "partySize": 2 }

**expected result:** Availability returns to two seats; exactly the booked record is CANCELLED

**actual result:** Guest submitted and canceled the exact reservation. The slot was unavailable while booked and capacity returned to two. PostgreSQL confirmed CANCELLED (reverified 2026-12-07).

**priority:** P1

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS

**evidence:** [   "evidence/web/public-business-final.log",   "evidence/web/real-reservation-results.json",   "evidence/web/real-public-database.json",   "evidence/web/retest-2026-12-07/real-reservation-results.json",   "evidence/web/retest-2026-12-07/real-public-database.json" ]

**related bug id:** 

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS

**requirement id:** REQ-QA-RES-001

**source reference:** tests/qa/real-public.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Check capacity for two guests and choose a live slot
   Expected: Two seats available; submit disabled before contact fields

2. Submit valid reservation contact fields
   Expected: Reservation created and the two-seat slot becomes unavailable

3. Cancel from the manage page
   Expected: Availability returns to two seats; exactly the booked record is CANCELLED

## QA-COV-RES-018 — Stale availability cannot restore an old slot or deposit acknowledgment

**module:** Reservations

**submodule:** Availability races

**feature:** Stale availability cannot restore an old slot or deposit acknowledgment

**application platform:** Web

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use a browser fixture that delays response for restaurant/date/party selectionA and returns selectionB first." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Selection change clears slot/deposit acknowledgment; late A data cannot restore an outdated confirmation or make B booking submit stale inputs. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** UI race / stale data

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-018

**source reference:** docs/features/reservations-foh.md; apps/web/src/pages/PublicReservationPortal.tsx

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Selection change clears slot/deposit acknowledgment; late A data cannot restore an outdated confirmation or make B booking submit stale inputs.

**applicability:** Current implementation

1. Use a browser fixture that delays response for restaurant/date/party selectionA and returns selectionB first.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Choose slotA and acknowledge deposit; change date/party/restaurant toB while A request remains pending; release old A response.
   Expected: Selection change clears slot/deposit acknowledgment; late A data cannot restore an outdated confirmation or make B booking submit stale inputs.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Selection change clears slot/deposit acknowledgment; late A data cannot restore an outdated confirmation or make B booking submit stale inputs. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-019 — Public booking guard prevents rapid duplicate submission

**module:** Reservations

**submodule:** Double submission

**feature:** Public booking guard prevents rapid duplicate submission

**application platform:** Web

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Choose a valid slot/contact/deposit acknowledgment and delay the create response in an isolated browser fixture." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** One request is in flight and one booking is created for the initial submission; failure leaves recoverable form state rather than phantom success or an unnoticed duplicate. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Duplicate submission

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-019

**source reference:** docs/features/reservations-foh.md; apps/web/src/pages/PublicReservationPortal.tsx

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** One request is in flight and one booking is created for the initial submission; failure leaves recoverable form state rather than phantom success or an unnoticed duplicate.

**applicability:** Current implementation

1. Choose a valid slot/contact/deposit acknowledgment and delay the create response in an isolated browser fixture.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Double-tap/click confirm rapidly, press Enter and retry only after a visible failure response.
   Expected: One request is in flight and one booking is created for the initial submission; failure leaves recoverable form state rather than phantom success or an unnoticed duplicate.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: One request is in flight and one booking is created for the initial submission; failure leaves recoverable form state rather than phantom success or an unnoticed duplicate. No unrelated tenant records or real external recipients are affected.
