# Release readiness

**NO-GO for release sign-off.** On 2026-12-08 the web, API and Android candidates had no known open defect: every one of the 33 recorded defects except the iOS parity retest is PASS AFTER FIX. Sign-off is still blocked for three reasons. The fixes are uncommitted, so no release-candidate commit or build exists. iOS now carries the Android client fixes (Jest and `tsc` only, no simulator pass). Several integrations were never exercised. [Source and artifact provenance](CANDIDATE_PROVENANCE.json) · [Completion audit](COMPLETION_AUDIT.md) · [Progress](EXECUTION_PROGRESS.md#2026-12-08-checkpoint)

## Verified on 2026-12-08

- **Dependencies.** ERP production advisories went from 1 critical and 24 high to 0 after the upgrades and the zod 4 migration. Android keeps two tooling-only advisories that are not in the app bundle. [Security](SECURITY_REPORT.md)
- **API.** 2,989/2,990 tests pass; the one failure is a known full-run flake that passes alone. The role matrix passed 419/419 and the mutation and custom-role probes 390/390. An error sweep over 783 routes leaves no 5xx except the fixture's intentional `/health` 503. Proof-of-delivery photo and signature upload passed 29/29 and the driver journey 62/62. [Regression](REGRESSION_REPORT.md)
- **Web.** The browser contract suite passed 45/45 on three profiles. Real business passed 4/4: purchase, dispatch, receiving, invoice and USD and EUR warehouse stock. Web units passed 703/703. `pnpm typecheck` is clean and the production build passes.
- **Android, on the emulator.** A Maestro purchase went through web supplier dispatch to Maestro receiving, and PostgreSQL reconciled it. A driver confirmed a delivery with a camera photo, a restaurant sent a chat PDF, and a supplier took an order from placed to delivered. The suite passed 80 suites and 323/323 tests. [Native](NATIVE_EXECUTION.md)

## Defects fixed in this cycle

- **Critical.** Any authenticated user could crash the API process through the upload endpoint (QA-API-BUG-013).
- **High.** A rejected async handler crashed the process (QA-API-BUG-014). Android drivers could not attach a delivery photo (QA-AND-BUG-001). Mobile chat attachments always failed (QA-AND-BUG-002).
- **Medium and Low.** About 20 routes answered 500 to bad input. A supplier Owner could not assign Viewer. The supplier mobile app could not complete shipped or pickup orders. One tracking label contradicted itself. [Bug register](BUG_REGISTER.json) · [Fix changelog](FIX_CHANGELOG.md)

## Required before sign-off

1. Commit the ERP and Android working trees on a release branch. Then rerun the full API, web unit, browser, Android Jest and Maestro suites against that commit, and record the build with `record-candidate.mjs`.
2. **iOS.** The four Android client fixes were copied to `supplify-mobile-ios` on 2026-12-08 (`src/` stays identical); iOS `tsc` is clean and Jest passes 80 suites, 323 tests. A simulator or device pass is still needed before the next iOS store build. [Parity log](../../mobile/MOBILE_FEATURE_PARITY.md)
3. **Not exercised by this local QA.** Exercise real Keycloak login on a device, push delivery, S3 storage with the malware scanner, payment-provider checkout, webhooks and rollback, and sustained load in a hosted dev or preprod environment. Billing is still mock-only.
4. **Product decisions.** Should mobile capture a drawn signature (the API accepts one; mobile sends a note)? Upgrade to Expo SDK 58 to clear the Android tooling advisories.

## Earlier cycles (still valid evidence)

ERP browser testing established restaurant purchase, supplier dispatch and delivery, exact-order receipt, inventory movement and invoice issuance in USD and EUR. Warehouse-backed ordering reserved stock, rejected a reservation overwrite and cleared the reservation at dispatch. [USD warehouse](evidence/web/real-warehouse-database.json) · [EUR warehouse](evidence/web/real-warehouse-eur-database.json) · [Android](evidence/native/android-order-database.json)

The stub checkout preserved invoice and payment state across concurrent retries. Signed tests checked Free Trial expiry, the Assistant entitlement and conversation boundary, and 12 selected order, invoice, role and branch assertions. The uncached category query measured 28.02 ms p95 against its 50 ms budget. The 2026-12-07 cycle fixed QA-WEB-BUG-006, QA-API-BUG-011 and QA-API-BUG-012. [Billing](evidence/billing-assistant/live-trial-expiry.json) · [Authorization](evidence/backend/signed-access-checks.json) · [Performance](PERFORMANCE_REPORT.md) · [Manual suite](MASTER_MANUAL_TEST_CASES.xlsx)
