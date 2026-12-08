# Android Driver

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-NAT-DRV-POD-001 — Driver opens an assigned stop, goes on the way, grants location and camera, takes a photo, enters the recipient and confirms

**module:** Driver

**submodule:** Proof of delivery

**feature:** Confirm delivery with a camera photo

**application platform:** Android

**user role:** Driver

**required subscription:** Supplier plan with driver deliveries

**preconditions:** [   "Assigned picked-up order",   "Fixture with local-disk storage" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Delivery complete screen; order DELIVERED with photo key, recipient and GPS

**actual result:** Before: every camera photo failed with 'Could not read the captured proof image from this device.' (fetch(file://) 404 on Android). After: order 38108C54 DELIVERED with a 33,828-byte JPEG, recipient and GPS; upload session completed with SHA-256.

**priority:** P1

**risk level:** HIGH

**test category:** Functional

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/native/android-2026-12-08-summary.json",   "evidence/native/android-driver-2026-12-08/" ]

**related bug id:** QA-AND-BUG-001

**automation eligibility:** Partial (ADB script tmp/adb/driver-pod-flow.sh)

**regression status:** PASS

**requirement id:** REQ-QA-NAT-DRV-POD-001

**source reference:** supplify-mobile src/features/driver/screens/DeliveryProofScreen.tsx; src/utils/podValidation.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** Android d5a50bc + working tree; ERP 9b11da44 + working tree

1. Open stop, I'm on the way, Confirm delivery, Take photo, Confirm delivery
   Expected: Delivery complete screen; order DELIVERED with photo key, recipient and GPS
