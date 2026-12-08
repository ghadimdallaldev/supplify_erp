# Web Billing

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-BILLING-002 — Open Settings billing with a saved card and retry after a lost response

**module:** Billing

**submodule:** Executed critical scenarios

**feature:** Billing retry and saved payment selection

**application platform:** Web

**user role:** Restaurant owner

**required subscription:** Restaurant Growth

**preconditions:** [   "Isolated browser contract fixture" ]

**test data:** {   "amount": 49,   "last_four": "4242" }

**expected result:** The second request carries the original idempotency key and the success view closes the dialog

**actual result:** The earlier browser defaulted to a blank card. The retest selected the saved card, blocked input during auto-renew and reused the same key after a connection reset on all three browser profiles.

**priority:** P0

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/billing-assistant/web-checkout-card-default-before.md",   "evidence/web/playwright-final.json" ]

**related bug id:** QA-WEB-BUG-004

**automation eligibility:** Yes

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-BILLING-002

**source reference:** tests/qa/app-contract.spec.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Let available card data arrive after the dialog opens
   Expected: The existing card is selected

2. Submit and delay auto-renew setup
   Expected: Payment and cancel controls stay disabled

3. Drop the first checkout HTTP response and retry
   Expected: The second request carries the original idempotency key and the success view closes the dialog
