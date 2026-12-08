# Android Tracking

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-NAT-SUP-MAP-001 — Shipped order before any driver location on an OSM build

**module:** Tracking

**submodule:** Map placeholder

**feature:** Accurate tracking placeholder copy

**application platform:** Android

**user role:** Supplier Owner; Restaurant Owner

**required subscription:** n/a

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Only 'Location not available yet.'; no 'Location available' heading

**actual result:** Before: 'Location available' heading over 'Location not available yet.'. After: unit test confirms the heading appears only with a location.

**priority:** P3

**risk level:** HIGH

**test category:** UI copy

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/native/android-supplier-2026-12-08/10-shipped-actions.png" ]

**related bug id:** QA-AND-BUG-004

**automation eligibility:** Yes (unit)

**regression status:** PASS

**requirement id:** REQ-QA-NAT-SUP-MAP-001

**source reference:** supplify-mobile src/components/maps/DeliveryTrackingMap.tsx

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** Android d5a50bc + working tree

1. Open a shipped order with no driver location
   Expected: Only 'Location not available yet.'; no 'Location available' heading
