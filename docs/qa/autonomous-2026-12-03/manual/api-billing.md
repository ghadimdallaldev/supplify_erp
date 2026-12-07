# API Billing

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 3; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-BILLING-001 — Submit concurrent paid requests with a single checkout key

**module:** Billing

**submodule:** Executed critical scenarios

**feature:** Paid checkout returns stale state and duplicates invoices on retry

**application platform:** API

**user role:** Restaurant owner

**required subscription:** Growth, switching to Scale

**preconditions:** [ "Isolated, synthetic fixture" ]

**test data:** { "requests": 12, "pool_size": 4, "amount": 349, "currency": "USD" }

**expected result:** HTTP 400 and no duplicate records

**actual result:** The original response showed the old tier and PROCESSING. Replay created an extra OPEN invoice. The fixed path returned Scale, PAID and SUCCEEDED for all 12 requests and wrote one USD 349 invoice, payment and charge event.

**priority:** P0

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [ "evidence/billing-assistant/live-results.json", "evidence/billing-assistant/live-after.json", "evidence/billing-assistant/unit-after.json" ]

**related bug id:** QA-API-BUG-005

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-BILLING-001

**source reference:** docs/qa/autonomous-2026-12-03/evidence/billing-assistant/exercise.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Submit concurrent paid requests with a single checkout key
   Expected: Every response returns the committed Scale plan and one USD 349 paid invoice and successful payment

2. Retry with the same payload
   Expected: Exactly one paid invoice, payment and charge event persist

3. Change the cycle with the same key
   Expected: HTTP 400 and no duplicate records

## QA-BILLING-003 — Reuse a settled paid key for a trial

**module:** Billing

**submodule:** Executed critical scenarios

**feature:** Free Trial checkout bypasses idempotency

**application platform:** API

**user role:** Restaurant owner

**required subscription:** Scale, switching to Free Trial

**preconditions:** [ "Isolated, synthetic fixture" ]

**test data:** { "trial_target": "silver" }

**expected result:** The existing payment returns and the active trial stays in place

**actual result:** The baseline accepted a paid key for a trial and reset the trial date when replayed. Both cross-flow attempts now return 400, the trial replay preserves expiry, and the older paid replay leaves the active trial unchanged.

**priority:** P0

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [ "evidence/billing-assistant/live-free-before.json", "evidence/billing-assistant/live-after.json" ]

**related bug id:** QA-API-BUG-006

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-BILLING-003

**source reference:** docs/qa/autonomous-2026-12-03/evidence/billing-assistant/exercise.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Reuse a settled paid key for a trial
   Expected: HTTP 400 and the current paid plan persists

2. Replay a trial with a new key
   Expected: The response and original expiry remain identical

3. Reuse the trial key for paid checkout
   Expected: HTTP 400 and no charge

4. Replay the original paid checkout
   Expected: The existing payment returns and the active trial stays in place

## QA-BILLING-004 — Open personal deletion status

**module:** Billing

**submodule:** Executed critical scenarios

**feature:** Authenticated traffic missed Free Trial expiry enforcement

**application platform:** API

**user role:** Restaurant workspace owner

**required subscription:** Expired Free Trial

**preconditions:** [ "Signed local fixtures and disposable PostgreSQL 16" ]

**test data:** { "payments": "stub", "assistant_provider": "none" }

**expected result:** HTTP 200

**actual result:** The original job recorded an expiry lock while signed routes still evaluated writes and reports. The retest returned 402 for the write and both report variants, 200 for products, billing and account deletion status, and zero locks on job replay.

**priority:** P0

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [ "evidence/billing-assistant/live-trial-expiry-before.json", "evidence/billing-assistant/live-trial-expiry.json", "evidence/billing-assistant/lock-unit-after.json" ]

**related bug id:** QA-API-BUG-008

**automation eligibility:** Yes

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-BILLING-004

**source reference:** docs/qa/autonomous-2026-12-03/evidence/billing-assistant/exercise.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Advance the disposable subscription expiry and run the real expiry job twice
   Expected: The fixture is locked and the duplicate job updates zero accounts

2. Read ordinary products and billing status
   Expected: Both return 200

3. Submit a workspace write and request a protected report over bearer and cookie sessions
   Expected: The write and both report requests receive 402

4. Open personal deletion status
   Expected: HTTP 200
