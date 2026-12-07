# Autonomous QA

Start with the [active QA workspace](../qa/autonomous-2026-12-03/MASTER_QA_PLAN.md) and use the project `supplify-qa` skill when resuming a QA cycle. The [execution checkpoint](../qa/autonomous-2026-12-03/EXECUTION_PROGRESS.md) links verified case evidence and remaining gates.

Use the existing pnpm installation and run `pnpm exec playwright install chromium webkit` to provision local browser engines. The browser-only commands are `pnpm qa:browser:smoke`, `pnpm qa:browser:critical`, `pnpm qa:browser:full`, and `pnpm qa:browser:nightly`. They start a loopback web server and intercept API traffic. For a separately started server, set `QA_EXTERNAL_WEB=1`. If that server uses a separate local API origin, give the command the same `QA_API_URL` used to start the server.

For real business testing, create a disposable PostgreSQL 16 database named `web_e2e` at loopback port 55463. Run `node scripts/qa/local-business-fixture.mjs serve` in a separate terminal, followed by `pnpm qa:business`. The initial seed resets the disposable fixture's known product and plan data. For a second API process that preserves the seeded database, run `node scripts/qa/local-business-fixture.mjs serve-reuse` and set `QA_REUSE_FIXTURE=1` for the business test command. Then run `node scripts/qa/check-received-order.mjs` against the recorded order. Local ports and authentication boundaries are in the [environment document](../qa/autonomous-2026-12-03/TEST_ENVIRONMENT.md).

The GitHub pull request workflow runs typecheck, API and web unit suites and the browser regression suite. The real database and device workflows have separate isolated-runner requirements. Browser CI setup follows [Playwright's CI guide](https://playwright.dev/docs/ci).

For checkout verification, provision `rbac_audit` on the disposable PostgreSQL 16 instance on port 55463 with `node scripts/qa/local-business-fixture.mjs migrate-rbac`. The signed HTTP exercise in `docs/qa/autonomous-2026-12-03/evidence/billing-assistant/exercise.mjs` verifies the PostgreSQL identity before starting the API and uses the stub billing gateway. Run it with `node` to write the live result beside the script.

After rebuilding the web application and exporting the iOS Hermes bundle, run `node scripts/qa/record-candidate.mjs <working-tree-ios-bundle-path>` to emit the local source and artifact manifest. The source hashes cover the recorded Git bases and the working-tree source files. Android runs against a local Metro bundle on the emulator.
