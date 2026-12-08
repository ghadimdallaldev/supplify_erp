# Web Platform

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-WEB-ABORT-001 — Abort an in-flight API query (session or branch switch) and let a stalled request time out

**module:** Platform

**submodule:** API client

**feature:** Request abort and timeout

**application platform:** Web

**user role:** Any signed-in user

**required subscription:** Any

**preconditions:** [   "Web app loaded" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Query resolves with TIMEOUT_ERROR and is treated as offline, not logout

**actual result:** Before: aborting a running query left the fetch signal un-aborted (unit) and the supplier ERP logged repeated 'Illegal invocation' page errors (real browser). After: fetch signal aborted, no page errors in four real business flows; stalled request still returns TIMEOUT_ERROR at 120 s. Web units 703/703, typecheck clean.

**priority:** P1

**risk level:** HIGH

**test category:** Negative

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/web/retest-2026-12-07-head/business-before-fix.log",   "evidence/web/retest-2026-12-07-head/abort-unit-before.log",   "evidence/web/retest-2026-12-07-head/abort-unit-after.log",   "evidence/web/retest-2026-12-07-head/web-unit.json",   "evidence/web/retest-2026-12-07-head/typecheck.log" ]

**related bug id:** QA-WEB-BUG-006

**automation eligibility:** Yes

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-WEB-ABORT-001

**source reference:** apps/web/src/services/api/base.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + QA working tree

1. Start a query, then switch session/branch (or call abort)
   Expected: Underlying fetch is aborted; no uncaught page error

2. Let a request stall for 120 s
   Expected: Query resolves with TIMEOUT_ERROR and is treated as offline, not logout
