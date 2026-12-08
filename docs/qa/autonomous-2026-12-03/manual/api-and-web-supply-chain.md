# API and web Supply chain

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-SEC-003 — Audit production dependencies against the registry advisory database and classify reachability of critical and high findings

**module:** Supply chain

**submodule:** Dependency advisories

**feature:** Production dependency advisory status

**application platform:** API and web

**user role:** n/a

**required subscription:** n/a

**preconditions:** [   "Registry reachable" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** No critical or high advisories, or each one triaged with reachability and a remediation owner

**actual result:** After the dependency upgrades and zod 4 migration: pnpm audit --prod reports 0 advisories over 654 production dependencies. Android: 1 high (zod 3.25.76 inside @expo/cli) and 1 moderate (glob 7.2.3 in the Jest coverage preset), both developer/build tooling outside the app bundle; accepted until an Expo SDK 58 upgrade.

**priority:** P1

**risk level:** HIGH

**test category:** Security

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/security/pnpm-audit-prod-2026-12-07.json",   "evidence/security/pnpm-audit-prod-2026-12-08.json",   "evidence/security/android-pnpm-audit-prod-2026-12-08.json" ]

**related bug id:** QA-DEP-BUG-001

**automation eligibility:** Yes

**regression status:** PASS

**requirement id:** REQ-QA-SEC-003

**source reference:** pnpm-lock.yaml

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44 + working tree 2026-12-08; Android d5a50bc + working tree

1. Run pnpm audit --prod --json
   Expected: No critical or high advisories, or each one triaged with reachability and a remediation owner
