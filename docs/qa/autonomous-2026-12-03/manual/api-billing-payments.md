# API Billing & Payments

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 2; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-COV-BILL-012 — Annual base price is configured annual price or twelve monthly prices

**module:** Billing & Payments

**submodule:** Recurring arithmetic

**feature:** Annual base price is configured annual price or twelve monthly prices

**application platform:** API

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use a local plan with monthly price10 and annual price100; create a separate otherwise identical plan with no annual price." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "monthly": 10,   "annual_explicit": 100,   "annual_fallback": 120 }

**expected result:** Monthly base is10; configured annual base is100; missing annual base falls back to120. Add-ons/credits are separately itemized rather than mistaken for base price. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Financial arithmetic

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-012

**source reference:** apps/api/src/lib/billing/billing-service.js:346

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Monthly base is10; configured annual base is100; missing annual base falls back to120. Add-ons/credits are separately itemized rather than mistaken for base price.

**applicability:** Current implementation

1. Use a local plan with monthly price10 and annual price100; create a separate otherwise identical plan with no annual price.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Calculate/check out MONTHLY and YEARLY using a local gateway in reset fixtures.
   Expected: Monthly base is10; configured annual base is100; missing annual base falls back to120. Add-ons/credits are separately itemized rather than mistaken for base price.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Monthly base is10; configured annual base is100; missing annual base falls back to120. Add-ons/credits are separately itemized rather than mistaken for base price. No unrelated tenant records or real external recipients are affected.

## QA-COV-BILL-013 — Add-on quantity and monthly/yearly arithmetic use stored prices

**module:** Billing & Payments

**submodule:** Add-on arithmetic

**feature:** Add-on quantity and monthly/yearly arithmetic use stored prices

**application platform:** API

**user role:** Restaurant/Supplier owner or billing role accepted by billingAccessGuard

**required subscription:** An isolated active canonical tenant plan; self_serve_billing enabled unless denial is under test

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed an add-on with explicit unit_price_monthly and quantity2, another with a default price, and zero/negative quantity controls." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only positive eligible quantities/prices contribute; explicit stored unit price wins and each annualized unit is multiplied by quantity once. Base, add-on and total amounts reconcile. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Financial arithmetic

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-BILL-013

**source reference:** apps/api/src/lib/billing/billing-service.js:354

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only positive eligible quantities/prices contribute; explicit stored unit price wins and each annualized unit is multiplied by quantity once. Base, add-on and total amounts reconcile.

**applicability:** Current implementation

1. Seed an add-on with explicit unit_price_monthly and quantity2, another with a default price, and zero/negative quantity controls.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Compare calculateRecurringSubscriptionTotal with an independent calculation using annualizeAddonMonthlyAmount for YEARLY and stored/default monthly prices for MONTHLY.
   Expected: Only positive eligible quantities/prices contribute; explicit stored unit price wins and each annualized unit is multiplied by quantity once. Base, add-on and total amounts reconcile.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only positive eligible quantities/prices contribute; explicit stored unit price wins and each annualized unit is multiplied by quantity once. Base, add-on and total amounts reconcile. No unrelated tenant records or real external recipients are affected.
