# Cross-platform Staff & Payroll

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 18; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-COV-STAFF-001 — STAFF_PORTAL identity is restricted to self-service

**module:** Staff & Payroll

**submodule:** Portal boundary

**feature:** STAFF_PORTAL identity is restricted to self-service

**application platform:** Cross-platform

**user role:** STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create linked STAFF_PORTAL userA, ordinary restaurant manager and foreign employeeB." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** A can use only allowed self/auth endpoints and its linked profile; platform/team administration and foreign staff data stay denied. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Authorization / portal isolation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-001

**source reference:** docs/features/staff-portal.md; apps/api/src/lib/staff-portal-auth.js:23

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** A can use only allowed self/auth endpoints and its linked profile; platform/team administration and foreign staff data stay denied.

**applicability:** Current implementation

1. Create linked STAFF_PORTAL userA, ordinary restaurant manager and foreign employeeB.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Sign A in through /staff/login; call /api/staff/self dashboard/time entries and then /api/staff/members plus /app and unrelated tenant API URLs.
   Expected: A can use only allowed self/auth endpoints and its linked profile; platform/team administration and foreign staff data stay denied.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: A can use only allowed self/auth endpoints and its linked profile; platform/team administration and foreign staff data stay denied. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-002 — Linking platform user to operational staff preserves platform role

**module:** Staff & Payroll

**submodule:** Dual identity

**feature:** Linking platform user to operational staff preserves platform role

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Link an existing RESTAURANT team user to one ACTIVE staff_member with portal_access_enabled=true." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Platform role/RBAC is not converted to STAFF_PORTAL; self-service still scopes to the linked staff row, not to arbitrary staffId payloads. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-002

**source reference:** docs/features/staff-portal.md; apps/api/src/lib/staff-portal-auth.js:53

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Platform role/RBAC is not converted to STAFF_PORTAL; self-service still scopes to the linked staff row, not to arbitrary staffId payloads.

**applicability:** Current implementation

1. Link an existing RESTAURANT team user to one ACTIVE staff_member with portal_access_enabled=true.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Use /login for authorized /app work, then call /api/staff/self/* and inspect app_user role and linked self data.
   Expected: Platform role/RBAC is not converted to STAFF_PORTAL; self-service still scopes to the linked staff row, not to arbitrary staffId payloads.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Platform role/RBAC is not converted to STAFF_PORTAL; self-service still scopes to the linked staff row, not to arbitrary staffId payloads. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-003 — Two simultaneous clock-ins cannot create two open punches

**module:** Staff & Payroll

**submodule:** Punch concurrency

**feature:** Two simultaneous clock-ins cannot create two open punches

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use one ACTIVE employee with no open entry and no approved PTO on the clock-in day." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Exactly one OPEN punch remains; concurrent/repeated attempts are refused with usable conflict feedback and do not double-count hours. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Concurrency / attendance

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-003

**source reference:** docs/features/staff-portal.md; apps/api/src/services/staff-portal-self.service.js:171

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Exactly one OPEN punch remains; concurrent/repeated attempts are refused with usable conflict feedback and do not double-count hours.

**applicability:** Current implementation

1. Use one ACTIVE employee with no open entry and no approved PTO on the clock-in day.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Race two self check-in requests, then retry via normal UI; query OPEN staff_time_entry rows.
   Expected: Exactly one OPEN punch remains; concurrent/repeated attempts are refused with usable conflict feedback and do not double-count hours.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Exactly one OPEN punch remains; concurrent/repeated attempts are refused with usable conflict feedback and do not double-count hours. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-004 — Clock-out rejects invalid time and excessive break

**module:** Staff & Payroll

**submodule:** Clock-out validation

**feature:** Clock-out rejects invalid time and excessive break

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create a fixture punch clocked in at09:00 with controlled now12:00 local." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "clock_in": "09:00",   "now": "12:00",   "valid_out": "10:00",   "valid_break_minutes": 15,   "expected_work_hours": 0.75 }

**expected result:** Clock-out before clock-in, in the future and break exceeding elapsed work are rejected; valid close yields45minutes work and cannot be closed again. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-004

**source reference:** docs/features/staff-portal.md; apps/api/src/routes/staff/staff.shared.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Clock-out before clock-in, in the future and break exceeding elapsed work are rejected; valid close yields45minutes work and cannot be closed again.

**applicability:** Current implementation

1. Create a fixture punch clocked in at09:00 with controlled now12:00 local.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt clock-out08:59,12:01 and10:00 with61minute break; then close at10:00 with15minute break through the supported manager API.
   Expected: Clock-out before clock-in, in the future and break exceeding elapsed work are rejected; valid close yields45minutes work and cannot be closed again.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Clock-out before clock-in, in the future and break exceeding elapsed work are rejected; valid close yields45minutes work and cannot be closed again. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-005 — Employee cannot check out another staff member entry

**module:** Staff & Payroll

**submodule:** Own records

**feature:** Employee cannot check out another staff member entry

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create A and B ACTIVE staff and separate open entries, including another restaurant entry." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Foreign entries are not changed or disclosed; A can close only its own authorized open entry. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-005

**source reference:** apps/api/src/services/staff-portal-self.service.js:230

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Foreign entries are not changed or disclosed; A can close only its own authorized open entry.

**applicability:** Current implementation

1. Create A and B ACTIVE staff and separate open entries, including another restaurant entry.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. As A call self check-out using B entry IDs and then A own entry.
   Expected: Foreign entries are not changed or disclosed; A can close only its own authorized open entry.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Foreign entries are not changed or disclosed; A can close only its own authorized open entry. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-006 — Zero-length shift is invalid and overnight shift ends next day

**module:** Staff & Payroll

**submodule:** Shift window

**feature:** Zero-length shift is invalid and overnight shift ends next day

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare one ACTIVE staff member, date2026-12-05 and no overlaps/PTO." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "date": "2026-12-05",   "overnight_start": "22:00",   "overnight_end": "02:00" }

**expected result:** Equal times are rejected;22:00→02:00 is a4hour next-day shift and is displayed/checked for overlaps across midnight. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-006

**source reference:** docs/features/staff-portal.md; apps/api/src/routes/staff/staff.shared.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Equal times are rejected;22:00→02:00 is a4hour next-day shift and is displayed/checked for overlaps across midnight.

**applicability:** Current implementation

1. Prepare one ACTIVE staff member, date2026-12-05 and no overlaps/PTO.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Create09:00→09:00 and22:00→02:00 shifts through /api/staff/shifts; view next-day calendar.
   Expected: Equal times are rejected;22:00→02:00 is a4hour next-day shift and is displayed/checked for overlaps across midnight.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Equal times are rejected;22:00→02:00 is a4hour next-day shift and is displayed/checked for overlaps across midnight. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-007 — Non-cancelled shifts block overlap but not an adjacent boundary

**module:** Staff & Payroll

**submodule:** Shift overlap

**feature:** Non-cancelled shifts block overlap but not an adjacent boundary

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create staffA shift09:00→12:00 and a cancelled14:00→16:00 shift." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** True overlap with live shift is refused; touching12:00 boundary and a cancelled-shift-only window do not falsely conflict. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-007

**source reference:** apps/api/src/routes/staff/schedule.js:98; docs/features/staff-portal.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** True overlap with live shift is refused; touching12:00 boundary and a cancelled-shift-only window do not falsely conflict.

**applicability:** Current implementation

1. Create staffA shift09:00→12:00 and a cancelled14:00→16:00 shift.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt11:00→13:00,12:00→14:00 and14:00→16:00 new shifts in reset fixtures.
   Expected: True overlap with live shift is refused; touching12:00 boundary and a cancelled-shift-only window do not falsely conflict.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: True overlap with live shift is refused; touching12:00 boundary and a cancelled-shift-only window do not falsely conflict. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-008 — Approved PTO blocks schedule, clock-in and swap assignment

**module:** Staff & Payroll

**submodule:** Approved time off

**feature:** Approved PTO blocks schedule, clock-in and swap assignment

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Approve PTO for staffA on2026-12-05 and retain an otherwise available shift/cover fixture." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Every path enforces the same approved-time-off restriction; no alternate UI/API path schedules or punches A on the blocked day. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-008

**source reference:** docs/features/staff-portal.md; apps/api/src/routes/staff/schedule.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Every path enforces the same approved-time-off restriction; no alternate UI/API path schedules or punches A on the blocked day.

**applicability:** Current implementation

1. Approve PTO for staffA on2026-12-05 and retain an otherwise available shift/cover fixture.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Try creating/assigning a shift that day, self clock-in and approving a swap onto A.
   Expected: Every path enforces the same approved-time-off restriction; no alternate UI/API path schedules or punches A on the blocked day.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Every path enforces the same approved-time-off restriction; no alternate UI/API path schedules or punches A on the blocked day. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-009 — PTO cannot be approved over an existing shift or time punch

**module:** Staff & Payroll

**submodule:** PTO approval conflict

**feature:** PTO cannot be approved over an existing shift or time punch

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create pending PTO forA on2026-12-05; separately seed an existing live shift and a time punch on that date." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Conflicting approval is refused without changing status or deleting work evidence; conflict-free approval follows normal policy. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-009

**source reference:** docs/features/staff-portal.md; apps/api/src/routes/staff/pto.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Conflicting approval is refused without changing status or deleting work evidence; conflict-free approval follows normal policy.

**applicability:** Current implementation

1. Create pending PTO forA on2026-12-05; separately seed an existing live shift and a time punch on that date.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt APPROVED decision for each conflict and then a conflict-free control.
   Expected: Conflicting approval is refused without changing status or deleting work evidence; conflict-free approval follows normal policy.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Conflicting approval is refused without changing status or deleting work evidence; conflict-free approval follows normal policy. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-010 — Reversed dates and overlapping pending/approved PTO are rejected

**module:** Staff & Payroll

**submodule:** PTO dates

**feature:** Reversed dates and overlapping pending/approved PTO are rejected

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create A pending PTO Dec5–Dec7 and a separate rejected/cancelled control." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Reversed dates and inclusive overlap with A pending/approved dates fail; nonoverlap/other employee is independently evaluated and no foreign staffId can be selected from self-service. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-010

**source reference:** apps/api/src/routes/staff/pto.js:184; docs/features/staff-portal.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Reversed dates and inclusive overlap with A pending/approved dates fail; nonoverlap/other employee is independently evaluated and no foreign staffId can be selected from self-service.

**applicability:** Current implementation

1. Create A pending PTO Dec5–Dec7 and a separate rejected/cancelled control.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Submit end-before-start, Dec7–Dec8 overlap and Dec8–Dec9 nonoverlap requests; repeat as another employee.
   Expected: Reversed dates and inclusive overlap with A pending/approved dates fail; nonoverlap/other employee is independently evaluated and no foreign staffId can be selected from self-service.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Reversed dates and inclusive overlap with A pending/approved dates fail; nonoverlap/other employee is independently evaluated and no foreign staffId can be selected from self-service. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-011 — Inactive or archived staff cannot enter new operational workflows

**module:** Staff & Payroll

**submodule:** Inactive lifecycle

**feature:** Inactive or archived staff cannot enter new operational workflows

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare INACTIVE and ARCHIVED staff with an existing future shift plus an ACTIVE control." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** New scheduling/attendance/PTO/swap assignment is refused for inactive/archived members; cancelling an existing shift remains possible. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-011

**source reference:** docs/features/staff-portal.md; apps/api/src/routes/staff/staff.shared.js

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** New scheduling/attendance/PTO/swap assignment is refused for inactive/archived members; cancelling an existing shift remains possible.

**applicability:** Current implementation

1. Prepare INACTIVE and ARCHIVED staff with an existing future shift plus an ACTIVE control.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt schedule, clock-in, PTO request and swap approval for each; separately cancel their existing shift.
   Expected: New scheduling/attendance/PTO/swap assignment is refused for inactive/archived members; cancelling an existing shift remains possible.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: New scheduling/attendance/PTO/swap assignment is refused for inactive/archived members; cancelling an existing shift remains possible. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-012 — Swap requester must own an uncancelled shift

**module:** Staff & Payroll

**submodule:** Swap requester

**feature:** Swap requester must own an uncancelled shift

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "UseA/B shifts and an A cancelled shift; authenticate A self-service." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only the live own shift is eligible; payload staff IDs cannot transfer requester identity or disclose B shifts. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-012

**source reference:** apps/api/src/services/staff-portal-self.service.js:312; docs/features/staff-portal.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only the live own shift is eligible; payload staff IDs cannot transfer requester identity or disclose B shifts.

**applicability:** Current implementation

1. UseA/B shifts and an A cancelled shift; authenticate A self-service.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Request swaps for B shift, cancelled A shift and live A shift.
   Expected: Only the live own shift is eligible; payload staff IDs cannot transfer requester identity or disclose B shifts.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only the live own shift is eligible; payload staff IDs cannot transfer requester identity or disclose B shifts. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-013 — A swap can be decided once and requires a cover before approval

**module:** Staff & Payroll

**submodule:** Swap race

**feature:** A swap can be decided once and requires a cover before approval

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create one pending swap for A, eligible coverB and a second swap with no cover." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Row lock permits one decision; approved swap transfers shift once toB, repeated decision is refused and no-cover approval leaves it unapproved. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Concurrency / state transition

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-013

**source reference:** apps/api/src/routes/staff/schedule.js:1129; docs/features/staff-portal.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Row lock permits one decision; approved swap transfers shift once toB, repeated decision is refused and no-cover approval leaves it unapproved.

**applicability:** Current implementation

1. Create one pending swap for A, eligible coverB and a second swap with no cover.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Race approval/rejection of the same pending swap; then try approval without cover and repeat a completed decision.
   Expected: Row lock permits one decision; approved swap transfers shift once toB, repeated decision is refused and no-cover approval leaves it unapproved.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Row lock permits one decision; approved swap transfers shift once toB, repeated decision is refused and no-cover approval leaves it unapproved. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-014 — Swap approval cannot give the cover an overlapping shift

**module:** Staff & Payroll

**submodule:** Cover conflicts

**feature:** Swap approval cannot give the cover an overlapping shift

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Give coverB a live10:00→12:00 shift; pending swap would move A09:00→11:00 toB." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Overlapping assignment is refused atomically; adjacent nonoverlapping eligible assignment may succeed without modifying B existing shift. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-014

**source reference:** apps/api/src/routes/staff/schedule.js:1129; docs/features/staff-portal.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Overlapping assignment is refused atomically; adjacent nonoverlapping eligible assignment may succeed without modifying B existing shift.

**applicability:** Current implementation

1. Give coverB a live10:00→12:00 shift; pending swap would move A09:00→11:00 toB.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Approve the swap, then retry a reset control whose target is12:00→14:00.
   Expected: Overlapping assignment is refused atomically; adjacent nonoverlapping eligible assignment may succeed without modifying B existing shift.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Overlapping assignment is refused atomically; adjacent nonoverlapping eligible assignment may succeed without modifying B existing shift. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-015 — Payroll caps open punches at now and local period end

**module:** Staff & Payroll

**submodule:** Open payroll entries

**feature:** Payroll caps open punches at now and local period end

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Set restaurant timezoneAsia/Beirut and pay period endingDec5; seed an open Dec5 punch and a fixed clock onDec6." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Open hours never extend beyond now or local pay-period end and hasOpenEntries/note identify provisional data; local-midnight entry is assigned to its local day. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Payroll / timezone

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-015

**source reference:** apps/api/src/services/staff-payroll.service.js:24; docs/features/staff-portal.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Open hours never extend beyond now or local pay-period end and hasOpenEntries/note identify provisional data; local-midnight entry is assigned to its local day.

**applicability:** Current implementation

1. Set restaurant timezoneAsia/Beirut and pay period endingDec5; seed an open Dec5 punch and a fixed clock onDec6.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Generate payroll preview and independently cap elapsed work at the restaurant-local Dec5 end, not UTC end; repeat with now before period end.
   Expected: Open hours never extend beyond now or local pay-period end and hasOpenEntries/note identify provisional data; local-midnight entry is assigned to its local day.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Open hours never extend beyond now or local pay-period end and hasOpenEntries/note identify provisional data; local-midnight entry is assigned to its local day. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-016 — Hourly wage zero is different from a missing rate

**module:** Staff & Payroll

**submodule:** Zero rate

**feature:** Hourly wage zero is different from a missing rate

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create two HOURLY employees each with2 approved work hours, one wage_rate0 and the other wage_rateNULL." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "hours_each": 2,   "zero_rate": 0,   "missing_rate": null }

**expected result:** Zero-rate employee has numeric0 rate and0 estimated cost without a missing-rate warning; NULL-rate employee is explicitly listed as missing rather than receiving an invented rate. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-016

**source reference:** apps/api/src/services/staff-payroll.service.js:43; docs/features/staff-portal.md

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Zero-rate employee has numeric0 rate and0 estimated cost without a missing-rate warning; NULL-rate employee is explicitly listed as missing rather than receiving an invented rate.

**applicability:** Current implementation

1. Create two HOURLY employees each with2 approved work hours, one wage_rate0 and the other wage_rateNULL.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read staff profile and payroll preview/export for the period.
   Expected: Zero-rate employee has numeric0 rate and0 estimated cost without a missing-rate warning; NULL-rate employee is explicitly listed as missing rather than receiving an invented rate.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Zero-rate employee has numeric0 rate and0 estimated cost without a missing-rate warning; NULL-rate employee is explicitly listed as missing rather than receiving an invented rate. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-017 — Disabling access revokes self-service even with a still-valid access token

**module:** Staff & Payroll

**submodule:** Portal disable

**feature:** Disabling access revokes self-service even with a still-valid access token

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Sign in an ACTIVE linked portal user and capture only an in-memory access session; manager disables portal_access_enabled." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** requireStaffPortalAuth rejects the now-disabled profile with STAFF_PORTAL_ACCESS_DENIED; valid identity token alone cannot restore operational access. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-017

**source reference:** apps/api/src/lib/staff-portal-auth.js:53

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** requireStaffPortalAuth rejects the now-disabled profile with STAFF_PORTAL_ACCESS_DENIED; valid identity token alone cannot restore operational access.

**applicability:** Current implementation

1. Sign in an ACTIVE linked portal user and capture only an in-memory access session; manager disables portal_access_enabled.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Retry dashboard/check-in with the preexisting valid token and inspect linked staff row.
   Expected: requireStaffPortalAuth rejects the now-disabled profile with STAFF_PORTAL_ACCESS_DENIED; valid identity token alone cannot restore operational access.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: requireStaffPortalAuth rejects the now-disabled profile with STAFF_PORTAL_ACCESS_DENIED; valid identity token alone cannot restore operational access. No unrelated tenant records or real external recipients are affected.

## QA-COV-STAFF-018 — Announcements, documents and availability stay scoped to linked staff

**module:** Staff & Payroll

**submodule:** Private content

**feature:** Announcements, documents and availability stay scoped to linked staff

**application platform:** Cross-platform

**user role:** Restaurant manager with STAFF_VIEW/STAFF_EDIT/STAFF_MANAGE; separate linked STAFF_PORTAL user

**required subscription:** staff_management enabled; payroll or advanced-role gates recorded from fixture entitlements

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create A/B private documents and announcements across two restaurants; link user only toA." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only authorized linked staff content/availability is read or updated; a foreign identifier cannot acknowledge another restaurant announcement or reveal document URLs. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Privacy / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-STAFF-018

**source reference:** apps/api/src/services/staff-portal-self.service.js:53; apps/api/src/services/staff-portal-self.service.js:398

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only authorized linked staff content/availability is read or updated; a foreign identifier cannot acknowledge another restaurant announcement or reveal document URLs.

**applicability:** Current implementation

1. Create A/B private documents and announcements across two restaurants; link user only toA.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read dashboard/documents, acknowledge foreign announcement IDs and alter staff/restaurant IDs in availability requests.
   Expected: Only authorized linked staff content/availability is read or updated; a foreign identifier cannot acknowledge another restaurant announcement or reveal document URLs.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only authorized linked staff content/availability is read or updated; a foreign identifier cannot acknowledge another restaurant announcement or reveal document URLs. No unrelated tenant records or real external recipients are affected.
