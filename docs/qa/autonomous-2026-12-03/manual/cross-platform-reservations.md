# Cross-platform Reservations

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 20; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-COV-RES-001 — Automatic seating chooses one fitting free table before combining tables

**module:** Reservations

**submodule:** Table selection

**feature:** Automatic seating chooses one fitting free table before combining tables

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Configure free tables capacities4,2,2 at one future slot and restaurant seating duration90minutes." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Party4 takes one fitting capacity4 table before combining2+2; larger party uses a valid available combination rather than confirming without seating. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-001

**source reference:** docs/features/reservations-foh.md; apps/api/src/lib/reservation-availability.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Party4 takes one fitting capacity4 table before combining2+2; larger party uses a valid available combination rather than confirming without seating.

**applicability:** Current implementation

1. Configure free tables capacities4,2,2 at one future slot and restaurant seating duration90minutes.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Book party4 without explicit table assignment and inspect reservation_table links; separately book a party requiring a combination.
   Expected: Party4 takes one fitting capacity4 table before combining2+2; larger party uses a valid available combination rather than confirming without seating.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Party4 takes one fitting capacity4 table before combining2+2; larger party uses a valid available combination rather than confirming without seating. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-002 — Public booking cannot shorten configured seating duration

**module:** Reservations

**submodule:** Duration policy

**feature:** Public booking cannot shorten configured seating duration

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Set durationMinutes90 and one capacity4 table free at18:00." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "configured_minutes": 90,   "guest_minutes": 10 }

**expected result:** Server uses configured90minute seating window, assigns a free table and rejects overlapping18:30 capacity; guest duration cannot bypass occupancy. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-002

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/public.routes.js:506

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Server uses configured90minute seating window, assigns a free table and rejects overlapping18:30 capacity; guest duration cannot bypass occupancy.

**applicability:** Current implementation

1. Set durationMinutes90 and one capacity4 table free at18:00.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST public reservation party4 at18:00 with durationMinutes10, then request a conflicting18:30 booking.
   Expected: Server uses configured90minute seating window, assigns a free table and rejects overlapping18:30 capacity; guest duration cannot bypass occupancy.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Server uses configured90minute seating window, assigns a free table and rejects overlapping18:30 capacity; guest duration cannot bypass occupancy. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-003 — Assigned seating below ninety-percent occupancy confirms and at threshold holds pending

**module:** Reservations

**submodule:** Occupancy status

**feature:** Assigned seating below ninety-percent occupancy confirms and at threshold holds pending

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Configure total restaurant capacity20 and fixtures whose post-booking occupancy is respectively17 and18 with a free fitting table." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "total_capacity": 20,   "below_covers": 17,   "threshold_covers": 18 }

**expected result:** Below90percent table-backed occupancy is CONFIRMED; at/above90percent is held PENDING; WAITLIST is reserved for no fitting free table rather than high occupancy alone. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-003

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/reservations.routes.js:537

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Below90percent table-backed occupancy is CONFIRMED; at/above90percent is held PENDING; WAITLIST is reserved for no fitting free table rather than high occupancy alone.

**applicability:** Current implementation

1. Configure total restaurant capacity20 and fixtures whose post-booking occupancy is respectively17 and18 with a free fitting table.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Create the same eligible table-backed booking in each reset fixture and inspect status.
   Expected: Below90percent table-backed occupancy is CONFIRMED; at/above90percent is held PENDING; WAITLIST is reserved for no fitting free table rather than high occupancy alone.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Below90percent table-backed occupancy is CONFIRMED; at/above90percent is held PENDING; WAITLIST is reserved for no fitting free table rather than high occupancy alone. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-004 — Only pending, confirmed and seated reservations consume room capacity

**module:** Reservations

**submodule:** Capacity statuses

**feature:** Only pending, confirmed and seated reservations consume room capacity

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create equal-party fixtures across PENDING,CONFIRMED,SEATED,COMPLETED,CANCELLED,NO_SHOW and WAITLIST at the same slot." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only PENDING/CONFIRMED/SEATED contribute capacity usage; completed/cancelled/no-show/waitlist records do not prevent free seating. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-004

**source reference:** apps/api/src/lib/reservation-availability.js:9; docs/features/reservations-foh.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only PENDING/CONFIRMED/SEATED contribute capacity usage; completed/cancelled/no-show/waitlist records do not prevent free seating.

**applicability:** Current implementation

1. Create equal-party fixtures across PENDING,CONFIRMED,SEATED,COMPLETED,CANCELLED,NO_SHOW and WAITLIST at the same slot.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read public availability and board cover totals; change one live reservation to a released terminal state.
   Expected: Only PENDING/CONFIRMED/SEATED contribute capacity usage; completed/cancelled/no-show/waitlist records do not prevent free seating.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only PENDING/CONFIRMED/SEATED contribute capacity usage; completed/cancelled/no-show/waitlist records do not prevent free seating. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-005 — A booking ending exactly at the next start does not overlap

**module:** Reservations

**submodule:** Overlap boundary

**feature:** A booking ending exactly at the next start does not overlap

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Assign one table to18:00→19:30 reservation with default90minute duration." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "first_start": "18:00",   "first_end": "19:30",   "overlap_start": "19:29",   "adjacent_start": "19:30" }

**expected result:** 19:29 overlaps and is refused/no available table;19:30 may use the released table with no false conflict. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-005

**source reference:** docs/features/reservations-foh.md; apps/api/src/lib/reservation-availability.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** 19:29 overlaps and is refused/no available table;19:30 may use the released table with no false conflict.

**applicability:** Current implementation

1. Assign one table to18:00→19:30 reservation with default90minute duration.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt a new same-table19:29 booking and a19:30 booking in reset fixtures.
   Expected: 19:29 overlaps and is refused/no available table;19:30 may use the released table with no false conflict.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: 19:29 overlaps and is refused/no available table;19:30 may use the released table with no false conflict. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-006 — One guest cannot hold overlapping bookings through create, reschedule or waitlist acceptance

**module:** Reservations

**submodule:** Guest double-booking

**feature:** One guest cannot hold overlapping bookings through create, reschedule or waitlist acceptance

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Give one guest a live18:00→19:30 booking and keep another table otherwise free; prepare a manage token and waitlist offer for an overlapping slot." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Every path rejects overlapping reservations for the same guest despite spare tables; no alternate public entry bypasses the guest conflict check. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Concurrency / consistency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-006

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/public.routes.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Every path rejects overlapping reservations for the same guest despite spare tables; no alternate public entry bypasses the guest conflict check.

**applicability:** Current implementation

1. Give one guest a live18:00→19:30 booking and keep another table otherwise free; prepare a manage token and waitlist offer for an overlapping slot.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt second booking, online reschedule into overlap and waitlist offer acceptance using the same guest identity.
   Expected: Every path rejects overlapping reservations for the same guest despite spare tables; no alternate public entry bypasses the guest conflict check.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Every path rejects overlapping reservations for the same guest despite spare tables; no alternate public entry bypasses the guest conflict check. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-007 — Restaurant and branch blackouts apply to public and host creation

**module:** Reservations

**submodule:** Blackout scope

**feature:** Restaurant and branch blackouts apply to public and host creation

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create restaurant-wide blackout onDec5 and branchA1-only blackout onDec6; retain branchA2." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Restaurant blackout blocks both entry paths for all branches; branch blackout blocks A1 only; no closed-day waitlist action is offered. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-007

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/reservations.routes.js:1400

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Restaurant blackout blocks both entry paths for all branches; branch blackout blocks A1 only; no closed-day waitlist action is offered.

**applicability:** Current implementation

1. Create restaurant-wide blackout onDec5 and branchA1-only blackout onDec6; retain branchA2.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read availability and try public/host bookings on each date and branch.
   Expected: Restaurant blackout blocks both entry paths for all branches; branch blackout blocks A1 only; no closed-day waitlist action is offered.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Restaurant blackout blocks both entry paths for all branches; branch blackout blocks A1 only; no closed-day waitlist action is offered. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-008 — Positive fixed or percent deposit requires explicit acknowledgment without charging

**module:** Reservations

**submodule:** Deposit acknowledgment

**feature:** Positive fixed or percent deposit requires explicit acknowledgment without charging

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Configure a fixed20 deposit and separate10percent policy; use a local gateway-call counter expected to remain zero." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "fixed_deposit": 20,   "percent_deposit": 10 }

**expected result:** Availability says depositRequired=true and shows actual policy; missing acknowledgment returns400 DEPOSIT_ACK_REQUIRED; acknowledgment allows eligible booking but is not a payment or charge. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-008

**source reference:** apps/api/src/lib/reservation-policy.js:36; docs/features/reservations-foh.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Availability says depositRequired=true and shows actual policy; missing acknowledgment returns400 DEPOSIT_ACK_REQUIRED; acknowledgment allows eligible booking but is not a payment or charge.

**applicability:** Current implementation

1. Configure a fixed20 deposit and separate10percent policy; use a local gateway-call counter expected to remain zero.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read availability, submit booking without depositAcknowledged then with true; inspect policy UI and gateway calls.
   Expected: Availability says depositRequired=true and shows actual policy; missing acknowledgment returns400 DEPOSIT_ACK_REQUIRED; acknowledgment allows eligible booking but is not a payment or charge.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Availability says depositRequired=true and shows actual policy; missing acknowledgment returns400 DEPOSIT_ACK_REQUIRED; acknowledgment allows eligible booking but is not a payment or charge. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-009 — Zero-valued deposit does not require a fake payment acknowledgment

**module:** Reservations

**submodule:** Zero deposit

**feature:** Zero-valued deposit does not require a fake payment acknowledgment

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Configure fixed0,percent0 and mode none in separate fixtures." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "deposit_values": [     0,     0   ] }

**expected result:** depositRequired=false, no misleading amount/mandatory checkbox appears and eligible booking succeeds without any charge. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-009

**source reference:** apps/api/src/lib/reservation-availability.js:41; docs/features/reservations-foh.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** depositRequired=false, no misleading amount/mandatory checkbox appears and eligible booking succeeds without any charge.

**applicability:** Current implementation

1. Configure fixed0,percent0 and mode none in separate fixtures.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read availability and submit eligible bookings without acknowledgment; inspect the public checkbox/amount and provider calls.
   Expected: depositRequired=false, no misleading amount/mandatory checkbox appears and eligible booking succeeds without any charge.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: depositRequired=false, no misleading amount/mandatory checkbox appears and eligible booking succeeds without any charge. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-010 — Guest cancellation accepts exact policy boundary but rejects inside the window

**module:** Reservations

**submodule:** Cancellation boundary

**feature:** Guest cancellation accepts exact policy boundary but rejects inside the window

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Set cancelWindowHours2 and a pending future booking; fix clock to exactly120minutes, then119minutes59seconds before start." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "cancel_window_hours": 2 }

**expected result:** Exact2hour boundary is permitted; inside2hours/past/invalid date is denied without releasing seating. Record actual response and state for each boundary. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Time boundary

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-010

**source reference:** apps/api/src/lib/reservation-policy.js:13

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Exact2hour boundary is permitted; inside2hours/past/invalid date is denied without releasing seating. Record actual response and state for each boundary.

**applicability:** Current implementation

1. Set cancelWindowHours2 and a pending future booking; fix clock to exactly120minutes, then119minutes59seconds before start.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Cancel through POST /api/public/reservations/manage/cancel in reset fixtures; repeat with an invalid scheduled date control in policy integration.
   Expected: Exact2hour boundary is permitted; inside2hours/past/invalid date is denied without releasing seating. Record actual response and state for each boundary.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Exact2hour boundary is permitted; inside2hours/past/invalid date is denied without releasing seating. Record actual response and state for each boundary. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-011 — Guest cancel applies only while reservation remains cancellable

**module:** Reservations

**submodule:** Cancellation state race

**feature:** Guest cancel applies only while reservation remains cancellable

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use a valid guest manage token for PENDING,CONFIRMED,WAITLIST and a separately SEATED booking; synchronize a status change with cancel." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only still-PENDING/CONFIRMED/WAITLIST states may self-cancel; a stale read cannot cancel SEATED/COMPLETED records and release occupied seating. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Concurrency / state machine

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-011

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/public.routes.js:1352

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only still-PENDING/CONFIRMED/WAITLIST states may self-cancel; a stale read cannot cancel SEATED/COMPLETED records and release occupied seating.

**applicability:** Current implementation

1. Use a valid guest manage token for PENDING,CONFIRMED,WAITLIST and a separately SEATED booking; synchronize a status change with cancel.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt guest cancellation and race host seating versus guest cancel.
   Expected: Only still-PENDING/CONFIRMED/WAITLIST states may self-cancel; a stale read cannot cancel SEATED/COMPLETED records and release occupied seating.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only still-PENDING/CONFIRMED/WAITLIST states may self-cancel; a stale read cannot cancel SEATED/COMPLETED records and release occupied seating. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-012 — Public reschedule chooses a free table at the target time

**module:** Reservations

**submodule:** Reschedule seating

**feature:** Public reschedule chooses a free table at the target time

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Book guest on T1 at18:00; T1 is occupied by another live reservation at20:00 while fitting T2 is free." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Moved booking uses an eligible free table at20:00 and full configured duration; it does not keep conflicting T1 and old slot seating is released atomically. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-012

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/public.routes.js:1471

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Moved booking uses an eligible free table at20:00 and full configured duration; it does not keep conflicting T1 and old slot seating is released atomically.

**applicability:** Current implementation

1. Book guest on T1 at18:00; T1 is occupied by another live reservation at20:00 while fitting T2 is free.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Reschedule the original to20:00 online and inspect old/new reservation_table occupancy and configured duration.
   Expected: Moved booking uses an eligible free table at20:00 and full configured duration; it does not keep conflicting T1 and old slot seating is released atomically.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Moved booking uses an eligible free table at20:00 and full configured duration; it does not keep conflicting T1 and old slot seating is released atomically. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-013 — Seated, completed and cancelled bookings cannot be moved online

**module:** Reservations

**submodule:** Terminal reschedule

**feature:** Seated, completed and cancelled bookings cannot be moved online

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Retain valid manage tokens for SEATED,COMPLETED,CANCELLED and CONFIRMED bookings." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Terminal/in-progress states listed by policy are rejected without new table links; eligible confirmed booking follows normal availability and guest-conflict checks. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-013

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/public.routes.js:1471

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Terminal/in-progress states listed by policy are rejected without new table links; eligible confirmed booking follows normal availability and guest-conflict checks.

**applicability:** Current implementation

1. Retain valid manage tokens for SEATED,COMPLETED,CANCELLED and CONFIRMED bookings.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST reschedule into the same otherwise available future slot for each reset fixture.
   Expected: Terminal/in-progress states listed by policy are rejected without new table links; eligible confirmed booking follows normal availability and guest-conflict checks.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Terminal/in-progress states listed by policy are rejected without new table links; eligible confirmed booking follows normal availability and guest-conflict checks. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-014 — Completed status is terminal and repeated completion does not count another visit

**module:** Reservations

**submodule:** Visit counters

**feature:** Completed status is terminal and repeated completion does not count another visit

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create one guest with visits0 and an eligible live reservation; capture notification count." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Guest visits increments exactly once; completion is terminal and repeated/no-op updates do not duplicate visit, review invite or waitlist side effects. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-014

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/reservations.routes.js:940

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Guest visits increments exactly once; completion is terminal and repeated/no-op updates do not duplicate visit, review invite or waitlist side effects.

**applicability:** Current implementation

1. Create one guest with visits0 and an eligible live reservation; capture notification count.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Complete it once, repeat the same completion and attempt changing completed status.
   Expected: Guest visits increments exactly once; completion is terminal and repeated/no-op updates do not duplicate visit, review invite or waitlist side effects.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Guest visits increments exactly once; completion is terminal and repeated/no-op updates do not duplicate visit, review invite or waitlist side effects. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-015 — Restoring cancelled or no-show booking rechecks tables and reverses no-show count once

**module:** Reservations

**submodule:** Restore capacity

**feature:** Restoring cancelled or no-show booking rechecks tables and reverses no-show count once

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare a NO_SHOW guest count1 and CANCELLED booking with table now occupied, plus a reset fixture with free capacity." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Occupied/insufficient seating prevents restoration; valid NO_SHOW restoration decrements no-show count once, retains correct guest visit count and does not double-notify. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-015

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/reservations.routes.js:940

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Occupied/insufficient seating prevents restoration; valid NO_SHOW restoration decrements no-show count once, retains correct guest visit count and does not double-notify.

**applicability:** Current implementation

1. Prepare a NO_SHOW guest count1 and CANCELLED booking with table now occupied, plus a reset fixture with free capacity.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Restore to CONFIRMED/PENDING through host status change, first while blocked then when free; repeat no-op update.
   Expected: Occupied/insufficient seating prevents restoration; valid NO_SHOW restoration decrements no-show count once, retains correct guest visit count and does not double-notify.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Occupied/insufficient seating prevents restoration; valid NO_SHOW restoration decrements no-show count once, retains correct guest visit count and does not double-notify. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-016 — Only completed visits contribute visit/VIP history

**module:** Reservations

**submodule:** Guest intelligence

**feature:** Only completed visits contribute visit/VIP history

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create guestA with only NO_SHOW records and guestB with completed visits plus an upcoming confirmed booking." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** No-show-only guest is not treated as a completed visitor/VIP; completed visits and no-shows remain separate, and upcoming pending/confirmed booking remains visible for follow-up. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-016

**source reference:** docs/features/reservations-foh.md; apps/api/src/services/reservation-guest-reviews.service.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** No-show-only guest is not treated as a completed visitor/VIP; completed visits and no-shows remain separate, and upcoming pending/confirmed booking remains visible for follow-up.

**applicability:** Current implementation

1. Create guestA with only NO_SHOW records and guestB with completed visits plus an upcoming confirmed booking.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Inspect guest intelligence, visits/no-shows, VIP indicator and upcoming follow-up lists.
   Expected: No-show-only guest is not treated as a completed visitor/VIP; completed visits and no-shows remain separate, and upcoming pending/confirmed booking remains visible for follow-up.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: No-show-only guest is not treated as a completed visitor/VIP; completed visits and no-shows remain separate, and upcoming pending/confirmed booking remains visible for follow-up. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-017 — Board, public slots and manage dates use restaurant local day

**module:** Reservations

**submodule:** Local calendar

**feature:** Board, public slots and manage dates use restaurant local day

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Set Asia/Beirut timezone with a booking just after local midnight whose UTC timestamp is on the previous date; operating hours include19:00." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Booking belongs to its restaurant-local day,19:00 opening is displayed as local19:00 and all entry points resolve the same intended instant. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Timezone

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-017

**source reference:** docs/features/reservations-foh.md; apps/api/src/lib/reservation-board-date.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Booking belongs to its restaurant-local day,19:00 opening is displayed as local19:00 and all entry points resolve the same intended instant.

**applicability:** Current implementation

1. Set Asia/Beirut timezone with a booking just after local midnight whose UTC timestamp is on the previous date; operating hours include19:00.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read board day, open public date/slot and reschedule via manage; compare stored instants and labels.
   Expected: Booking belongs to its restaurant-local day,19:00 opening is displayed as local19:00 and all entry points resolve the same intended instant.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Booking belongs to its restaurant-local day,19:00 opening is displayed as local19:00 and all entry points resolve the same intended instant. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-020 — Closed, blackout, invalid-party and past-only availability do not offer waitlist

**module:** Reservations

**submodule:** Waitlist eligibility

**feature:** Closed, blackout, invalid-party and past-only availability do not offer waitlist

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare separate closed-day, blackout, below-min/above-max party, past-only and genuinely-full-future fixtures." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Ineligible conditions do not expose or accept a misleading waitlist action; eligible future full slot requires valid name/phone and retains the future chosen date. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-020

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/public.routes.js:680

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Ineligible conditions do not expose or accept a misleading waitlist action; eligible future full slot requires valid name/phone and retains the future chosen date.

**applicability:** Current implementation

1. Prepare separate closed-day, blackout, below-min/above-max party, past-only and genuinely-full-future fixtures.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read public availability and attempt waitlist using the same chosen date; include missing real name/phone.
   Expected: Ineligible conditions do not expose or accept a misleading waitlist action; eligible future full slot requires valid name/phone and retains the future chosen date.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Ineligible conditions do not expose or accept a misleading waitlist action; eligible future full slot requires valid name/phone and retains the future chosen date. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-021 — Waitlist offer acceptance locks restaurant and rechecks free seating

**module:** Reservations

**submodule:** Offer acceptance race

**feature:** Waitlist offer acceptance locks restaurant and rechecks free seating

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create an unexpired offer for one free table and synchronize another booking consuming it; retain configured90minute duration." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Locking/recheck prevents overselling; acceptance only succeeds with current eligible seating and guest nonoverlap, uses configured duration and cannot create another booking on replay. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Concurrency / idempotency

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-021

**source reference:** docs/features/reservations-foh.md; apps/api/src/routes/public.routes.js:760

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Locking/recheck prevents overselling; acceptance only succeeds with current eligible seating and guest nonoverlap, uses configured duration and cannot create another booking on replay.

**applicability:** Current implementation

1. Create an unexpired offer for one free table and synchronize another booking consuming it; retain configured90minute duration.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Race offer acceptance with the competing booking, then replay the acceptance token.
   Expected: Locking/recheck prevents overselling; acceptance only succeeds with current eligible seating and guest nonoverlap, uses configured duration and cannot create another booking on replay.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Locking/recheck prevents overselling; acceptance only succeeds with current eligible seating and guest nonoverlap, uses configured duration and cannot create another booking on replay. No unrelated tenant records or real external recipients are affected.

## QA-COV-RES-023 — Missing and repeated local reservation times need explicit acceptance policy

**module:** Reservations

**submodule:** DST decision

**feature:** Missing and repeated local reservation times need explicit acceptance policy

**application platform:** Cross-platform

**user role:** Restaurant host with RESERVATIONS_VIEW/CREATE/EDIT and separate guest

**required subscription:** reservations enabled; restaurant public/host fixture configured explicitly

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use runtime tzdb to obtain real Asia/Beirut transition dates; prepare nonexistent and repeated local slots with both UTC interpretations." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** A single approved reject/disambiguate/fold policy must define acceptance consistently. Observing whichever instant current Intl conversion picks is not sufficient to mark DST behavior correct. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Requirements decision / DST

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-RES-023

**source reference:** docs/features/reservations-foh.md; apps/api/src/lib/reservation-board-date.js; apps/api/src/lib/reservation-booking-hours.js

**requirements review:** DECISION REQUIRED — Reviewed documentation establishes restaurant timezone but does not fully specify missing/repeated local-time fold behavior.

**requirement state:** DECISION REQUIRED

**decision required:** Reviewed documentation establishes restaurant timezone but does not fully specify missing/repeated local-time fold behavior.

**oracle:** A single approved reject/disambiguate/fold policy must define acceptance consistently. Observing whichever instant current Intl conversion picks is not sufficient to mark DST behavior correct.

**applicability:** Requirement decision must be resolved before a behavioral PASS can be recorded

1. Use runtime tzdb to obtain real Asia/Beirut transition dates; prepare nonexistent and repeated local slots with both UTC interpretations.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Compare host/public/online manage interpretation and record exactly which instant is persisted for each ambiguous wall-clock input.
   Expected: A single approved reject/disambiguate/fold policy must define acceptance consistently. Observing whichever instant current Intl conversion picks is not sufficient to mark DST behavior correct.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: A single approved reject/disambiguate/fold policy must define acceptance consistently. Observing whichever instant current Intl conversion picks is not sufficient to mark DST behavior correct. No unrelated tenant records or real external recipients are affected.
