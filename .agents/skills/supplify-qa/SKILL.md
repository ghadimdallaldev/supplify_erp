---
name: supplify-qa
description: Run and resume evidence-backed Supplify QA cycles across ERP/API, Android and iOS, with isolated fixtures, traceable manual suites and bug retests. Use for an explicitly requested QA initiative or regression cycle, not routine unrelated edits.
---

# Supplify QA cycles

Read the current root and affected native `AGENTS.md` files. User authorization defines the allowed environments; the historical QA workspace does not authorize production changes, real communications, charges or destructive resets.

For the active cycle, inspect `docs/qa/autonomous-2026-12-03/EXECUTION_PROGRESS.md`, `TEST_ENVIRONMENT.md`, `BUG_REGISTER.xlsx` and `RELEASE_READINESS_REPORT.md`. Preserve executed cases and unrelated work. Start a new dated workspace if the user requests a new independent cycle; do not silently rewrite historical evidence.

`node scripts/qa/discover-master-surfaces.mjs [workspace]` inventories source without starting services. `python scripts/qa/generate-master-suite.py --workspace <path>` exports matching JSON/Markdown/Excel cases and traceability. Source-seeded cases require requirement reconciliation; unresolved mounts and runtime variants stay visible. Regeneration preserves outcomes by stable case ID. Apply explicit results through `EXECUTION_RESULTS.json` containing `{"results":[{"test_case_id":"...","execution_status":"PASS","actual_result":"...","evidence":["..."]}]}`. Executed outcomes require actual results and evidence.

Establish exact repo revisions, dirty trees, build IDs, device/browser versions and API targets before testing. Use disposable local/nonproduction data and local capture sinks for all communications. Read the marketplace harness README before database tests; a reset target must be verified disposable. Mock `apps/api/src/lib/cache.js` in admin-activity API tests to avoid touching a live Redis instance.

Prioritize tenant/branch isolation and RBAC/plan separation, then full order → allocation → driver → receiving workflows with independent stock/finance oracles. Continue through the inventory and requirement gaps. Open real screens/forms/overlays, exercise invalid/interrupted states, and capture sanitized logs/traces/screenshots. Label mocked HTTP, unit, real database, browser, Android and iOS coverage separately. A source/typecheck pass or Android run cannot imply iOS interaction.

For a confirmed defect, persist reproduction and severity, check all affected clients, fix the root cause, add a meaningful regression, rebuild, rerun the original scenario and related regressions. Independently verify critical fixes when authorized tooling/agents permit it. Do not weaken legitimate assertions or skip failing coverage for green results. Shared API/auth/RBAC/types/notification/feature changes require both mobile repos or an explicit documented allowed exception, the dated parity log and affected domain docs.

Update progress, defect status, execution evidence and reports after each batch. Retain NOT RUN/BLOCKED for missing runtime or credentials and pursue independent modules. Bind GO/CONDITIONAL GO/NO-GO to the actual tested commit/build; disclose every critical untested workflow and platform. Never turn a resumable checkpoint into a claim of full initiative completion.
