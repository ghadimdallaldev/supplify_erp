# Supplify autonomous QA initiative

Started 2026-12-03. The initiative remains open until release criteria are supported by actual execution evidence. A discovered route, a generated test case or a historical test file is not an executed test.

The authorized scope is local, development and preproduction with isolated synthetic data. Production changes, real customer communications, real charges and irreversible infrastructure operations are excluded without further explicit authorization. Preserve unrelated existing changes and record the exact source commit plus working-tree changes for every tested build.

## Inventory and traceability

Run `node scripts/qa/discover-master-surfaces.mjs` and then `python scripts/qa/generate-master-suite.py`. The first script reads source without importing application startup or credentials. It records the web route tree, literal Express routes and mounts, native screens and navigation registrations, overlay/form invocation sites, canonical features/permissions/roles, migration declarations, jobs, integration sources, existing test paths and relevant requirements documents in `DISCOVERY.json`.

The second script generates matching JSON, Markdown and Excel manual suites, the requirements matrix and canonical role-permission workbook. IDs are stable hashes of the scoped scenario, so rerunning the exporter preserves results. `EXECUTION_RESULTS.json` can apply explicit per-case outcomes. A PASS/FAIL requires an actual result plus evidence; all other unexecuted cases remain NOT RUN. The ten concrete `QA-WEB-001` through `QA-WEB-010` Playwright browser cases retain their spec IDs.

The generated suite is a broad source-seeded baseline, plus explicit critical workflows. It does not establish that every documented rule or runtime variant is already decomposed. During exploration, expand distinct requirements into separate cases, reconcile computed/conditional routes and retain unresolved surfaces visibly. Never treat implementation alone as the acceptance oracle.

## Execution ownership and isolation

| Workstream                 | Ownership                                                                        | Shared-data rule                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Inventory and manual suite | Discovery scripts, inventory, traceability and manual-suite workbooks, QA skill  | Read-only source discovery; never mutate running application fixtures                                  |
| Backend/database           | API regressions, security/RBAC and transactional invariant evidence              | Disposable database/port per harness; no shared Redis cache or real outbound delivery                  |
| Web                        | Local browser interaction, screenshots/traces, web fixes and browser regressions | Synthetic fixtures; intercepted browser tests explicitly labeled separately from live backend journeys |
| Android/iOS                | Separate platform capability probes, device evidence and native tests            | Record build, device, OS, API target and dataset; no production accounts                               |
| Integration/reviewer       | Bug register, progress, reports, parity documentation and independent retest     | One owner per shared report; critical fixes independently verified where tooling permits               |

Source changes must satisfy `AGENTS.md` parity and documentation gates. Shared API/auth/RBAC/types/feature/notification changes require both native repos or a documented allowed exception. Add a dated parity-log entry for substantive changes. Never edit a committed SQL migration. Use pnpm for repository package commands.

## Risk-first batches

1. Verify capabilities and safe environment: repo revisions/dirty trees, browser engines, Android device/emulator, actual iOS runtime, isolated PostgreSQL, Keycloak 8180, local sinks, build/test tool versions and network restrictions.
2. Authentication, tenancy, branch context, canonical RBAC and feature/subscription separation. Exercise UI plus direct API ID changes. Include socket access and revocation.
3. Order creation through supplier acceptance, reservations/allocation, driver proof/delivery and receiving. Reconcile stock, finance, invoices, events and reports before/after every transition. Include concurrent overselling, duplicate writes and rollback.
4. Catalog, quick lists, quotes/contracts, promotions, inventory adjustments/transfers/waste, recipe costing and exports. Calculate expected monetary and quantity results independently.
5. Consumer storefront, reservations/capacity/DST, staff portal, billing lifecycle and sandbox webhooks. Capture all communication locally.
6. Assistant context, approval/expiry/replay controls, prompt injection and Arabic/English behavior. Treat roadmap-only capabilities as requirements questions until verified.
7. Screen-by-screen visual, keyboard/accessibility, native interruptions, Arabic/RTL, responsive and failure-state exploration. Open each discovered overlay/form in its owning route.
8. Reproducible security/performance experiments, dependency advisory checks and background-job failure/retry tests. Record workload, fixture size, hardware, sample count, percentile/latency and measurements; distinguish absent tooling from product failures.

After every confirmed bug: record reproduction/evidence and severity, identify affected clients, implement the root-cause fix, add meaningful regression coverage, rebuild, repeat the original interactive/API scenario and run related regressions. Update `BUG_REGISTER.xlsx`, `FIX_CHANGELOG.md`, case outcomes and release constraints together. Do not weaken checks or skip legitimate failures to obtain green output.

## Evidence and checkpoints

Use `evidence/web/`, `evidence/backend/`, `evidence/native/` and `evidence/discovery/` for stream-specific artifacts. Sanitized evidence must identify the case/scenario, command or interaction, actual result, timestamp, build/commit, environment and fixture scope. Screenshots should include meaningful state; before/after fixes need comparable viewports. Store credentials and tokens outside tracked reports/evidence.

`EXECUTION_PROGRESS.md` is the resume checkpoint. Record executed cases by platform, failures/bugs, unresolved requirements, blocked tooling, pending retests and exact next independent actions. `REGRESSION_REPORT.md` must distinguish unit/mocked/API/real-database/browser/device coverage; one level cannot imply another. Never import historical pass counts as current results.

## Release assessment

The evidence-based verdict is GO, CONDITIONAL GO or NO-GO. Unknown critical workflows, unverified tenant isolation, financial/stock integrity gaps, unresolved high/critical defects or missing required native execution prevent an unconditional GO. Report web, Android and iOS separately. Bind the verdict to the tested commit/build and disclose all blocked/untested areas. A resumable checkpoint is not initiative completion or a claim that Supplify is bug-free.
