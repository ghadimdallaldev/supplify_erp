# API Finance & Rounding

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 6; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-COV-FIN-001 — Exclusive tax: discount and delivery reconcile to USD23.10

**module:** Finance & Rounding

**submodule:** Invoice totals

**feature:** Exclusive tax: discount and delivery reconcile to USD23.10

**application platform:** API

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare lineItems=[{line_total:20}], orderDiscount=2, deliveryFee=3, taxRate=10 and taxIncluded=false in a disposable invoice fixture." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "line_total": 20,   "discount": 2,   "delivery": 3,   "tax_rate": 10,   "expected_subtotal": 21,   "expected_tax": 2.1,   "expected_total": 23.1 }

**expected result:** Charged subtotal is21.00, tax2.10 and total23.10; discount and delivery appear once and all displayed/exported amounts reconcile. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-001

**source reference:** apps/api/src/services/invoice.service.js:335

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Charged subtotal is21.00, tax2.10 and total23.10; discount and delivery appear once and all displayed/exported amounts reconcile.

**applicability:** Current implementation

1. Prepare lineItems=[{line_total:20}], orderDiscount=2, deliveryFee=3, taxRate=10 and taxIncluded=false in a disposable invoice fixture.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Calculate totals and issue the corresponding invoice; compare API, persisted invoice and export to an independent decimal calculation.
   Expected: Charged subtotal is21.00, tax2.10 and total23.10; discount and delivery appear once and all displayed/exported amounts reconcile.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Charged subtotal is21.00, tax2.10 and total23.10; discount and delivery appear once and all displayed/exported amounts reconcile. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-002 — Inclusive tax: total stays USD21.00 and tax is USD1.91

**module:** Finance & Rounding

**submodule:** Invoice totals

**feature:** Inclusive tax: total stays USD21.00 and tax is USD1.91

**application platform:** API

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use the same20/2/3/10 fixture but taxIncluded=true." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "expected_total": 21,   "expected_tax": 1.91,   "expected_subtotal": 19.09 }

**expected result:** Total remains21.00, tax1.91 and pre-tax subtotal19.09; no second tax is added to the inclusive charge. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-002

**source reference:** apps/api/src/services/invoice.service.js:335

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Total remains21.00, tax1.91 and pre-tax subtotal19.09; no second tax is added to the inclusive charge.

**applicability:** Current implementation

1. Use the same20/2/3/10 fixture but taxIncluded=true.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Calculate/issue/export the invoice and compute included tax independently as21×10/110 rounded to two places.
   Expected: Total remains21.00, tax1.91 and pre-tax subtotal19.09; no second tax is added to the inclusive charge.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Total remains21.00, tax1.91 and pre-tax subtotal19.09; no second tax is added to the inclusive charge. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-003 — Invoice summation rounds each stored line before the sum

**module:** Finance & Rounding

**submodule:** Per-line rounding

**feature:** Invoice summation rounds each stored line before the sum

**application platform:** API

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Use two line_total values0.104 with zero tax/discount/delivery." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "raw_line_totals": [     0.104,     0.104   ],   "expected_total": 0.2 }

**expected result:** Each line rounds0.10 and summed items subtotal is0.20, rather than rounding the raw0.208 sum to0.21. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Rounding boundary

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-003

**source reference:** apps/api/src/services/invoice.service.js:339

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Each line rounds0.10 and summed items subtotal is0.20, rather than rounding the raw0.208 sum to0.21.

**applicability:** Current implementation

1. Use two line_total values0.104 with zero tax/discount/delivery.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Calculate totals and compare stored lines and total with the decimal per-line oracle.
   Expected: Each line rounds0.10 and summed items subtotal is0.20, rather than rounding the raw0.208 sum to0.21.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Each line rounds0.10 and summed items subtotal is0.20, rather than rounding the raw0.208 sum to0.21. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-004 — Order discount cannot exceed invoiced item subtotal

**module:** Finance & Rounding

**submodule:** Discount cap

**feature:** Order discount cannot exceed invoiced item subtotal

**application platform:** API

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare item subtotal10, requested order discount15, delivery fee2 and no tax." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "subtotal": 10,   "requested_discount": 15,   "delivery": 2,   "expected_total": 2 }

**expected result:** Applied discount is capped at10 and total is2 for delivery; no negative item net or duplicated excess discount is created. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-004

**source reference:** apps/api/src/services/invoice.service.js:342

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Applied discount is capped at10 and total is2 for delivery; no negative item net or duplicated excess discount is created.

**applicability:** Current implementation

1. Prepare item subtotal10, requested order discount15, delivery fee2 and no tax.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Calculate/issue the invoice and inspect discount line and total.
   Expected: Applied discount is capped at10 and total is2 for delivery; no negative item net or duplicated excess discount is created.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Applied discount is capped at10 and total is2 for delivery; no negative item net or duplicated excess discount is created. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-007 — Explicit balance_due and paid totals cannot create a negative balance

**module:** Finance & Rounding

**submodule:** Balance oracle

**feature:** Explicit balance_due and paid totals cannot create a negative balance

**application platform:** API

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare total100/paid25 with balance_due75, then fallback total100/paid25 with absent balance, plus an overpaid fixture." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "total": 100,   "paid": 25,   "expected_remaining": 75 }

**expected result:** Valid explicit/fallback balances are75 and overpaid arithmetic is floored at0; money is rounded at the declared two-place boundary. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-007

**source reference:** apps/api/src/services/invoice.service.js:83

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Valid explicit/fallback balances are75 and overpaid arithmetic is floored at0; money is rounded at the declared two-place boundary.

**applicability:** Current implementation

1. Prepare total100/paid25 with balance_due75, then fallback total100/paid25 with absent balance, plus an overpaid fixture.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read invoice and computeRemainingBalance; compare API/payables display.
   Expected: Valid explicit/fallback balances are75 and overpaid arithmetic is floored at0; money is rounded at the declared two-place boundary.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Valid explicit/fallback balances are75 and overpaid arithmetic is floored at0; money is rounded at the declared two-place boundary. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-010 — Payment currency follows invoice and cannot be silently converted

**module:** Finance & Rounding

**submodule:** Currency integrity

**feature:** Payment currency follows invoice and cannot be silently converted

**application platform:** API

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create a USD invoice; prepare a direct service/integration payment with currencyLBP and an API payment whose currency is derived from invoice." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Service rejects mismatched currency before insert; normal API settlement stores the invoice currency and no implied exchange-rate conversion occurs. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-010

**source reference:** apps/api/src/services/invoice.service.js:1046

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Service rejects mismatched currency before insert; normal API settlement stores the invoice currency and no implied exchange-rate conversion occurs.

**applicability:** Current implementation

1. Create a USD invoice; prepare a direct service/integration payment with currencyLBP and an API payment whose currency is derived from invoice.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Invoke recordCashPayment with mismatched currency through the isolated integration harness, then use the normal API for a valid payment.
   Expected: Service rejects mismatched currency before insert; normal API settlement stores the invoice currency and no implied exchange-rate conversion occurs.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Service rejects mismatched currency before insert; normal API settlement stores the invoice currency and no implied exchange-rate conversion occurs. No unrelated tenant records or real external recipients are affected.
