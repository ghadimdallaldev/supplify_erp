# API Fulfillment

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-API-POD-UPLOAD-001 — Presign, upload real PNG photo and signature through the API upload token, complete delivery, restaurant reads signed URLs; negative type, size, foreign driver, replay, tamper and unrelated-tenant checks

**module:** Fulfillment

**submodule:** Proof of delivery

**feature:** Driver photo and signature proof upload

**application platform:** API

**user role:** Driver; Restaurant Owner; unrelated restaurant; anonymous

**required subscription:** Fixture plans

**preconditions:** [   "Fixture with local-disk storage" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** 29 steps pass; one proof row with photo, signature and location; order DELIVERED

**actual result:** 29/29: wrong type and oversize presign refused, unassigned driver refused, JSON body to the upload URL refused with 400 (no crash), identical re-upload idempotent, different bytes on a used token refused, restaurant fetches photo and signature only through signed URLs, tampered signature and unrelated tenants refused; oracle one proof with photo, signature and location, order DELIVERED.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / security

**execution status:** PASS

**evidence:** [   "evidence/backend/pod-upload-journey-2026-12-08.json" ]

**related bug id:** QA-API-BUG-013

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-API-POD-UPLOAD-001

**source reference:** scripts/qa/pod-upload-journey.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. Start the fixture with QA_FIXTURE_STORAGE=local, then node scripts/qa/pod-upload-journey.mjs <name>
   Expected: 29 steps pass; one proof row with photo, signature and location; order DELIVERED
