# Cross-platform Procurement

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-E2E-003 — Place an Android purchase, dispatch that exact order in ERP and receive it on Android

**module:** Procurement

**submodule:** Executed critical scenarios

**feature:** Android order to ERP delivery and native receiving

**application platform:** Cross-platform

**user role:** Restaurant and supplier owners

**required subscription:** Scale

**preconditions:** [   "Current Android emulator with fixture session, real local API and supplier browser session" ]

**test data:** {   "product": "QA Fresh Tomatoes",   "amount_usd": "2.50" }

**expected result:** Android displays saved receipt. Database stores a single invoice for USD 2.50 and a movement increasing quantity by 1

**actual result:** Supplier ERP dispatched Android order EA94E803: acknowledge, process, driver assignment (reused QA driver), ship, deliver, no page errors.

**priority:** P0

**risk level:** HIGH

**test category:** End-to-end

**execution status:** PASS

**evidence:** [   "evidence/web/retest-2026-12-07-head/android-handoff.log",   "evidence/web/retest-2026-12-07-head/android-handoff-driver-assignment.json" ]

**related bug id:** 

**automation eligibility:** Yes with isolated fixtures and a supported browser/device

**regression status:** PASS

**requirement id:** REQ-QA-E2E-003

**source reference:** tests/qa/real-business.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + QA working tree

1. Place 1 kg synthetic order on Android
   Expected: Order confirmation shows USD 2.50 and unique order reference

2. Acknowledge, process and deliver the Android-created order through supplier ERP
   Expected: Exact order reaches Delivered and the Android Orders tab shows it

3. Open the delivered order in Android, review that all lines match and confirm receiving
   Expected: Android displays saved receipt. Database stores a single invoice for USD 2.50 and a movement increasing quantity by 1
