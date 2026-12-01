# Audits & inventories

Active audit reports, route inventories, and performance/cache analysis. Historical point-in-time reports live in [`../archive/audits/`](../archive/audits/).

## Route & API coverage

| File                                                                 | Purpose                              |
| -------------------------------------------------------------------- | ------------------------------------ |
| [route-inventory.json](./route-inventory.json)                       | Machine-readable API route catalog   |
| [DEV_API_ROUTE_TEST_MATRIX.md](./DEV_API_ROUTE_TEST_MATRIX.md)       | QA matrix aligned to route inventory |
| [DEV_API_ROUTE_TEST_RESULTS.md](./DEV_API_ROUTE_TEST_RESULTS.md)     | Latest test run summary              |
| [dev-api-route-test-results.json](./dev-api-route-test-results.json) | Raw test results                     |
| [dev-api-preflight.json](./dev-api-preflight.json)                   | Preflight check output               |
| [partials/](./partials/)                                             | Per-phase route test JSON            |

## Feature & platform audits

- [Platform security and performance audit - 2026-12-01](./PLATFORM_SECURITY_PERFORMANCE_2026-12-01.md)
  covers ERP, Android, iOS, PostgreSQL and hosted evidence, with prioritized findings and remaining verification.

- [Full supplier code and feature audit - active](./SUPPLIER_FULL_AUDIT_2026-11-17.md)
  tracks all supplier feature areas, reproduced summary/delivery/route/rollover/quote/checkout/calendar defects,
  and outstanding source/runtime evidence.

- [Supplier dynamic workflow audit - 2026-11-17](./SUPPLIER_WORKFLOW_AUDIT_2026-11-17.md)
  records executable workflow checks, verified accounting/native corrections and
  mobile parity.

| File                                                                                                                       | Topic                               |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| [FINAL_PRODUCTION_AUDIT_2026-10-22.md](./FINAL_PRODUCTION_AUDIT_2026-10-22.md)                                             | Final API/web production readiness  |
| [CRON_AND_BACKGROUND_JOBS_AUDIT.md](./CRON_AND_BACKGROUND_JOBS_AUDIT.md)                                                   | Cron and background jobs            |
| [REORDER_BRANDING_DEALS_WAREHOUSE_SUPPORT_FEATURE_AUDIT.md](./REORDER_BRANDING_DEALS_WAREHOUSE_SUPPORT_FEATURE_AUDIT.md)   | Reorder, branding, deals, warehouse |
| [SUPPLIFY_DEMO_READINESS_AUDIT.md](../archive/audits/SUPPLIFY_DEMO_READINESS_AUDIT.md)                                     | Demo environment gaps               |
| [PLAN_TIER_FUNCTIONALITY_AUDIT.md](./PLAN_TIER_FUNCTIONALITY_AUDIT.md)                                                     | Plan tier behavior                  |
| [STOCK_STATUS_CRITERIA_AUDIT.md](./STOCK_STATUS_CRITERIA_AUDIT.md)                                                         | Stock status rules                  |
| [ADMIN_USAGE_METRICS_BACKEND_COMPLETION.md](../archive/audits/ADMIN_USAGE_METRICS_BACKEND_COMPLETION.md)                   | Admin usage metrics backend         |
| [DEV_API_AUTH_DEV.md](../archive/audits/DEV_API_AUTH_DEV.md)                                                               | Dev API auth notes                  |
| [SUPPLIFY_ROLE_TEST_MATRIX.md](./SUPPLIFY_ROLE_TEST_MATRIX.md)                                                             | Role test matrix                    |
| [supplify-quick-performance-ui-db-security-audit.md](../archive/audits/supplify-quick-performance-ui-db-security-audit.md) | Performance, UI, DB, security       |

## Performance & cache

| Folder                         | Contents                                               |
| ------------------------------ | ------------------------------------------------------ |
| [performance/](./performance/) | Global performance audit, current state, safe fix plan |
| [cache/](./cache/)             | Cache inventory and fix plan                           |

## Archived

Dated one-off reports (2026-07 security and pilot audits, 2026-09 demo audit, 2026-10-07 production audit, July 2026 performance reports, and the other rows above that link into `archive/`) live in [`../archive/audits/`](../archive/audits/).

### Archived (June 2026)

Moved to [`../archive/audits/`](../archive/audits/): `SUPPLIFY_FULL_DEV_AUDIT_2026.md`, `2026-06-17-full-app-audit-and-fixes.md`, `SUPPLIFY_AUDIT_FIX_LOG.md`, `ADMIN_UI_PERFORMANCE_REGRESSION_AUDIT.md`, `fixes-applied.json`.
