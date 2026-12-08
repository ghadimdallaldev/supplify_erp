# Web Staff portal

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-STAFF-001 — Open a real fixture magic link and refresh the staff page

**module:** Staff portal

**submodule:** Executed critical scenarios

**feature:** Staff magic-link session disappears on token URL cleanup

**application platform:** Web

**user role:** Staff member

**required subscription:** Staff portal enabled

**preconditions:** [   "Isolated, synthetic fixture" ]

**test data:** {   "accounts": 1 }

**expected result:** Profile returns 401 and the UI presents sign-in

**actual result:** The link survived URL token removal and browser reload. Clock-in/out persisted one entry. Expired access returned 401 and the UI showed sign-in (reverified 2026-12-07).

**priority:** P1

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/web/staff-clock.log",   "evidence/web/staff-clock-after.log",   "evidence/web/real-staff-results.json",   "evidence/web/retest-2026-12-07/real-staff-results.json" ]

**related bug id:** QA-WEB-BUG-003

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-STAFF-001

**source reference:** tests/qa/real-business.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open a real fixture magic link and refresh the staff page
   Expected: The same staff member remains signed in

2. Clock in and out
   Expected: Exactly one completed PostgreSQL time entry

3. Expire the session and reload
   Expected: Profile returns 401 and the UI presents sign-in
