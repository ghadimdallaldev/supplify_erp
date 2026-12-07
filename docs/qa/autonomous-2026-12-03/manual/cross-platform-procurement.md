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

**preconditions:** [ "Current Android emulator with fixture session, real local API and supplier browser session" ]

**test data:** { "product": "QA Fresh Tomatoes", "amount_usd": "2.50" }

**expected result:** Android displays saved receipt. Database stores a single invoice for USD 2.50 and a movement increasing quantity by 1

**actual result:** Android order was delivered in ERP and received on Android. PostgreSQL reconciled one accepted receipt, one issued invoice, and a single movement raising stock from 1 kg to 2 kg.

**priority:** P0

**risk level:** HIGH

**test category:** End-to-end

**execution status:** PASS

**evidence:** [ "evidence/native/android-order-live.png", "evidence/web/android-handoff.log", "evidence/native/android-receipt-live.png", "evidence/native/android-order-database.json" ]

**related bug id:**

**automation eligibility:** Yes with isolated fixtures and a supported browser/device

**regression status:** PASS

**requirement id:** REQ-QA-E2E-003

**source reference:** tests/qa/real-business.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree and Android a42b61f132f34a6b48190c8c9288a4f7d303366a where applicable

1. Place 1 kg synthetic order on Android
   Expected: Order confirmation shows USD 2.50 and unique order reference

2. Acknowledge, process and deliver the Android-created order through supplier ERP
   Expected: Exact order reaches Delivered and the Android Orders tab shows it

3. Open the delivered order in Android, review that all lines match and confirm receiving
   Expected: Android displays saved receipt. Database stores a single invoice for USD 2.50 and a movement increasing quantity by 1
