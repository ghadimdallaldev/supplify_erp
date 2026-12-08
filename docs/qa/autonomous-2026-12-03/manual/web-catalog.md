# Web Catalog

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-E2E-002 — Switch the authenticated language to Arabic, reload and inspect the narrow catalog

**module:** Catalog

**submodule:** Executed critical scenarios

**feature:** Arabic department label

**application platform:** Web

**user role:** Restaurant owner

**required subscription:** Scale fixture

**preconditions:** [   "Loopback business servers running" ]

**test data:** {   "product": "QA Fresh Tomatoes",   "width": 393 }

**expected result:** RTL persists and the Arabic option appears without a translation key

**actual result:** Arabic catalog on narrow Chromium passed on the upgraded dependencies.

**priority:** P1

**risk level:** HIGH

**test category:** Localization

**execution status:** PASS

**evidence:** [   "evidence/browser/real-business-warehouse-2026-12-08.json" ]

**related bug id:** 

**automation eligibility:** Yes, with isolated fixture

**regression status:** PASS

**requirement id:** REQ-QA-E2E-002

**source reference:** tests/qa/real-business.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08

1. Open catalog at 393px and switch language through the account menu
   Expected: Preference request succeeds

2. Reload and inspect the department-wide option
   Expected: RTL persists and the Arabic option appears without a translation key
