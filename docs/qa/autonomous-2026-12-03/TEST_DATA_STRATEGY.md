# Isolated QA data strategy

Use a unique run namespace such as `qa-20261203-<stream>-<random>` and addresses under `example.invalid`. Record synthetic IDs in a local fixture manifest; do not add passwords, session cookies, signing secrets or connection URLs containing credentials to tracked evidence.

## Core fixture topology

Create unrelated restaurant organizations RA/RB, each with two branches; unrelated supplier organizations SA/SB, each with two warehouses; one explicitly shared permitted relationship and one forbidden relationship. Give fixtures visibly distinct names and starting quantities so a cross-tenant leak cannot be mistaken for legitimate shared data. Add active, inactive, deleted/tombstoned and capacity-limit entities where the supported schema permits them.

Use separate owner, manager, purchaser, receiving, warehouse, driver, catalog, promotions, accountant, viewer and FOH users according to current canonical role definitions. Add custom least-privileged roles, organization-level users, a platform admin, consumer and signed-out guest only after reconciling their actual policy. Do not assume a tenant Owner has platform administrator rights.

For every action, record role membership, effective permissions, current tenant/branch/warehouse, plan/feature resolution and object ownership independently. Test RBAC denial with a plan that permits the feature, then plan denial with a role that permits it. Foreign-ID probes should vary URL, query, payload and active-context headers one at a time.

## Inventory and finance oracle

Use known physical stock such as 10 units, reserved 2 and available 8 across explicitly identified warehouses. Include pack/minimum increments and allowed fractional quantities. Snapshot physical, reserved, available, movements, assignments and fulfillment state before and after each stock-changing operation. Reconcile sums and exactly-once effects after cancellation, rejection, reassignment, receiving, transfer, failure and retries. Never infer database correctness from a displayed total.

Prepare independent decimal calculations for price × quantity, line/order discounts, tax, currency rounding, credits, invoices, recipe yield and valuation. Include zero and boundary values, but obtain a decision for ambiguous rounding/negative-stock/over-receiving rules instead of inventing policy.

## Runtime safety

Prefer an existing disposable harness. Read `tests/integrity/marketplace/README.md` before marketplace fixtures; its expected PostgreSQL version/database and destructive reset boundaries are part of the harness contract. Reject any reset target that is shared, remote or not proven disposable. A version/configuration mismatch is an environment blocker until reproduced under the supported setup, not automatically a product vulnerability.

Give concurrent test streams separate databases/ports or explicitly partitioned namespaces. Disable background crons unless the case owns them. Stub or locally capture email, SMS/WhatsApp, push, payment and storage deliveries; never contact real customer recipients. In API tests touching admin activity, mock the cache module so reads cannot mutate a live Redis instance. Direct outbound integrations require an explicitly verified sandbox.

Web route interception is useful for deterministic UI states and must be labeled as mocked HTTP coverage. It does not prove real Keycloak, database, API, mail delivery or cross-application workflows. Native source/type tests do not prove a device screen renders. Android cannot stand in for iOS.

## Edge-case datasets

Include empty and paginated collections, long and unbreakable names, Arabic/non-Latin text, emoji, missing optional fields, very large counts, invalid enums/IDs, deactivated references, stale prices and expired tokens. Use inert hostile strings and controlled failure injection only inside isolated fixtures. Use deterministic clocks for expiry and jobs, plus actual tzdb-derived DST boundary fixtures for reservations and reports.

## Cleanup and reproducibility

Record seed version and fixture provenance before execution. Reset only the verified disposable database or objects identified by this run's namespace; retain sanitized evidence and failure reproductions. Avoid deleting local user artifacts or unrelated generated output. A later session should be able to rerun a case from the stored seed and build metadata without reusing credentials from reports.
