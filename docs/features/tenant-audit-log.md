# Tenant Audit Log

> Pricing model note: plan names, prices, limits, and upgrade examples in this document may reflect the legacy tier catalog. Current commercial guidance lives in [../product/four-plan-pricing-model.md](../product/four-plan-pricing-model.md) and [../product/plans-and-limits.md](../product/plans-and-limits.md). Use those documents for current public names, limits, trial behavior, add-ons, AI allowances, and billing status.

## Overview

Restaurant and supplier owners can review activity in their tenant via the unified `audit_logs` table (migration `0046`). Entries are scoped by `tenant_type` and `tenant_id`.

**Plan gate:** `tenant_audit_log` — **Gold+** only (off on Free Trial and **Silver**). Settings → **Activity** tab hidden when disabled.

## API

Requires auth and tenant context (`RESTAURANT` or `SUPPLIER`).

| Method | Path                      | Permission        | Description                                                                |
| ------ | ------------------------- | ----------------- | -------------------------------------------------------------------------- |
| GET    | `/api/audit/logs/filters` | `SETTINGS_VIEW`   | Dropdown options: `actions[]`, `resourceTypes[]` (`value` + human `label`) |
| GET    | `/api/audit/logs`         | `SETTINGS_VIEW`   | Paginated logs; filters: `userId`, `action`, `resourceType`, `from`, `to`  |
| GET    | `/api/audit/logs/export`  | `SETTINGS_MANAGE` | CSV export (max 5000 rows)                                                 |

### UI filters (Settings → Activity)

- **Action** and **Resource type** are select dropdowns with human-readable labels (e.g. “Order placed”, “Order”), not free-text codes.
- Options merge the known catalog (`apps/api/src/lib/audit-labels.js`) with distinct values already stored for the tenant.
- **From** / **To** remain date pickers.

### Response fields

- `action` — machine id (`action_type` from DB)
- `action_label` — display label for UI/CSV
- `resource_type` / `resource_id` — from `payload_json` and `target_id`
- `resource_type_label` — display label for resource type
- `user_name`, `user_email` — joined from `app_user`
- `ip_address` — masked (/24 for IPv4)
- `metadata` — full `payload_json`

## Writing audit entries

Use `writeAuditLog(req, opts)` from `apps/api/src/lib/audit.js`. Tenant context is filled from `req.tenantContext` when omitted.

Pass `action_type`, `target_id` and `payload_json: { resource_type, ...details }`.
The writer does not accept the legacy `action`, `entityType`, `entityId` or
`metadata` option names. Incorrect names can leave a successful mutation without
an audit entry because PostgreSQL requires `action_type`.

Audited mutations include (non-exhaustive):

- Order placement (`order.created`)
- Product create/update (`product.created`, `product.updated`)
- Promotion create/update
- Order amendment lifecycle
- Growth invitations (`growth.invite_sent`), restaurant connection responses
  (`growth.connection_accepted`, `growth.connection_declined`) and sponsorship
  lifecycle events (`growth.sponsorship.*`). These callers use the unified writer
  contract after the 2026-12-03 QA correction; real PostgreSQL regressions verify
  actor, tenant, target and resource metadata persistence.

`resource_type` is stored in `payload_json`; no extra migration (`0075`) required.

## Demo / seed data

Tier catalog and other seeds insert orders and products **directly in SQL**, so they do not call `writeAuditLog`. The activity log stays empty until:

1. Users perform real actions in the app (e.g. place an order), or
2. You run **`pnpm run seed:audit-backfill`** once to create `order.created` / `product.created` rows from existing seed data (timestamps match `placed_at` / `created_at`).

`seed:tier-catalog` runs the backfill automatically at the end.
