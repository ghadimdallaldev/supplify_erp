# Cross-platform Finance & Rounding

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 11; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-COV-FIN-005 — Partial invoice prorates order discount by accepted value

**module:** Finance & Rounding

**submodule:** Partial receiving

**feature:** Partial invoice prorates order discount by accepted value

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create an order subtotal100 with order discount10, and accepted received subtotal40; rejected lines must remain separate." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "order_subtotal": 100,   "order_discount": 10,   "accepted_subtotal": 40,   "expected_discount": 4 }

**expected result:** Partial discount is4.00; rejected/unreceived quantities do not inflate the accepted subtotal or receive the full order discount. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-005

**source reference:** apps/api/src/services/invoice.service.js:283

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Partial discount is4.00; rejected/unreceived quantities do not inflate the accepted subtotal or receive the full order discount.

**applicability:** Current implementation

1. Create an order subtotal100 with order discount10, and accepted received subtotal40; rejected lines must remain separate.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Receive/invoice the accepted lines and independently compute10×40/100.
   Expected: Partial discount is4.00; rejected/unreceived quantities do not inflate the accepted subtotal or receive the full order discount.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Partial discount is4.00; rejected/unreceived quantities do not inflate the accepted subtotal or receive the full order discount. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-006 — Each supplier receives only its share of an order-wide discount

**module:** Finance & Rounding

**submodule:** Supplier share

**feature:** Each supplier receives only its share of an order-wide discount

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create a multi-supplier order with subtotals60 and40 and total order discount10." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "supplier_subtotals": [     60,     40   ],   "order_discount": 10,   "expected_shares": [     6,     4   ] }

**expected result:** Shares are6.00 and4.00, not10 on each invoice; summed assigned discount equals10 for this exactly divisible fixture. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-006

**source reference:** apps/api/src/services/invoice.service.js:293

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Shares are6.00 and4.00, not10 on each invoice; summed assigned discount equals10 for this exactly divisible fixture.

**applicability:** Current implementation

1. Create a multi-supplier order with subtotals60 and40 and total order discount10.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Generate each supplier invoice and inspect supplierShareOfDiscount calculations.
   Expected: Shares are6.00 and4.00, not10 on each invoice; summed assigned discount equals10 for this exactly divisible fixture.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Shares are6.00 and4.00, not10 on each invoice; summed assigned discount equals10 for this exactly divisible fixture. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-008 — Competing partial payments lock and recheck invoice remaining balance

**module:** Finance & Rounding

**submodule:** Concurrent payments

**feature:** Competing partial payments lock and recheck invoice remaining balance

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Issue one unpaid USD100 invoice for supplier A; create two authorized payment sessions." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "invoice_total": 100,   "competing_payments": [     60,     60   ] }

**expected result:** At most one60.00 payment commits; the other sees the updated40.00 remainder and fails overpayment validation. Completed settlements never exceed100. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Concurrency / financial integrity

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-008

**source reference:** apps/api/src/services/invoice.service.js:1038; apps/api/src/routes/payments.routes.js:85

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** At most one60.00 payment commits; the other sees the updated40.00 remainder and fails overpayment validation. Completed settlements never exceed100.

**applicability:** Current implementation

1. Issue one unpaid USD100 invoice for supplier A; create two authorized payment sessions.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Race two60.00 payments to POST /api/payments and inspect completed payment sum under the transaction lock.
   Expected: At most one60.00 payment commits; the other sees the updated40.00 remainder and fails overpayment validation. Completed settlements never exceed100.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: At most one60.00 payment commits; the other sees the updated40.00 remainder and fails overpayment validation. Completed settlements never exceed100. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-009 — Positive raw payment that rounds to zero is rejected

**module:** Finance & Rounding

**submodule:** Positive-money boundary

**feature:** Positive raw payment that rounds to zero is rejected

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Issue a USD10 payable invoice and record payment count/balance." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "invalid_amounts": [     0.004,     0,     -1   ],   "valid_amount": 0.01 }

**expected result:** Zero/negative inputs and positive amount rounding to0 are rejected without settlement;0.01 is recorded as exactly0.01. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Rounding / validation

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-009

**source reference:** apps/api/src/services/invoice.service.js:1059; apps/api/src/routes/payments.routes.js:37

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Zero/negative inputs and positive amount rounding to0 are rejected without settlement;0.01 is recorded as exactly0.01.

**applicability:** Current implementation

1. Issue a USD10 payable invoice and record payment count/balance.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. POST payment_amount0.004,0,-1 and a valid0.01 control in separate fixtures.
   Expected: Zero/negative inputs and positive amount rounding to0 are rejected without settlement;0.01 is recorded as exactly0.01.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Zero/negative inputs and positive amount rounding to0 are rejected without settlement;0.01 is recorded as exactly0.01. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-011 — Draft and void invoices cannot accept cash settlement

**module:** Finance & Rounding

**submodule:** Invoice state

**feature:** Draft and void invoices cannot accept cash settlement

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create DRAFT, VOID and ISSUED invoice fixtures with the same positive total and no completed payments." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** DRAFT/VOID payment attempts are rejected; only a supported payable state can settle and invalid state changes leave no payment side effect. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-011

**source reference:** apps/api/src/services/invoice.service.js:207; apps/api/src/services/invoice.service.js:1045

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** DRAFT/VOID payment attempts are rejected; only a supported payable state can settle and invalid state changes leave no payment side effect.

**applicability:** Current implementation

1. Create DRAFT, VOID and ISSUED invoice fixtures with the same positive total and no completed payments.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt a positive payment against each and compare persisted payment rows.
   Expected: DRAFT/VOID payment attempts are rejected; only a supported payable state can settle and invalid state changes leave no payment side effect.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: DRAFT/VOID payment attempts are rejected; only a supported payable state can settle and invalid state changes leave no payment side effect. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-012 — Settled invoice cannot be voided without reversing settlement

**module:** Finance & Rounding

**submodule:** Voiding

**feature:** Settled invoice cannot be voided without reversing settlement

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Issue separate invoices with a completed cash payment and an applied credit, plus an otherwise identical unsettled control." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Cash-settled and credit-settled invoices are refused until reversal; no existing payment/credit is silently erased or left attached to a VOID invoice. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-012

**source reference:** apps/api/src/services/invoice.service.js:1115

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Cash-settled and credit-settled invoices are refused until reversal; no existing payment/credit is silently erased or left attached to a VOID invoice.

**applicability:** Current implementation

1. Issue separate invoices with a completed cash payment and an applied credit, plus an otherwise identical unsettled control.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Attempt void on each through the supported invoice endpoint and inspect linked payment/credit rows.
   Expected: Cash-settled and credit-settled invoices are refused until reversal; no existing payment/credit is silently erased or left attached to a VOID invoice.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Cash-settled and credit-settled invoices are refused until reversal; no existing payment/credit is silently erased or left attached to a VOID invoice. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-013 — Credit application respects available credit, invoice balance and currency

**module:** Finance & Rounding

**submodule:** Credits

**feature:** Credit application respects available credit, invoice balance and currency

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create a USD credit with remaining30 and USD invoice balance20; retain foreign supplier and LBP credit controls." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** Only a valid same-scope same-currency amount up to both limits applies; invoice balance and credit remaining update once transactionally. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-013

**source reference:** apps/api/src/services/invoice.service.js:931

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Only a valid same-scope same-currency amount up to both limits applies; invoice balance and credit remaining update once transactionally.

**applicability:** Current implementation

1. Create a USD credit with remaining30 and USD invoice balance20; retain foreign supplier and LBP credit controls.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Apply20 successfully, then attempt amount above credit/invoice remaining, wrong currency and foreign credit in reset fixtures.
   Expected: Only a valid same-scope same-currency amount up to both limits applies; invoice balance and credit remaining update once transactionally.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Only a valid same-scope same-currency amount up to both limits applies; invoice balance and credit remaining update once transactionally. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-014 — Payables and receivables expose separate currency buckets

**module:** Finance & Rounding

**submodule:** Mixed currencies

**feature:** Payables and receivables expose separate currency buckets

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Create USD100 and LBP900000 open invoices for the same authorized relationship and VOID/DRAFT controls." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "USD": 100,   "LBP": 900000 }

**expected result:** USD and LBP remain separately labeled and no combined cross-currency money total is shown; ineligible VOID/DRAFT records do not inflate payable invoice balances. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-014

**source reference:** apps/api/src/services/restaurant-payables.service.js:78; apps/api/src/services/supplier-receivables.service.js:73

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** USD and LBP remain separately labeled and no combined cross-currency money total is shown; ineligible VOID/DRAFT records do not inflate payable invoice balances.

**applicability:** Current implementation

1. Create USD100 and LBP900000 open invoices for the same authorized relationship and VOID/DRAFT controls.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read restaurant payables and supplier receivables summaries and compare exports/independent grouped SQL.
   Expected: USD and LBP remain separately labeled and no combined cross-currency money total is shown; ineligible VOID/DRAFT records do not inflate payable invoice balances.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: USD and LBP remain separately labeled and no combined cross-currency money total is shown; ineligible VOID/DRAFT records do not inflate payable invoice balances. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-015 — Closing balance equals opening plus charges less payments and adjustments

**module:** Finance & Rounding

**submodule:** Statement reconciliation

**feature:** Closing balance equals opening plus charges less payments and adjustments

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Seed one currency statement with opening100, period charges50, completed payments30 and credit adjustments10." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "opening": 100,   "charges": 50,   "payments": 30,   "adjustments": 10,   "expected_closing": 110 }

**expected result:** Closing balance is110 and rows explain each component exactly once; unrelated currencies are not folded into this result. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Functional / integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-015

**source reference:** apps/api/src/services/restaurant-payables.service.js:360

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Closing balance is110 and rows explain each component exactly once; unrelated currencies are not folded into this result.

**applicability:** Current implementation

1. Seed one currency statement with opening100, period charges50, completed payments30 and credit adjustments10.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read the statement and exported ledger; calculate100+50−30−10 independently.
   Expected: Closing balance is110 and rows explain each component exactly once; unrelated currencies are not folded into this result.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Closing balance is110 and rows explain each component exactly once; unrelated currencies are not folded into this result. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-016 — Overdue day is determined by the restaurant calendar

**module:** Finance & Rounding

**submodule:** Calendar due dates

**feature:** Overdue day is determined by the restaurant calendar

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Set restaurant timezoneAsia/Beirut, invoice due day2026-12-05 and positive balance; control the clock just before/after local day end." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>",   "timezone": "Asia/Beirut",   "due_date": "2026-12-05" }

**expected result:** Invoice is not overdue before its local due day ends; days increase by local calendar boundary and a cleared balance reports0 overdue days. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Date / financial boundary

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-016

**source reference:** apps/api/src/services/invoice.service.js:45

**requirements review:** SOURCE + DOCUMENTED RULE — reviewed 2026-12-04; execution remains NOT RUN

**requirement state:** REVIEWED — NOT EXECUTED

**decision required:** 

**oracle:** Invoice is not overdue before its local due day ends; days increase by local calendar boundary and a cleared balance reports0 overdue days.

**applicability:** Current implementation

1. Set restaurant timezoneAsia/Beirut, invoice due day2026-12-05 and positive balance; control the clock just before/after local day end.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Read invoice/payables overdue measures on both sides of local midnight and again with balance0.
   Expected: Invoice is not overdue before its local due day ends; days increase by local calendar boundary and a cleared balance reports0 overdue days.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: Invoice is not overdue before its local due day ends; days increase by local calendar boundary and a cleared balance reports0 overdue days. No unrelated tenant records or real external recipients are affected.

## QA-COV-FIN-017 — Half-cent ties and split-discount residuals require a single published policy

**module:** Finance & Rounding

**submodule:** Rounding policy decision

**feature:** Half-cent ties and split-discount residuals require a single published policy

**application platform:** Cross-platform

**user role:** Supplier accountant with INVOICES_VIEW plus PAYMENTS_MANAGE; paired restaurant accountant

**required subscription:** finance_invoices enabled; role denial tested independently

**preconditions:** [   "Use only a disposable local/development/preproduction fixture and record exact build, actor, tenant, branch, locale and clock.",   "Disable real outbound email/WhatsApp/push and real charges; capture intended deliveries and provider calls in local sinks or explicit sandbox.",   "For dated scenarios freeze the disposable fixture clock at 2026-12-04T08:00:00Z unless another clock is specified; alternatively move all related dates and boundaries together.",   "Prepare decimal1.005 and an order discount0.01 split across three equal supplier/partial-receipt invoices; retain independent decimal half-up and current Math.round outputs." ]

**test data:** {   "run_namespace": "qa-20261204-coverage-<unique>" }

**expected result:** A product-approved precision/tie/residual policy must choose the acceptance oracle. Current binary Math.round behavior alone is not proof that half-cent or multi-invoice residual handling is financially intended. No unrelated tenant records or real external recipients are affected.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Requirements decision / money precision

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic API/database/browser fixtures; repeat affected native UI on each operating system where relevant

**regression status:** NOT RUN

**requirement id:** REQ-QA-COV-FIN-017

**source reference:** apps/api/src/services/invoice.service.js:20; apps/api/src/services/invoice.service.js:283; docs/features/reports-analytics.md

**requirements review:** DECISION REQUIRED — No comprehensive cross-layer decimal tie-breaking and residual-allocation policy was found in the reviewed domain documentation.

**requirement state:** DECISION REQUIRED

**decision required:** No comprehensive cross-layer decimal tie-breaking and residual-allocation policy was found in the reviewed domain documentation.

**oracle:** A product-approved precision/tie/residual policy must choose the acceptance oracle. Current binary Math.round behavior alone is not proof that half-cent or multi-invoice residual handling is financially intended.

**applicability:** Requirement decision must be resolved before a behavioral PASS can be recorded

1. Prepare decimal1.005 and an order discount0.01 split across three equal supplier/partial-receipt invoices; retain independent decimal half-up and current Math.round outputs.
   Expected: The named fixture rows, effective permissions/entitlements and starting state match the scenario; preserve a sanitized before snapshot.

2. Compare helper, PostgreSQLnumeric, provider minor units, UI and exports; document tie handling and unallocated/overallocated residuals before accepting a result.
   Expected: A product-approved precision/tie/residual policy must choose the acceptance oracle. Current binary Math.round behavior alone is not proof that half-cent or multi-invoice residual handling is financially intended.

3. Repeat the decisive read/UI state in a fresh session and inspect the affected persisted rows, captured side effects and sanitized response; attach evidence to this case ID.
   Expected: A product-approved precision/tie/residual policy must choose the acceptance oracle. Current binary Math.round behavior alone is not proof that half-cent or multi-invoice residual handling is financially intended. No unrelated tenant records or real external recipients are affected.
