# Warehouse fulfillment

> Pricing model note: plan names, prices, limits, and upgrade examples in this document may reflect the legacy tier catalog. Current commercial guidance lives in [../product/four-plan-pricing-model.md](../product/four-plan-pricing-model.md) and [../product/plans-and-limits.md](../product/plans-and-limits.md). Use those documents for current public names, limits, trial behavior, add-ons, AI allowances, and billing status.

Warehouses are a **fulfillment** concept inside a supplier branch (not a separate account). Suppliers manage locations, per-warehouse inventory, delivery zones, and optional multi-warehouse routing.

On Android and iOS, users open stock details from the warehouses they can
access. The screen shows the returned physical, reserved and available
quantities and the reorder point when supplied. Search covers the loaded
pages by product name or SKU. A physical count requires `WAREHOUSES_MANAGE`,
preserves reserved and unavailable stock, and uses the existing warehouse
inventory update endpoint.

## Feature flags

| Key               | Plans (supplier)                  | When off                                     | When on                              |
| ----------------- | --------------------------------- | -------------------------------------------- | ------------------------------------ |
| `warehouses`      | Silver+ (Silver: **1** warehouse) | No warehouse UI/API (Free: 0)                | CRUD, inventory per warehouse, zones |
| `multi_warehouse` | Gold+                             | Single default warehouse fulfills all orders | Per-item routing, split fulfillment  |

Both flags appear in **Admin → Features** (global + per-tenant override).

Stock operations supplied with a transaction client resolve organization billing,
subscription and trial features, tenant/global overrides and warehouse existence
through that same connection. These reads bypass shared entitlement caches and
singleflight. A rollback cannot cache an uncommitted subscription or override.
Missing compatibility-subscription creation uses the same executor. Stock feature
reads run sequentially, and both subscription constructors tolerate an existing
nonterminal tenant row through the unique index introduced in migration 0171.
This also supports a one-connection pool for legacy and warehouse checkout.
The 2026-11-19 PostgreSQL regressions exercise both modes, branch billing, trial
targets and rollback in `tests/integrity/supplier-stock-entitlements.pg.test.js`
and `tests/integrity/supplier-order-checkout.pg.test.js`.

### Per-supplier toggle

`multi_warehouse` also requires `supplier.multi_warehouse_enabled = true` and `fulfillment_mode = 'multi'`. A Gold supplier can keep single-warehouse mode while on a plan that allows multi-warehouse.

Configure under **Settings → Warehouses** (toggle) or `PATCH /api/suppliers/me/fulfillment`.

## Permissions

- `WAREHOUSES_VIEW` — list warehouses, inventory, zones, routing preview
- `WAREHOUSES_EDIT` — update warehouse metadata and set default (Warehouse Manager)
- `WAREHOUSES_MANAGE` — create warehouses, deactivate, and manage delivery zones

`PATCH /api/warehouses/:id` uses `WAREHOUSES_EDIT`. Setting `is_active: false` additionally requires `WAREHOUSES_MANAGE`.

Platform admins must impersonate a supplier to list or mutate warehouses, drivers, and inventory (including adjustments, alerts, settings, and alert acknowledge). Warehouse-mode product PATCH and adjustments update `warehouse_inventory` first, then mirror the aggregate into legacy `inventory`. `GET /api/orders/:id/warehouses` requires the same tenant order access as order detail. `?supplier_id=` is accepted only when it matches that tenant. Product `initialStock` writes the legacy `inventory` row and mirrors into `warehouse_inventory` for warehouse-mode suppliers. Auto-creating a paid supplier's default `MAIN` warehouse via `createDefaultWarehouseForSupplier` also invokes `seedMissingWarehouseInventoryForSupplier` so pre-existing legacy product stock and inactive-warehouse stock remain authoritative and visible in catalog/inventory endpoints. Warehouse joins use `getWarehouseSupplierColumn()` (`tenant_id` preferred over `supplier_id`). Product inventory GET uses warehouse totals when the supplier is in warehouse mode, including products that have no legacy `inventory` row.

## Single vs multi-warehouse

- **Single** (`fulfillment_mode = 'single'`): one `order_warehouse_assignment` row per order (`order_item_id` null), using `default_warehouse_id` or first active warehouse.
- **Multi** (plan flag + supplier toggle): one assignment per line item; routing rules choose the warehouse.

Existing order flows are unchanged when multi-warehouse is off.

## Routing engine

Priority (lowest number wins within same rule type ordering in `warehouseRouting.js`):

1. **product** — exact `product_id`
2. **shelf** — the product is on the rule's `shelf_id` (one of the supplier's own shelves)
3. **category** — the product's leaf platform `category_id` (rules on departments are rejected)
4. **zone** — restaurant address matches the rule's `delivery_zone`, not merely some other zone of the same warehouse. Radius is used only when `zone_type` is `radius`. Polygon holes do not count as inside, including rings-format coverage. Postal codes match after trimming, removing spaces, and ignoring case. A shorter code also matches a longer one at a district boundary, so SW1 covers SW1A 1AA and E1 covers E1 6AN, while SW1 does not cover SW10 and a numeric code such as 11 does not cover 1100. Dispatch and route area labels use a postal or radius zone only when the delivery destination matches it (order snapshot, then branch, then restaurant). Branch zones use that same destination match. Otherwise they show the city. `PATCH /api/warehouses/:id/zones/:zoneId` stores one coverage type. A postal zone clears radius and center, and a radius zone clears postal codes, so a later edit cannot flip the match. A name-only update leaves coverage as it is. A radius zone needs a positive radius and a center; a postal zone needs at least one code.
5. **stock_available** — `warehouse_inventory.quantity_available` ≥ line qty
6. **default** — explicit default rule or supplier default warehouse
7. **fallback** — first active warehouse

The release 1 category backfill turns a rule on a supplier-owned category into a `shelf` rule on
the shelf made from it. Archiving a shelf that a rule uses returns `409 SHELF_IN_USE`. See
[platform-categories-and-shelves.md](./platform-categories-and-shelves.md).

A product rule aimed at an inactive warehouse does not block the active warehouses. Listing the same product twice on an order does not fail tenant ownership. Stock used to choose the warehouse is locked in that transaction before the choice, in a stable warehouse and product order. Completing a pick wave marks packed only the warehouse leg that pick list belongs to.

On assignment in multi mode, stock is reserved: `quantity_available` decreases, `quantity_reserved` increases. Route optimization loads the depot warehouse using `getWarehouseSupplierColumn` so `tenant_id` and `supplier_id` schema variants both resolve.

## Inventory source of truth (P0-1)

Order place / cancel / reject / dispatch use **one** stock path via `supplier-order-stock.service.js`:

| Mode        | Condition                                                     | Place                                                               | Cancel / Reject         | Dispatch                                                         |
| ----------- | ------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------- | ---------------------------------------------------------------- |
| `warehouse` | `warehouses` or `multi_warehouse` plan feature + ≥1 active WH | Reserve `warehouse_inventory` only                                  | Release WH reservations | Commit reserved → on-hand                                        |
| `legacy`    | No warehouses feature / no active warehouses                  | Reserve `inventory` (`available_qty -= qty`, `reserved_qty += qty`) | Restore `inventory`     | Consume reservation (`reserved_qty -= qty`) when the order ships |

Legacy `inventory` is kept for UI/compatibility. When warehouse mode is on, a legacy product-level adjustment applies a **delta** to one owned warehouse (the requested `warehouseId` or the supplier default). It does not overwrite that warehouse with the full product aggregate, which would inflate multi-warehouse stock. Warehouse names and product rows are joined only when `warehouse.supplier_id` / `product.supplier_id` match the tenant (including pick lists, drivers, routing rules, auto-routing context, fulfillment board, and order warehouse assignments). Delivery-board branch name/coord joins require `branch.tenant_id` to match the order restaurant. Dashboard low-stock previews sum `warehouse_inventory` only through owned active warehouses. Creating a product with `warehouse_id` rejects IDs that are not an active warehouse of the same supplier. Single-warehouse assign also requires `default_warehouse_id` to be an active warehouse of that supplier. Fulfillment `warehouse_id` query filters, driver list filters, and pick-wave generation reject a foreign warehouse with 400 instead of returning an empty scoped set. Ops tooling:

- `node apps/api/scripts/seed-warehouse-inventory-from-inventory.js [--apply]`
- `node apps/api/scripts/reconcile-inventory-sources.js [--apply-seed-missing-wh] [--apply-mirror-legacy]`

Design: `docs/archive/superpowers/specs/2026-07-23-inventory-source-of-truth-design.md`.

## API (supplier)

All warehouse routes: `requireAuth` → `requireFeature('warehouses')` → `requirePermission(...)`.

| Method                | Path                                                | Notes                                                   |
| --------------------- | --------------------------------------------------- | ------------------------------------------------------- |
| GET                   | `/api/warehouses`                                   | List + summary counts                                   |
| POST                  | `/api/warehouses`                                   | First warehouse auto-default                            |
| PATCH                 | `/api/warehouses/:id`                               | Update                                                  |
| DELETE                | `/api/warehouses/:id`                               | Soft deactivate                                         |
| POST                  | `/api/warehouses/:id/set-default`                   | Atomic default swap                                     |
| GET/PATCH             | `/api/warehouses/:id/inventory`                     | Per-warehouse stock; PATCH is partial and product-owned |
| GET                   | `/api/warehouses/:id/orders`                        | Open assignments                                        |
| GET/POST/PATCH/DELETE | `/api/warehouses/:id/zones`                         | `delivery_zone` rows                                    |
| GET/POST/PATCH/DELETE | `/api/warehouses/routing/rules`                     | `requireFeature('multi_warehouse')`                     |
| POST                  | `/api/warehouses/routing/simulate`                  | Preview only; stock is supplier-warehouse scoped        |
| GET/PATCH             | `/api/suppliers/me/fulfillment`                     | Toggle + mode                                           |
| GET                   | `/api/orders/:id/warehouses`                        | Assignments (all modes)                                 |
| PATCH                 | `/api/orders/:id/warehouses/:assignmentId`          | Atomic reassign (`warehouse_id`); pending/picking only  |
| POST                  | `/api/orders/:id/warehouses/:assignmentId/dispatch` | Mark dispatched + commit reserved stock                 |

Order creation (`POST /api/orders`, supplier manual create) calls `reserveStockForPlacedOrder` in the **same transaction** (warehouse reserve XOR legacy deduct); failure rolls back the order.

## Mobile dispatch

The Supplier dispatch queue reads the pending, assigned, out-for-delivery and
delivered-today buckets from `/api/fulfillment/dispatch`. A row refers to one
driver assignment, so one order can appear more than once for multiple legs.
The queue reports when the server caps a bucket. Route groups and progress come
from the existing fulfillment routes list and detail endpoints.

Selecting a driver is a separate step from confirming assignment. A planned
route uses the existing route update. Single-order assignment, reassignment,
retry and rollover still use their order or leg endpoints. An order with
multiple warehouses can require choosing a warehouse stop before confirming.
The route map shows available GPS positions and destinations using the configured
provider or the device map. The route timeline remains available without GPS.

## Frontend

- **Settings → Warehouses**: gated by `entitlements.features.warehouses` (`useGetEntitlementsQuery`).
- **Warehouse delivery zones**: **Settings → Warehouses → Manage zones** — `WarehouseZonesPanel` saves an explicit coverage type (postal codes or radius). Editing a postal zone does not turn it into a radius because leftover coordinates are still stored. Polygon zones keep their drawn area until the type changes. Uses `listZones` / `createZone` / `updateZone` / `deleteZone` RTK endpoints.
- Multi-warehouse toggle: gated by `multi_warehouse` plan flag; calls fulfillment API.
- **Order detail**: shows per-item warehouse badges when `multiLocationFulfillment` is true.
- **Fulfillment → Pick lists**: `PickListsTab` on `/app/fulfillment` — generate waves, view pick lists, complete picking. API: `/api/fulfillment/waves/*` (`fulfillment/waves.js`, `pick-lists.service.js`). Migration `0177_pick_lists_hardening.sql` adds `order_item_id` on `pick_list_item`.

## Pick lists and waves

| Method | Path                                          | Permission           | Description                       |
| ------ | --------------------------------------------- | -------------------- | --------------------------------- |
| POST   | `/api/fulfillment/waves/generate`             | `FULFILLMENT_MANAGE` | Create delivery wave + pick lists |
| GET    | `/api/fulfillment/waves`                      | `FULFILLMENT_VIEW`   | List waves for supplier           |
| GET    | `/api/fulfillment/waves/:id`                  | `FULFILLMENT_VIEW`   | Wave detail + pick lists          |
| POST   | `/api/fulfillment/waves/:id/complete-picking` | `FULFILLMENT_MANAGE` | Mark wave picking complete        |

Service: `pick-lists.service.js`

## Simulation

`POST /api/warehouses/routing/simulate` accepts `{ items: [{ product_id, quantity }], restaurant_id?, postal_code? }`. Empty `items` returns the supplier default warehouse preview. Response: `{ preview: [...], warehouseName? }` with no database side effects.

## Schema notes

- Table name is `warehouse` (singular), not `warehouses`.
- Assignments: `order_warehouse_assignment` → `customer_order` / `order_item`.
- Per-warehouse stock: `warehouse_inventory`.
- **`delivery_zone`** is shared between supplier warehouse zones and restaurant B2C branch zones on one table:
  - Supplier: `supplier_id` + `warehouse_id` (+ optional geometry / postal codes)
  - B2C consumer: `branch_id` + `postcode_prefix`
- Migration `0161_consumer_ordering.sql` may create `delivery_zone` with branch columns only on fresh DBs; **`0165_supplier_delivery_zone_columns.sql`** adds missing supplier columns so warehouse zones and supplier delivery board joins work.
- Supplier delivery board / route planning use `getDeliveryZoneJoinSql()` (`apps/api/src/lib/delivery-zone-join.js`) to pick warehouse vs branch join mode at runtime.

Migrations: `0081_warehouse_fulfillment.sql`, `0161_consumer_ordering.sql`, `0165_supplier_delivery_zone_columns.sql`.

## Canonical non-split assignment (2026-09-14)

The historical per-line routing model remains readable for old orders. New orders use one order-level assignment and require one warehouse to fulfill the complete basket. The resolver is supplier-tenant scoped:

Supplier Organization → eligible supplier tenant → eligible warehouse

Eligibility checks service zones, existing tenant product/catalog capability, warehouse stock where tracked, operational and delivery rules, MOQ/business rules, contract compatibility, and configured routing priority. Distance is only a tie-breaker when existing reliable coordinates are available. If no single warehouse satisfies the basket, placement returns NO_SINGLE_FULFILLMENT_LOCATION; it does not create a partial split order.

A warehouse is not a replacement name for a supplier branch. The branch is the sellable supplier tenant; the warehouse is its fulfillment location. warehouse_inventory remains the stock source of truth when warehouse fulfillment is active. No duplicate warehouse-product availability table was added.

Fulfillment transfer is transactional and preserves financial snapshots. It is limited to compatible pending/picking assignments and authorized supplier scope, records a reason/source/version, and rejects incompatible tenant, zone, stock, status, or driver-state changes.

## Per-leg transfer and failed retry (2026-09-15)

A whole-order warehouse leg commits and releases only lines that do not have their own warehouse assignment, so those lines are not moved twice. Transfers are presented for each pending/picking warehouse assignment, including item-level legs. A transfer never moves unrelated supplier or warehouse lines. The transaction locks the order and assignment, and it allows the move while the order is placed, pending approval, acknowledged, or processing. Zone eligibility uses the same destination as routing: the order snapshot (including a postal code nested on the address), then the branch, then the restaurant. The transaction validates supplier organization, releases the old reservation, reserves the target stock, and records the transfer reason.

A failed delivery is history, not an active assignment. POST /api/orders/:id/delivery-retry requires a failed driver assignment, target driver, and reason. Pre-dispatch warehouse legs reserve stock again transactionally; dispatched legs do not restore consumed stock. New warehouse/driver attempts link to the superseded records, while active boards hide superseded attempts. A retry whose driver attempt was not tied to one warehouse leg replaces the failed legs only: already-delivered lines are not reserved again, and those failed legs are superseded so a later delivery can complete the order. A retry tied to a whole-order warehouse leg also leaves lines that still have their own live warehouse assignment out of the new reservation. Migration 0208_delivery_retry_provenance.sql adds provenance fields, status, and active-assignment uniqueness.

## Stock accounting rules (2026-11-10)

Warehouse rows keep the invariant `quantity_available = quantity_on_hand - quantity_reserved`: reserve moves qty available to reserved, dispatch commit removes it from reserved and on-hand, and returning dispatched goods raises on-hand **and** available (`restoreDispatchedWarehouseStock`). Raising on-hand alone left returned units counted but never sellable.

**Redelivery after a failed delivery.** A failed delivery marks every leg `failed` and releases or restores its stock, so the order goes back to `PROCESSING` with no open legs. When a driver assignment (untied, or tied to a failed leg) goes `out_for_delivery` again, `reopenFailedWarehouseLegs` creates a fresh `pending` leg for each failed leg (`retry_of_assignment_id` points at it, the failed leg becomes `superseded`) and reserves the stock again; the normal commit-on-dispatch then deducts it, so the stock leaves the warehouse exactly once. Insufficient stock surfaces as a 400 and rolls the dispatch back. An untied assignment with several failed legs still must name a warehouse leg.

**Legacy suppliers.** Placement reserves (`available_qty -= qty`, `reserved_qty += qty`) on every path (checkout, supplier manual create, DRAFT to PLACED, dispute replacement, scheduled quick lists, amendment re-reserve). The reservation is consumed once when the order first reaches `SHIPPED`/`DELIVERED`/`COMPLETED` (`commitLegacyReservedStockForOrder`, called from `syncWarehouseFulfillmentOnOrderStatus`): `reserved_qty -= qty`. `customer_order.legacy_stock_committed_at` (migration `0229`) makes the commit idempotent across failed-delivery re-ships. A later cancel/reject of a committed order restores `available_qty` only; before commit it restores `available_qty` and releases `reserved_qty` as before. Accepting an amendment clears the marker after releasing, because the re-reserve creates a fresh reservation. Orders that shipped before this change keep their leaked `reserved_qty` (no backfill). Cancel restore aggregates duplicate `product_id` lines.
