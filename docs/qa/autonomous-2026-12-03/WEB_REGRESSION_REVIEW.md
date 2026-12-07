# Independent web regression and QA infrastructure review

Review date: 2026-12-03. Base ERP source commit: `9db9e6ebece573cf87d2202c069556fc6bcf391b`; QA changes remain working-tree changes. This review is by the inventory/regression agent, separate from the web implementation owner.

## Regression baseline and retest

The initial web run reported 188 files with 154 failed/34 passed and 681 tests with 418 failed/263 passed. Many failures cascaded from replacement browser globals left behind by service-worker tests, including React's `Should not already be working` errors. The preserved excerpt is `evidence/web/unit-initial-failure-excerpt.log`; these are failed baseline results, not open product defects until isolated reproduction establishes a product cause.

The shared test setup now restores `vi.stubGlobal` and `vi.stubEnv` substitutions after each test, following React Testing Library cleanup. The service-worker tests intentionally replace `window` and `navigator`; failing to restore those replacements can poison later tests in a reused worker. This correction restores the actual test environment rather than altering product assertions or disabling security/business rules.

A fresh full run was launched with the normal Node resolver, fork pool, maximum two workers and minimum one. `NODE_OPTIONS=--preserve-symlinks --preserve-symlinks-main` was rejected for this web test run after it caused PostCSS dependency resolution to fail on `normalize-range`; no dependency or product code was changed to mask that failure. The final clean-run result is pending in `evidence/web/unit-final.json` and `unit-final.log`. Only a completed JSON report and actual process exit may establish final counts.

## Browser assertion review

The public-flow suite checks actual running browser UI with explicitly intercepted auth/API responses and blocked external requests. It does not prove hosted identity, mail delivery, real database or native application behavior. Assertions retain return-path safety, signed-out deep-link context, legal/back navigation, invalid staff-email request suppression, failure recovery, empty-state behavior and document overflow checks.

The locale test now reloads after choosing Arabic, so persisted locale is exercised beyond checking a storage assignment. The signed-out public-shop account case expects the existing consumer role guard to return to login with `/shop/account` context. This correction aligns the test with declared access behavior; it does not remove the authentication assertion.

The authenticated browser contract suite separately checks denied order access without a protected data fetch, transient session retry without losing the deep link, order-tab selection/reload and malformed URL-fragment handling. The denied-role fixture must be described as a custom permissionless role: canonical Viewer includes `ORDERS_VIEW`, so a synthetic empty permission set must not be misreported as canonical Viewer policy. The web owner accepted that clarification.

No `.skip`, `.only`, removed assertion or increased retry count was introduced by this review. Browser/mobile viewports and WebKit remain web coverage; they do not count as Android/iOS native execution.

## Native parity-checker verification

The checker previously compared all of `app.json` byte-for-byte. Android and iOS EAS projects intentionally have separate Expo slugs/project IDs. `sharedAppConfig` clones the input and omits only those two identity fields before deep equality; it retains native bundle/package identifiers, permission arrays, API settings and other EAS settings.

Independent commands succeeded:

- `node --test scripts/mobile/parity-config.test.mjs`: 2 tests passed, 0 failed/skipped. Negative cases still detect identifier, permission, API URL and additional EAS-setting drift, and source input objects remain unchanged.
- `node scripts/mobile/verify-ui-parity.mjs`: 387 source files, 2,122 registered copy entries, 34 direct imports, zero errors.

These are configuration/source parity checks. They are not evidence of a native device screen, hosted authentication or app-store build acceptance.

## Suite usability and export validation

The source-seeded manual suite is grouped by application and functional module in Excel and in linked Markdown module files. The Markdown entrypoint is a navigable index instead of a single roughly ten-megabyte document. Stable scenario IDs preserve explicit execution outcomes; generated source discovery never supplies a PASS.

The exporter validates unique case IDs, resolves requirement-to-case references and reopens each workbook to compare its data-row count with the JSON source. The latest machine-readable validation is written to `evidence/discovery/export-validation.json`. Source discovery retains unresolved API mounts and conditional/runtime limits; the suite is a baseline requiring further requirements decomposition and execution, not an exhaustive-coverage assertion.
