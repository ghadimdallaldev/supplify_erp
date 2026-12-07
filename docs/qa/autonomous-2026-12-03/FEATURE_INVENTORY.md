# Feature inventory

Discovered on 2026-12-03 from ERP commit `9db9e6ebece573cf87d2202c069556fc6bcf391b` and sibling commits recorded in DISCOVERY.json.

This inventory records source declarations and invocation sites. Runtime reachability, feature variants and business-rule completeness remain execution/reconciliation work.

| Surface                           | Count |
| --------------------------------- | ----: |
| web routes                        |   100 |
| api endpoint definitions          |   780 |
| api resolved definitions          |   762 |
| api mounted method paths          |   761 |
| api unresolved definitions        |    18 |
| android screen files              |    92 |
| android navigation registrations  |   133 |
| ios screen files                  |    92 |
| ios navigation registrations      |   133 |
| ui surface invocations            |   278 |
| unique feature keys               |    81 |
| permission keys                   |    57 |
| role definitions                  |    16 |
| migration files                   |   242 |
| historical table declarations     |   256 |
| historical foreign key references |   551 |
| job sources                       |    19 |
| existing test files               |   680 |
| requirement documents             |   101 |

## Inventory artifacts

DISCOVERY.json contains each route/endpoint/mount, native screen and navigation registration, UI invocation site, feature key, permission/role definition, historical schema declaration/reference, job source, integration source, existing test path and requirement-document path.

REQUIREMENTS_TRACEABILITY_MATRIX.json/.xlsx link those surfaces to manual case IDs. MASTER_MANUAL_TEST_CASES.xlsx/.md and TEST_CASES.json share the same cases and honest execution statuses.

## Known discovery limits

- Conditional feature/role branches require runtime exploration.
- Regex mounts, computed router names, callback-generated routes and external Keycloak pages require manual reconciliation.
- Unresolved API paths are explicitly retained as local definitions.
- Overlay inventory counts invocation sites; opening every state still requires interactive QA.
- Migration CREATE/REFERENCES inventory is historical and does not assert live schema state.
- Screen filenames and navigation registrations do not establish reachability or operating-system support.

## Ambiguous requirements requiring decisions

- Historical or incomplete documentation is not the acceptance oracle by itself. Reconcile current intended plan catalog, downgrade handling and subscription limits with business ownership.
- Confirm current approval requirements for every assistant action; roadmap entries may describe unsupported capabilities and must not be assumed implemented.
- Confirm supported order scheduling/recurrence, receiving-overage tolerance, negative stock policy, financial decimal rounding and promotion/contract/loyalty precedence before accepting ambiguous outcomes.
- Confirm multi-device logout/revocation semantics, invitation recipient matching, consumer guest deduplication and DST ambiguous/nonexistent-time policy.
- Canonical tenant role defaults do not fully describe custom roles, organization ownership/inheritance, platform administrators, consumers or guests. Their runtime decision table remains open.
- Performance acceptance needs agreed workload sizes, device classes and latency budgets; measured results alone do not establish a release SLA.

## Existing automated tests

680 test files were inventoried. Presence is not proof of executed assertions or current pass status. See REGRESSION_REPORT.md and execution evidence for actual results.
