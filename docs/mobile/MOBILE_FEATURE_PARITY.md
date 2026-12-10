Mobile parity audit — source of truth for this repo. Native Expo apps live only in the standalone sibling repositories: `C:/myProjects/supplify-mobile` (Android) and `C:/myProjects/supplify-mobile-ios` (iOS).

## 2026-12-09 — Web glass redesign

**Mobile skipped for Android (`supplify-mobile`) and iOS (`supplify-mobile-ios`).** The redesign changes web presentation, interaction styling and the browser’s local appearance preference with no API, auth, RBAC or client type contract change. Both native apps receive the hosted Keycloak CSS when the theme is deployed. The asset version is `20261209`. The tokens in [DESIGN.md](../../DESIGN.md) can inform future native design-system work.

## 2026-12-08 — Keycloak theme cache busting

**Mobile skipped, no client contract change.** Keycloak caches theme files for 30 days under a resources path that survives deploys, so devices kept the old sign-in CSS after the redesign. `theme.properties` now versions every style and script URL with `?v=20261208`. The Android Custom Tab and the iOS auth session load the hosted page like any browser, so both apps pick up the fresh CSS without an app change.

## 2026-12-08 — Neutral background for the web entry page and Keycloak pages

The cream web paper (`#f7f4ed`) and the lavender Keycloak paper (`#f3f1f9`) are replaced by one neutral paper `#f5f5f7`, with white surfaces and neutral hairlines:

- Web `entry.css`: borders `#d9d9e0`, secondary button `#ffffff`, hover `#efeff3`.
- Keycloak theme `supplify-mobile.css`: `--s-line` `#d9d9e0`, `--s-line-soft` `#e5e5ea`.

**Android (`supplify-mobile`) and iOS (`supplify-mobile-ios`) updated, identical files:** in `src/features/auth/keycloakAuth.ts`, `HOSTED_BROWSER_OPTIONS.toolbarColor` / `secondaryToolbarColor` are now `#F5F5F7`, so the Custom Tab toolbar still matches the hosted page. The test is updated to match.

## 2026-12-08 — Web entry page footer on phones

**Mobile skipped, web-only CSS.** `apps/web/src/components/auth/entry.css`: at ≤860 px the `/login` footer is one column. "Explore the interactive demo" and "End an existing session" are stacked 44 px tap targets, under a hairline divider. The legal agreement line gets 13 px type at 1.6 line-height, overriding Tailwind `text-xs` with its 1rem leading, plus balanced wrapping. Before this, the two links sat side by side and wrapped into each other at 384 px CSS width (Galaxy S24 Ultra default), and the legal line was jammed. The native apps have their own entry screen (`SignInExperience.tsx`), so they are not affected.

## 2026-12-08 — Sign-in hand-off, entry screen redesign, Keycloak hosted pages, and web route preloading

**Android (`supplify-mobile`) and iOS (`supplify-mobile-ios`) updated, identical files:**

- `src/features/auth/AuthContext.tsx`: `login` and `register` set a new `signingIn: "login" | "register" | null` state instead of the global `isLoading`, so the navigator no longer swaps to the full-screen "Loading Supplify…" view while the hosted page opens. Closing the browser tab is a quiet cancel (no alert).
- `src/features/auth/keycloakAuth.ts`: cached Keycloak discovery (`getKeycloakDiscovery`), `prepareHostedSignIn()` prefetches discovery and warms the Android Custom Tab, the tab opens in the app task tinted with the app paper colour (`createTask: false`, `showInRecents: false`), `cancel`/`dismiss` throw `Login cancelled`. Create an organization now sends OIDC `prompt=create`; the old `kc_action=register` was ignored by Keycloak and opened the sign-in page.
- `src/screens/SignInExperience.tsx`: redesigned entry screen (brand mark, deep-violet supply-line panel sized to the screen height and text scale, serif headline, 56 pt Sign in, outlined Create an organization, Use an invitation link, legal links). Staggered ease-out entrance, opacity-only under Reduce Motion. The truncated "Secure sign-in" caption is removed. Verified on the Android emulator in English, Arabic (RTL) and at 1.3× font scale.
- Tests: new `keycloakAuth.test.ts` (prompt=create, dismiss is a cancel, tinted in-task tab, discovery cache) and `screens/__tests__/SignInExperience.test.tsx`; 82 suites, 331/331 and `tsc --noEmit` clean in both repos. iOS was not run on a simulator.

**Keycloak hosted pages (shared by web and both apps):** the `email-otp` theme CSS was rewritten to the app palette, with the Supplify mark instead of the realm name, no empty band above the form, a single-field password reveal, a footer for "New user? Register", and a styled register page. Keycloak is set not to sleep on Railway, which takes effect with each environment's next Keycloak deploy, and now runs with a local (non-clustered) cache so a redeploy cannot fail on split-brain; infrastructure only, no mobile change (see `docs/operations/keycloak-railway-memory-fix.md`).

**Web only (no mobile change):** `lazyPage` loads a page's i18n namespaces and its chunk in parallel instead of one after the other, and `src/lib/routePreload.ts` starts loading a route on link hover, focus or touch and preloads the sidebar's routes when the browser is idle. Mobile bundles its screens, so there is nothing to port.

## 2026-12-08 — Dependency upgrades, zod 4, API error contract, and Android client fixes (QA)

**API (no client contract change):** dependency upgrades (express, axios, compression, sharp, socket.io, nodemailer) and the zod 4 migration keep request and response shapes. Routes that used to answer 500 to malformed input now answer 400 `VALIDATION_ERROR` or 404 with the normal error envelope (`errorHandler.sendClientError`, PostgreSQL class 22 mapped to 400), and a rejected async handler now reaches the error handler instead of crashing the process. The upload endpoint refuses a non-binary body with 400 `UPLOAD_INVALID_FILE`. Both apps already treat 4xx as user-facing errors, so no mobile change is required for these. The supplier Viewer system role no longer includes restaurant-only `RESERVATIONS_VIEW` and `RECIPES_VIEW`; permission keys are unchanged, and mobile reads the effective permissions from the API.

**Android (`supplify-mobile`) updated:**

- `src/utils/podValidation.ts`: `preparePodImage` reads size and type with expo-file-system `File`. `fetch(file://)` answered 404 on Android, so every driver proof photo failed (QA-AND-BUG-001).
- `src/services/attachmentUpload.ts`: chat and assistant attachments upload with `File.upload` and the `Authorization`, `X-Active-Tenant-Token` and `X-Requested-With` headers; the API upload endpoint requires auth, so every attachment got 401 (QA-AND-BUG-002).
- `src/features/supplier/orderActions.ts` (new) and `SupplierOrderDetailScreen.tsx`: supplier SHIPPED to DELIVERED action, "Mark as delivered" or "Mark as picked up", matching web Mark Delivered (QA-AND-BUG-003). New English and Arabic strings.
- `src/components/maps/DeliveryTrackingMap.tsx`: placeholder heading only when a location exists (QA-AND-BUG-004).
- `package.json` `pnpm.overrides` for patched ws, cross-spawn, node-forge, terser, glob and minimatch.
- Tests: `podValidation.test.ts`, `attachmentUpload.test.ts`, `orderActions.test.ts`, `DeliveryTrackingMap.test.tsx`; 80 suites, 323/323; `tsc --noEmit` clean. Verified on the Android emulator (driver photo POD, chat PDF, supplier lifecycle to delivered).

**iOS (`supplify-mobile-ios`) updated (2026-12-08, after the user asked for the port).** The changed and new files were copied from `supplify-mobile` (`src/` was identical before and after): `podValidation.ts` and its test, `attachmentUpload.ts` and its new test, `DeliveryTrackingMap.tsx` and its new test, `SupplierOrderDetailScreen.tsx`, the new `orderActions.ts` and its test, `DeliveryProofFallback.test.tsx`, the two `i18n` keys in `en.json` and `ar.json`, and the `pnpm.overrides` block with its lockfile. iOS `tsc` is clean and Jest passes 80 suites, 323 tests. iOS was not run on a simulator or device; QA-AND-BUG-001 (Android `fetch(file://)`) was Android-specific, but the `expo-file-system` path is cross-platform.

## 2026-12-07 — Web request abort/timeout and plan-limit upgrade recommendations (QA)

**Mobile skipped (web-only client fix and a value-only API change):** `apps/web/src/services/api/base.ts` no longer uses RTK Query's `timeout` option, which in RTK 2.9.2 threw `Illegal invocation` and left the request running whenever a query was aborted (session or branch switch, `resetApiState`). The base query now composes its own bound abort listener and 120 s timer and still reports `TIMEOUT_ERROR`. Neither native app uses RTK Query, so neither is affected (QA-WEB-BUG-006). `LIMIT_EXCEEDED.details.recommendedPlans` now lists only plans other than the current one that raise the exhausted limit and can be empty; the field shape is unchanged and neither native app reads it (QA-API-BUG-011). `GET /api/receiving/pending-orders/supplier` is reachable again for supplier tenants: the restaurant `receiving_quality` plan feature no longer gates it, while restaurant receiving stays gated. No native client calls that endpoint (QA-API-BUG-012). See [real business retest](../qa/autonomous-2026-12-03/evidence/web/retest-2026-12-07-head/business-results.json) and [live limit payload](../qa/autonomous-2026-12-03/evidence/backend/recommended-plans-live-after.json).

## 2026-12-07 — Local Docker stack, nginx auth callback, and Maestro QA flows

**Mobile skipped (infrastructure only, no client contract change):** `.dockerignore` now excludes local scratch folders (`tmp`, `test-results`, `playwright-report`, `output`, `.worktrees`, `.release-checkouts`, and similar), which cuts the Docker build context from more than 13 GB to about 9 MB. The `migrate` service in `docker-compose.yml` now closes its database pool after the schema bootstrap, so `api`, `web`, and `nginx` start after it exits. `docker/nginx/nginx.conf` sets the proxy buffers and `X-Forwarded-Host` on `/api/` and `/auth/`, which fixes a `502` on the Keycloak `/auth/callback` when response headers are large. The Maestro purchase and receiving flows in `tests/qa/maestro/` now dismiss the Expo Go LogBox after the cart loads and accept the QA takeaway branch. None of these change an endpoint, payload, auth flow, or permission, so Android and iOS need no update.

## 2026-12-07 — Default warehouse inventory seeding, Arabic pluralization, forecast dirty-marker upsert, and mobile-auth integration harness

`createDefaultWarehouseForSupplier` now seeds legacy `inventory` into `warehouse_inventory` via `seedMissingWarehouseInventoryForSupplier`, and `seedMissingWarehouseInventoryForSupplier` explicitly casts `$3::numeric + $4::numeric` when inserting `quantity_on_hand` so PostgreSQL 16 does not raise SQLSTATE `42725`. Both changes preserve existing API response shapes and mobile client contracts (server-side exception). See [before/after PG evidence](../qa/autonomous-2026-12-03/evidence/backend/default-warehouse-stock-after.json).

`apps/web/src/i18n/locales/ar/products.json` now includes Arabic CLDR plural variants (`_zero`, `_two`, `_few`, `_many`) for `categories.productCount`, `categories.resultsSummary`, and `categories.needsReviewBanner`, and `scripts/run-local.ps1` replaces a raw em-dash so Windows PowerShell 5.1 parses it cleanly. These are web-only UI localization and local dev launcher fixes; mobile apps are unaffected.

`markReorderForecastDirty` now uses an atomic `INSERT ... ON CONFLICT` upsert on the `uq_reorder_forecast_dirty_scope` expression index instead of a split `DELETE` + `INSERT`, eliminating `23505` duplicate-key races under concurrent orders and receiving hooks. This is an internal database write-path change with no client API, auth, RBAC, or payload change and qualifies for the server-side exception. See [marketplace orders log](../qa/autonomous-2026-12-03/evidence/backend/marketplace-orders-2026-12-07.log) and [restaurant PostgreSQL evidence](../qa/autonomous-2026-12-03/evidence/backend/restaurant-pg-2026-12-07.json).

`apps/api/src/lib/mobile-auth.integration.test.js` was updated so its `db.query` mock returns representative tenant and subscription state for the post-auth billing lock guard moved into `requireAuth` (plus new bearer expired-trial, suspended, and pending-activation assertions). No production API or mobile code changed, so Android and iOS require no update (`api-2026-12-07`: 2,934/2,934 API tests passing).

## 2026-12-05 — Checkout retries

The ERP payment dialog retains the attempt key when retrying after a connection failure. The server replays committed paid and Free Trial requests and preserves settled billing state. Web is the only client that calls `/api/billing/checkout`. Android and iOS continue to consume the existing subscription and entitlement contracts, so these changes qualify for the web-only and server-side exceptions. See the [billing regression evidence](../qa/autonomous-2026-12-03/evidence/billing-assistant/live-after.json).

Plan changes now also clear per-feature server cache entries, including the existing `ai_assistant` gate. Both native clients already use the same resolved feature key and permissions. This cache fix qualifies for the server-side exception. See the [signed entitlement retest](../qa/autonomous-2026-12-03/evidence/billing-assistant/live-assistant-no-provider.json).

The API now checks the existing billing lock after authenticating the user. Both native API clients already map HTTP `402 ACCOUNT_LOCKED`, so moving the server guard requires no client contract changes and qualifies for the server-side exception. The signed retest covers ordinary reads, denied writes and reports, and account and billing recovery. [Trial expiry verification](../qa/autonomous-2026-12-03/evidence/billing-assistant/live-trial-expiry.json)

## 2026-12-03 — Autonomous QA and cross-platform regressions

iOS received Android's existing auth recovery, bounded token refresh, driver GPS upload/reconnect and chat reconnect behavior, with the same focused regression tests. Both native checkouts record their QA results. The parity checker now compares the remaining Expo configuration independently of each platform's EAS slug and project ID. See [native evidence](../qa/autonomous-2026-12-03/NATIVE_EXECUTION.md).

The malformed navigation fragment, English/Arabic catalog label, and staff portal magic-link state fixes are web-only. Server changes cover supplier growth audit persistence, asynchronous driver tenant resolution, recipe cost cache writes and invoice currency, and category count query performance. These changes preserve the mobile request, response, permission and entitlement contracts and qualify for the server-side exception. See the [QA fix log](../qa/autonomous-2026-12-03/FIX_CHANGELOG.md).

## 2026-12-03 — Pay now works after a failed renewal

**Mobile skipped (no client change):** a failed auto-renewal marked the subscription overdue but created no invoice, so "Pay now" answered "No open invoices" and the payment window showed $0. Now `POST /api/billing/pay-now` creates the renewal invoice on demand, `GET /api/billing/status` reports the renewal total as `amountDue`, and a later successful auto-renewal voids that invoice so nobody pays twice. Same endpoints and response shapes, so no mobile change is needed.

## 2026-12-02 — Production audit fixes

**Implemented in both mobile repos** (branch `fix/prod-audit-2026-12-02`):

- Opening the app offline, or losing the network during a token refresh, no longer signs the user out. Tokens are cleared only when the server rejects the session. A launch that cannot reach the server shows a retry screen and recovers when the connection returns.
- Driver location pings fail fast offline instead of replaying later as a burst of old positions. Uploads no longer overlap, and tracking restarts on reconnect.
- Chat reconnects with new tokens when the server refuses an expired one.

**Server or web only, no client contract change:** stored image URLs are renewed in API responses, staff reservation writes take the booking lock, supplier stock edits keep existing reservations, rollover routes and wave numbers are serialized, restaurant stock counts write a movement row, chat sends are limited per socket (`RATE_LIMITED` on the existing `chat_error` event), staff portal tokens are stored hashed, consumer sign-in is rate limited and consumer passwords need 8 characters, consumer reviews accept a session for the member's own orders.

Not done: the mobile restaurant cart and its checkout key are still lost if the app is killed.

**Second batch (2026-12-03), server only, no client contract change:**

- Accepting an invitation never resets the password of an existing account. That account must sign in first; mobile already requires this, and web shows "account exists".
- The billing lock now runs after login, so locked tenants get the existing `402 ACCOUNT_LOCKED`, which both apps already handle.
- Inviting needs a role no stronger than the inviter's own. Only an Owner can change an Owner's role. Supplier branch invitations need invite rights in the target branch. Org role and branch grants only apply to organization members.
- Change requests must be answered by the other party.
- Order quantities must fit the product unit (whole pieces, 0.1 kg).
- A supplier cannot cancel an order once any part is delivered (`409 ORDER_PARTLY_DELIVERED`).
- Branch deactivation and organization close check open work and unpaid trade invoices (`409 ORGANIZATION_HAS_OPEN_WORK`). Failed scheduled orders notify the restaurant.
- Restaurants can no longer read supplier stock-adjustment history.

## 2026-12-02 — Smaller Docker build cache

`.dockerignore` excludes `output/` and `.agents/`. The web and API Dockerfiles copy `node_modules` once, which reduces the cache Railway uploads after each build. The image contents and runtime are unchanged. Android and iOS do not need changes because this is a build infrastructure change with no client contract change.

## 2026-12-02 — Organization setup layout

The web `/register/complete` page is now a three-step form with radio account types, a flat agreements checklist and inline submit errors. The registration request, the required documents, the checkbox count and the electronic signature are unchanged, as are the endpoints. The internal identity-provider name is removed from the intro copy. This is a web presentation change, so Android and iOS qualify for the web-only exception.

## 2026-12-02 — ERP dashboard home and workspace guide redesign

The web restaurant and supplier dashboard home has a new header: a greeting, a live status line built from the pending-order count, and a primary action. It also gets a single KPI strip, recent-order rows with counterparty initials, the spend total above the chart, and a full checklist layout for the workspace guide. The guide's step ids, storage keys and endpoint use are unchanged, as are the dashboard summary and entitlement contracts. This is a web presentation change, so Android and iOS qualify for the web-only exception.

## 2026-12-02 — Consumer ordering web routes

The web consumer shell, storefront, menu, checkout, track order and receipt pages received layout, navigation and Arabic/English translation updates. Order amounts now render in the order's currency on the client. The existing public storefront, ordering and tracking contracts are unchanged, so Android and iOS qualify for the web-only exception.

## 2026-12-02 — Account, legal and staff portal web routes

The web Legal Center, policy reader, agreement review, account deletion, error page and staff dashboard received layout and keyboard updates. The web server now serves the Legal Center at its direct URL. The existing agreement payload, document pack, account deletion confirmation, and staff requests are used throughout. Android and iOS qualify for the web-only exception. [Web verification](../features/ERP_WEB_V5_QA_2026-12-01.md#account-legal-and-staff-portal)

## 2026-12-02 — Recipes, costing and price intelligence

Web recipe search, creation, editing, detail and costing now use updated layouts, labelled controls and keyboard navigation. Price intelligence received a responsive summary and window controls. The existing recipe, prices and permission contracts continue to serve both native apps. This batch qualifies for the web-only exception. [Web verification](../features/ERP_WEB_V5_QA_2026-12-01.md#recipes-and-price-intelligence)

## 2026-12-02 — Supplify Shop web routes

The Shop shell and discovery, orders, order detail, notifications and account pages received web layout, keyboard and Arabic updates. The profile and address forms use the existing requests, with feedback tied to their results. The Android and iOS clients qualify for the web-only exception. [Shop web verification](../features/ERP_WEB_V5_QA_2026-12-01.md#supplify-shop)

## 2026-12-02 — Welcome and public reservations

The web welcome adapts to short and narrow viewports. The guest reservation pages use localized time slots, updated confirmation states and a keyboard-accessible cancellation dialog. These are web presentation changes covered by the exception for Android and iOS. Both clients continue using the existing sign-in and reservation contracts. [Web verification](../features/ERP_WEB_V5_QA_2026-12-01.md#welcome-and-guest-reservations)

## 2026-12-02 — ERP Web V5 workflow screens

Order details, quote requests, reservations, staff tabs, supplier settings, customer lists, disputes, the run sheet and driver controls received web layout and keyboard updates. The web quote picker submits the existing supplier tenant ID required by the API. The driver location permission, payloads and actions use the existing workflow. The affected screens qualify for the web-only exception for both Android and iOS. See the [web QA report](../features/ERP_WEB_V5_QA_2026-12-01.md#december-2-screen-pass).

## 2026-12-01 — ERP Web V5 interactions

Android and iOS serve as visual references for the desktop navigation, dashboard, purchasing and table work. This is a web presentation change. It uses the existing API, session, permissions, entitlements and notification payloads, so both native clients are covered by the web-only exception. See the [ERP Web V5 route and workflow tracker](../features/ERP_WEB_V5_COVERAGE_2026-12-01.md).

## 2026-12-01 — V5 authentication and onboarding

Android and iOS both use the V5 welcome, role setup, and Restaurant, Supplier and Driver guides. Both clients defer new Driver location and notification prompts until the user asks to enable them. The shared Keycloak theme retains existing client IDs, PKCE, callback URIs and form actions. The guides link to existing API-backed screens and store tutorial progress locally per workspace. See the [implementation and verification matrix](../features/AUTH_ONBOARDING_V5.md).

## 2026-12-01 — Hosted ClamAV upgrade

Preprod and production now use ClamAV `1.4.7_base`. The upgrade changes the private scanner image while preserving the existing upload contract, so Android and iOS require no source updates. See the [rollout evidence](../audits/PLATFORM_SECURITY_PERFORMANCE_2026-12-01.md#clamav-rollout-on-2026-12-01).

## 2026-12-01 — Security and reliability remediation

Redis outage handling, rate-limit accounting, startup readiness, and the delivery schema change are server implementation changes. Valid API requests use the existing response shapes. The chat event, payload, channel preferences, and tenant checks are preserved. Catalog import accepts the same supported file and form fields. Keycloak retains the mobile client ID, S256 PKCE and callback URIs. The Android and iOS client contracts require no source changes. Hosted browser and signed-device authentication still require preprod approval and verification.

## 2026-12-01 — Security and performance audit

Reviewed Android `8c7d719` and iOS `ea57262`. The tracked `src` trees and `pnpm` lockfiles matched. Each platform passed TypeScript and all 76 Jest suites covering 304 tests, and both platform-specific Expo exports succeeded. Reviewed PKCE, secure token storage, session scope, and driver GPS. Signed-device workflow and performance verification remain open. See the [platform audit](../audits/PLATFORM_SECURITY_PERFORMANCE_2026-12-01.md).

The audit follow-up refreshed two ERP PostgreSQL test suites against the existing marketplace visibility and manual-order denial contracts. Those changes are test-only and require no mobile client update. The installed emulator APK passed signature verification with the Android debug signing identity, and its packaged backup rules exclude SecureStore. Expo confirmed the build for iOS `ea57262` used the simulator profile. The latest finished Android production-profile build uses older source, and the linked iOS project returned zero finished `production` profile builds. Both store-signed artifact checks remain open.

Offline matching found the same `zod` and `minimatch` advisory candidates in both native Development lockfiles. Both release-mode Development exports produced Hermes source maps, and neither package appeared in either emitted JavaScript module list. The local Git-history scanner reported zero matches in both native repositories.

The local runtime audit exercised the existing mobile bearer and verified-email contracts through the ERP API using isolated PostgreSQL, Redis, and a fixture OIDC issuer. It also measured the shared session, catalog, search, orders, invoices, and delivery endpoints. This pass adds audit evidence only. Signed-device and hosted authentication checks remain open.

Five cold emulator launches of Android build `31` to sign-in recorded median initial display of 433 ms and median process PSS of 126.1 MiB. This sample covers the unauthenticated activity on an API 35 emulator. Physical Android and iOS workflow traces remain open.

The downloaded Expo production Android AAB for build `29` passed offline upload-signature verification. It uses older source than the audited Android revision. The Play-delivered signing identity and an iOS signed-device build still need evidence.

PostgreSQL 18.7 passed the standalone integrity suite after the warehouse test accepted PostgreSQL 16 and later. This test-only adjustment preserves existing API and mobile behavior.

## 2026-11-30 — Supplier V4 parity (round 11)

Presentation-only pass in both `supplify-mobile` and `supplify-mobile-ios` (worktrees `.worktrees/supplier-v4-android` / `-ios`, branch `feat/supplier-mobile-v4`, `src/` identical, committed and pushed on that branch). Round notes, tracker and screenshots: [round-11 README](../../design-audit/mobile/round-11-supplier-v4-parity/README.md).

- **Reuse, not a second system.** The Restaurant V4 tab bar, drawer (`MenuDrawer`, extracted from `RestaurantDrawer`), Home sections, workspace band, order card, timeline, inbox (`ChatInbox`, extracted from `RestaurantInbox`), thread and notifications screen now serve both roles. Restaurant wrappers pass the old values, so Restaurant output is unchanged (re-checked on Android).
- **Supplier screens.** Tab bar (Home, Orders, Dispatch, Chat, Menu) and drawer driven by `useSupplierMenu()` (every old More destination, same permission and plan-feature gates; `SupplierMenu.test.tsx`). Home, Orders, Order detail, Dispatch root, Chat list/thread and Notifications are on the V4 components; the other supplier list screens use the V4 search and filter controls through `supplier/ui/v4Controls.tsx`.
- **No V3 left in either role (phase 2).** The remaining V3 came from shared primitives, so they moved to V4 in place and every Supplier and Restaurant screen that uses them changed together: the stack header and `Screen` header (round back chip, 25pt heavy title), `ListRow` / `Group` / `Card` / skeletons (card rows with lilac icon tiles), `WorkspaceListRow`, `TeamListRow`, the V2 product / supplier / order rows, `Metric` tiles, `FilterBar` (V4 chips on a lilac tray), `SearchField`, `DesignIcon` (Phosphor set), and the theme (Inter instead of Manrope, no monospace eyebrows, cool lilac neutrals, deep violet instead of teal). Screen fixes on top: Restaurant Invoices, Receiving and My prices; Supplier Customers, Customer detail, Invoice detail, Dispute detail, Pick wave, Warehouse stock, Shelves, Dispatch headings; the Supplier Assistant now uses the shared V4 assistant workspace.
- **Chat.** Supplier threads use the shared thread with order chips by id and the relationship access banner; sending is still gated by `composerOpen`.
- **No contract change.** No API, auth, RBAC, entitlement, order-state, stock, dispatch or notification payload change; no new env var, feature key or permission key.
- **Strings.** About 60 `ar.json` / `en.json` entries (dual and few plural forms for the new counts), plus Assistant topics `fulfillment` and `warehouse`.
- **Verification:** `tsc` clean and jest 76/76 suites, 304/304 tests in each worktree. Android release build captured on emulator-5556 (every supplier drawer screen plus detail screens, English, Arabic RTL, 360dp at 1.3x font, Restaurant regression). EAS builds finished: Android `demo` (1.1.0, code 29), iOS `demo-simulator` (1.1.0, build 11; profile added to the iOS `eas.json`). Merged to `dev` in both mobile repos with the 2026-11-28 Driver V4 commits; `tsc` and jest re-run on `dev` (76 suites, 304 tests). iOS not visually verified.

## 2026-11-28 — Native Driver dispatch and handoff

Android and iOS share the updated Driver delivery board, run sheet, stop
detail, proof of delivery, and problem report. The delivery board separates
current work, upcoming stops, and delivery history. It prioritizes the
dispatcher’s next eligible stop, preserves the route sequence, and keeps
multiple assignments for the same order individually selectable. The run
sheet opens the same assignment-aware detail from Deliveries and More.

Directions use the saved destination pin or street address. The stop detail
also shows the delivery window, handoff instructions, and any recorded
failure reason. The location banner exposes device settings or a retry when
foreground tracking needs attention. Only one location watcher runs per
Driver session, with one ping per order in each update.

Proof screens retain an uploaded photo for confirmation retries and offer
recipient-only confirmation when the upload endpoint reports that photo
uploads are disabled. Problem reports require a selected reason and a
confirmation before sending the existing failed status. The API contracts,
permission keys, feature flags, and location privacy rules are unchanged.
Both apps include the same English and Arabic strings.

## 2026-11-27 — Platform categories and shelves (release 1)

Plan [platform categories and shelves](../superpowers/plans/2026-11-25-platform-categories-and-shelves.md), branch `feat/platform-categories` in all three repos. Model and API: [platform-categories-and-shelves.md](../features/platform-categories-and-shelves.md).

- **Final-review fixes (2026-11-28)**: a repeated category request now joins the pending one (API `200 alreadyRequested`; both apps drop the 409 special case, `src/` identical). Shelf membership gains `PATCH /api/products/shelves/:id/products` (`add` / `remove`) for the web picker; mobile edits membership per product (`shelfIds`), so it is not affected. The backfill repair pass and the broad-leaf cadence matching are server-only.
- **Plan B Task 8 (mobile)**: implemented in both `supplify-mobile` and `supplify-mobile-ios` (`src/` identical).
  - **Types.** `CategoryNode`, `CategoryDepartment`, `CategoryFacet`, `CategorySuggestion`, `SupplierShelf`, `CategoryRequestBody`; products add `category_name_ar`, `category_slug`, `department_id`, `category_needs_review`, `shelf_ids`; suppliers add `shelves` / `categories`; deal bodies accept `specific_shelves` / `shelfIds` (mobile still creates "all" / one-product deals only).
  - **Restaurant Home.** "Shop by category" shows departments from `GET /api/products/categories` with `icon_key` glyphs. A department opens a sheet ("All in …" plus its categories with counts); a pick opens search results by `categoryId`.
  - **Search.** A Categories group (from `/api/search` `categories`) leads the results; a category row opens its products. The free-text `?category=` filter is gone.
  - **Supplier page.** Shelves from `GET /api/suppliers/:id` are the rail ("All products" first, empty shelves hidden) and filter by `shelfId`; categories move to the filter sheet, or to the rail when the supplier has no shelves. The public storefront browse does the same.
  - **Supplier catalog.** The product editor needs a category: searchable picker (English / Arabic, leaf names before department names), name suggestions with a confident one pre-selected, and "Request a category" (a pending request with the same name takes the product: `alreadyRequested: true`). Shelf toggles save `shelfIds`. A new Shelves screen adds, renames, reorders and archives shelves; an archive blocked by `409 SHELF_IN_USE` lists the deals and routing rules. The products list shows a "needs a category" banner, filter and badge.
  - **Notifications.** `CATEGORY_REQUEST_RESOLVED` (reference `CATEGORY_REQUEST`, `ctaUrl /app/products?needsReview=1`) opens the supplier's products filtered to those that need a category.
  - **Inventory and reports.** Inventory filters by platform category id; spend-by-category labels use `category_name_ar` in Arabic.
  - **Client.** Requests send `Accept-Language` (the app locale), and `ApiError.reason` keeps `error.code`. Supplier category CRUD hooks are removed (the endpoints are gone).
  - **Strings.** 52 new strings in `en.json` / `ar.json` (plural forms for the needs-a-category count).
  - **Verification:** supplify-mobile 05b7fd7 and supplify-mobile-ios c1c8b09 (base 2aa711d / 9700e1c): `tsc` clean; jest 73/73 suites, 290/290 tests in each; `src/` identical. The restaurant tests fail on the base screens (4 failures). Android and iOS JS bundles export cleanly. Android emulator captures PENDING (see the checklist); iOS not visually verified.
- **Plan B Task 7 (web)**: web only; mobile ported in Task 8.
- **Plan B Tasks 1–6 (API)**: the API contract changes (category tree response, `categoryId` / `shelfId` / `needsReview` filters, required leaf `category_id`, shelves and category-request endpoints, `CATEGORY_REQUEST_RESOLVED`, spend-by-category fields) are ported in Task 8. Migrations `0240` / `0241` and the startup backfill are server-only.

## 2026-11-26 — Marketplace visibility and categories (release 1)

- **Plan A Task 14 (docs)**: new [marketplace-visibility.md](../features/marketplace-visibility.md) (rule table, unfollow, block, chat, quotes, error codes, realtime revocation). Search, deals, supplier ops, RBAC and onboarding counts updated. Docs only; no mobile code change.

- **Plan A Task 13 (mobile)**: implemented in both `supplify-mobile` and `supplify-mobile-ios` (branch `feat/marketplace-visibility`; `src/` identical). This closes the mobile items deferred from Tasks 2, 4–10 and 12.
  - **Follow & add.** `FollowAndAddButton` on catalog cards, reorder guidance, quote detail and Quick Lists. `useFollowSupplierAction` follows first. At the follow cap an alert offers "Manage plan", which opens the web subscription settings (mobile has no billing surface). For a blocked supplier (409 `SUPPLIER_BLOCKED`) it offers "Unblock", then follows.
  - **Cart.** The cart store refuses to add, or raise, a line of a supplier the restaurant does not follow. A checkout `403 FOLLOW_REQUIRED` shows a "Follow & keep in cart" row per supplier.
  - **Catalog.** A private catalog of an unfollowed supplier shows "Follow to see the catalog". Usuals show "Follow to order" when `can_order` is false.
  - **Chat.** `chatAccess()` and `ChatAccessBanner` add a closed banner and a read-only banner with "Message about order" chips. `conversation_access_changed` and a `CHAT_READ_ONLY` send error refetch the conversations.
  - **Supplier screens.** Customers, contract pricing and new-conversation pickers search followers on the server (`q`). Customer detail shows "Restaurant not available" on 404 `RESTAURANT_NOT_AVAILABLE`. Customer growth shows a single status (Imported, Invited, Follows you) and no match. The top-restaurants report shows "Other customers" for a null `restaurant_id`, not tappable.
  - **Notifications.** `SUPPLIER_FOLLOW_INVITE` and `SCHEDULED_ORDER_SKIPPED_UNFOLLOWED` open the supplier's catalog.
  - **Not applicable on mobile:** sponsorship offers and reviews (no mobile surface), deal `restaurantIds` (never sent).
  - **Verification:** supplify-mobile c48707f and supplify-mobile-ios 4bf2090 (base bf24cb0 / a2262fb): tsc clean; jest 70/70 suites, 275/275 tests in each; src/ identical. Brief tests confirmed RED on base code. Android emulator screenshots PENDING: the debug build was stopped by the host for low memory and was not restarted (3.4 GB free of 32 GB); iOS not visually verified.

- **Plan A Task 12 (web)**: web implemented. The mobile change is deferred to Plan A Task 13, which must port the same behaviour:
  - **Follow & add.** Products carry `is_followed` / `can_order`. One tap follows the supplier, then adds the item. At the follow cap, open the upgrade prompt. For a blocked supplier, offer "Unblock".
  - **Cart.** A checkout `403 FOLLOW_REQUIRED` lists suppliers. Show a "Follow & keep in cart" row per supplier, and refuse to raise the quantity of a line from a supplier the restaurant does not follow.
  - **Chat.** Conversations carry `can_send_general`, `is_closed_by_block` and `open_order_ids`.
    - Read-only threads show a banner plus "Message about order #…" chips. Threads closed by a block show a closed banner.
    - The socket sends `conversation_access_changed`, and sends `chat_error` with code `CHAT_READ_ONLY`. Both refetch the conversations.
  - **New API fields.**
    - `GET /api/suppliers?sort=followed` puts the signed-in restaurant's followed suppliers first. It is used by the quote pickers and the new-conversation dialog.
    - Quote cart payloads add `isFollowed`. The quote detail page follows the supplier before it adds to the cart.
  - **Supplier pickers.** Restaurant pickers search followers on the server with `q`, `limit=20` and `offset`. There is no client-side 200-row list.
  - **Strings.** "Other customers" (top-restaurants report rows with a null `restaurant_id`) and "Verified restaurant" (`reviewer_label`) are localised on the client.
- **Plan A Task 11 (performance and indexes)**: mobile skipped, not applicable. Server-only change: migration `0239_marketplace_indexes.sql` (product sort index) and a batched warehouse-stock overlay. Response shapes and endpoints are unchanged, so neither mobile repo needs an update.
- **Plan A Task 10 (reviews, customer import, quotes)**: the API change is complete. The mobile change is deferred to Plan A Task 13, and the web change to Task 12.
  - **Customer growth.** `CustomerGrowthScreen.tsx` and `src/types/growth.ts` still read `match_status`, `matched_restaurant_name`, `lifecycle_status` and `existingSupplifyCustomers`.
    - The API now returns `{ id, name, email, phone, contact_person, area_region, status, invited_at }` and `followingCustomers`.
    - `/connect` and `/rematch` are gone. Invite is the single action.
  - **Reviews.** Reviews carry `reviewer_label` and `is_own`, and no restaurant name.
  - **Quotes.** Supplier quote detail has no `restaurantId`. A quote from a restaurant that blocked the supplier returns 404.
  - **Notifications.** The new in-app notification type `SUPPLIER_FOLLOW_INVITE` (category `supplier_connection_request`) is sent to restaurants. Its metadata is `{ connectionRequestId, supplierId, ctaUrl }`, with Follow / Dismiss through the existing connection-request accept and decline endpoints.

- **Plan A Task 9 (sponsorships and deals)**: the API change is complete. Mobile follow-up is deferred to Plan A Task 13.
  - Deal create and update reject `restaurantIds` with 400, and deal payloads no longer carry `restaurant_ids`. Neither mobile repo sends or reads them (checked with grep), so nothing changes there.
  - The sponsorship offer endpoint returns 404 `RESTAURANT_NOT_AVAILABLE`. Task 13 adds the copy, if the mobile supplier growth surface exposes sponsorship.
  - Deal-approved push notifications now go to followers of the whole supplier organisation, except restaurants that blocked it. The payload is unchanged.

- **Plan A Task 8 (supplier intelligence)** — mobile change deferred to Plan A Task 13.
  - Restaurant reorder suggestions (`GET /api/reorder-assistance` and the Assistant) add `isFollowed`, `canOrder` and `orderBlockedReason: 'FOLLOW_REQUIRED'`, and drop blocked suppliers. Task 13 shows "Follow to order" when `canOrder` is false.
  - Supplier "top restaurants" can contain an `Other customers` row with `restaurant_id: null`, which must not be tappable.
  - Supplier reminder-draft creation returns 404 for non-followers. The loyalty ledger returns 404 `RESTAURANT_NOT_AVAILABLE`.
  - Packing slips show the order-time address.

- **Plan A Task 7 (supplier lookups)** — mobile change deferred to Plan A Task 13. Supplier role only:
  - `GET /api/restaurants` lists followers only.
  - `GET /api/restaurants/:id` returns 404 `RESTAURANT_NOT_AVAILABLE` for non-followers and blockers (was 403).
  - `POST /api/orders/manual` returns 404 `RESTAURANT_NOT_AVAILABLE` instead of the 400 "cannot receive manual orders" error.
  - Contract pricing create, bulk and PATCH return 404 `RESTAURANT_NOT_AVAILABLE` (was 400 / 404 `NOT_FOUND`).
  - Payload shapes are unchanged. Task 13 maps the new error code to copy.

- **Plan A Task 6 (relationship-aware chat)** — mobile change deferred to Plan A Task 13. A general message needs a follow; without one `POST /api/chat/conversations/:id/messages` and socket `send_message` return 403 / `chat_error` `CHAT_READ_ONLY` with `openOrderIds`. A message tagged with `orderId` is allowed while that order is open, and a block closes everything. Conversation list rows add `can_send_general`, `open_order_ids` and `is_closed_by_block`. Suppliers no longer see conversations with restaurants that blocked them (404). New socket event `conversation_access_changed { conversationId }` means the client should refetch and re-join. Attachment `fileUrl` is now `/api/chat/attachments/<id>`, which 302-redirects to a 5-minute signed URL. Starting a chat (including from a deal) needs a follow: 403 `FOLLOW_REQUIRED`. A supplier starting a chat with a non-follower gets 404 `RESTAURANT_NOT_AVAILABLE`. Task 13 adds the read-only composer, the order picker, the event handler and authenticated attachment opening.

- **Plan A Task 5 (catalog visibility)** — mobile change deferred to Plan A Task 13. Restaurants can now open any product of a visible catalog (not blocked AND (follows OR `public_catalog_enabled`)); `/api/products`, `/api/products/:id`, `/api/search` product rows and deal rows carry `is_followed` and `in_stock`; `available_qty` is omitted for non-followers; `/api/inventory/product/:id` is 404 for non-followers; `/api/products/favorites` rows add `can_order` (false → "Follow to order"). Deals of public suppliers reach non-followers. Task 13 adds "Follow to order" / "Follow & add" and the in-stock badge.

- **Plan A Task 4 (follow required for every new order)** — mobile change deferred to Plan A Task 13: `POST /api/orders` and `PATCH /api/orders/:id` (draft → placed) now return 403 `FOLLOW_REQUIRED` with `details.suppliers[{id,name}]` instead of the old 400 "Follow the supplier before ordering"; a past order no longer grants ordering. New notification type `SCHEDULED_ORDER_SKIPPED_UNFOLLOWED` (metadata `{ quickListId, supplierId, supplierName }`, reference `QUICK_LIST`). Task 13 adds the cart follow prompt and the notification deep link.

- **Plan A Task 3 (relationship caches)** — skipped for mobile: server-side cache keys and invalidation only. `/api/products/categories` and `/tags` keep their response shape; restaurants now see counts only for catalogs visible to them.

- **Plan A Task 2 (relationship writes)** — mobile change deferred to Plan A Task 13: follow is now idempotent (200 `alreadyFollowing`), following a blocked supplier returns 409 `SUPPLIER_BLOCKED`, responses add `supplierOrganizationId`. Existing mobile calls keep working; Task 13 adds the 409 handling and copy.

Running log for branch `feat/marketplace-visibility` (plans `docs/superpowers/plans/2026-11-25-*`).

- Plan A Task 1 (organisation-level relationships): mobile skipped — server-only. Follow and
  block rows are now stored per supplier organisation; no endpoint, payload or error code changed.

## 2026-11-26 — Restaurant V4 workflow pass

The paired `design/round-01-home` worktrees implement the Restaurant cart
review and receipt, receiving queue and discrepancy review, invoice details
and supplier statements, reservation day controls and form feedback, staff
roster details, contract prices, delivery-pin selection, recipe ingredients
and costing, quotes, disputes, guest management, and Restaurant account
screens. Shared account and dispute presentation changes are selected by
Restaurant role. Checkout idempotency, receiving audit writes, permission
checks, and workspace switching continue through the existing APIs.

Restaurant dispute creation now sends the existing API's camel-case
contract and supports selecting actual order lines. Branch delivery-pin
editing uses the existing scoped branch endpoint. Native invoice and recipe
details read the existing tenant-scoped endpoints. Statement balances use the
currency groups returned by the server. See the
[workflow tracker](RESTAURANT_V4_WORKFLOW_TRACKER_2026-11-26.md) for
device evidence, browser handoffs, and outstanding checks.

## 2026-11-26 — Restaurant V4

The paired Android and iOS clients use the Restaurant
notification center with date grouping, All, Unread, and Read filters, and
individual and bulk mark-as-read actions. Navigation is offered when the
notification resolves to a route registered for the current session. Cached
notifications remain browsable offline. The app uses the existing notification
payload, tenant scope, refresh cadence, read endpoints, and channel preferences.

The Restaurant Assistant has a dedicated workspace with capability-gated prompts,
conversation history, a keyboard-aware composer, and source cards for the
existing evidence payload. The assistant remains read-only against operational
records. Both native clients preserve the prompt and attachments after a failed
request. The Development model provider returned a credential error during QA.

Restaurant Inventory displays server-paginated stock, stock-status totals,
expiry metrics, search, and category filtering. Its count comparison stays
local. Add, Remove, and Waste submit explicit deltas through existing audited
endpoints. The redesign does not use the absolute-quantity PATCH for counts.

Restaurant Reports uses the existing order volume, supplier and category spend,
top products, receiving quality, waste, and invoice aging APIs with their domain
access checks. Its trends and totals keep currencies separate. Date ranges,
chart selection and grouped details are available in both native clients.

Restaurant Quick Lists has saved-product previews, a dedicated detail view,
and create, rename, item management, and delete actions through the existing
order permission and list APIs. The cart handoff checks served product data
and requires confirmation before replacing a populated cart.

Restaurant Settings is a dedicated destination in the existing left drawer.
It displays the current account and workspace, uses the existing locale
preference and workspace switcher, and opens the established notification,
staff, organization, delivery, subscription, and account flows.
Android verification used the Pixel 7 emulator against Development. Local
captures are in `design-audit/mobile/round-07-restaurant-v4/`.

The Android EAS `demo` profile packages these changes as an internal APK using
the Development API and Keycloak realm. It uses the existing application ID and
EAS project. The iOS client receives the same Restaurant workflows and uses its
own distribution profiles. There are no new server contracts or environment
variables for the Android demo build.

## 2026-11-25 — Restaurant Chat and Orders

The paired Android and iOS clients carry the Restaurant inbox, new
conversation flow, thread, order list, and order detail redesigns. Restaurant Chat
uses the existing conversation participant and read fields, and resolves the
supplier catalog through the directory. Conversations retain the socket and
polling paths, read counts, permission checks, drafts, attachments, and order
references. Failed sends keep the draft and attachment choices available for retry.

Orders retains All, Open, Delivered, and Cancelled and puts open orders first in
All. Details uses the existing lifecycle, recorded placement and delivery proof
timestamps, historical item prices, delivery information, and action permissions.
Catalog metadata supplies product imagery and units when available. Receiving,
disputes, and tracking continue through the existing flows. The work uses existing
API endpoints and adds no new persistence or API requirements.

The Android Pixel 7 emulator exercised the seeded Development workspace. Evidence
includes a persisted send, inbox search and unread filtering, supplier selection,
catalog navigation, order reference selection, and the composer retaining a draft
while offline and re-enabling send on reconnect. A fresh conversation with a
Development test supplier opened and appeared in the inbox. A message from a signed-in
Development supplier appeared in the inbox, was visible under Unread, and cleared
from that filter after opening the thread. Order checks covered order-number
search, one-item and multi-item orders, Delivered and Cancelled, and sticky actions
that open receiving and disputes. A dispatched order showed the existing live
tracking section. A previously unopened order displayed a recoverable connection
error and loaded after reconnection. English, Arabic, and narrow layouts at 135%
text size are recorded locally in `design-audit/mobile/round-06-chat-and-orders/`.

## 2026-11-25 — Restaurant marketplace craftsmanship

Both native clients reserve a safe-area-aware footer outside the
Catalog list for the live cart count and subtotal. The dock uses a brief,
reduced-motion-aware transition and fits above the on-screen keyboard. Product
cards keep names, pack sizes, prices, stock, and editable quantity controls
readable as the grid reflows for text size and screen width.

The Catalog uses the original image attached to the SKU. Known stock and demo
image sources, missing images, and load failures use category artwork. Supplier
cards place the directory logo on a consistent branded cover with a monogram
fallback. The directory viewport ends above the floating navigation, keeping
the Browse and Message controls reachable at enlarged text sizes.
Both screens continue to use the existing API, permissions, cart calculations,
stock validation and routes.

Android Pixel 7 verification covered default text, a two-column grid at 135%,
and a narrow single-column layout at 200%. The catalog test edited bulk
quantities, checked the dock above the keyboard and at its resting inset after
dismissal, and reached the last product with the subtotal still visible.
Captures are in design-audit/mobile/round-05-marketplace-craft/.

## 2026-11-25 — Restaurant marketplace polish

Both `design/round-01-home` native worktrees carry the polished Restaurant Suppliers
and Supplier Catalog screens. Supplier cover and fallback treatments use the existing
media, with order minimums grouped alongside city and product count. The catalog
has a compact supplier header, category rail and one-tap in-stock filter. Product
cards use consistent image, pricing and order-control areas. Contract and quote
badges identify the pricing source.

The floating cart keeps the ordered quantity and subtotal visible while browsing.
Totals use the cart's current prices and stay separate by currency. If a cart
contains products awaiting pricing, the dock labels the priced subtotal. Cart
updates use the existing quantity, permission and checkout rules. The first add
morphs into an editable quantity stepper with reduced-motion support.

The catalog adjusts the column count for larger text so full product names and
pack sizes can wrap. On the Android Pixel 7 emulator, supplier discovery,
follow/unfollow with restoration, city filtering, messaging, SKU search, stock
filtering, quantity entry, scrolling, cart navigation, and removal passed. The
dock showed 13 items and a $424.40 subtotal throughout the scroll check. Default
and 135% text captures are in `design-audit/mobile/round-04-marketplace-polish/`.
ERP and both native typechecks passed, along with 17 cart and quantity tests
per native worktree. Runtime verification was on Android.

## 2026-11-25 — Restaurant Suppliers and Supplier Catalog

Both `design/round-01-home` worktrees (`C:/myProjects/wt/sm-android` and
`C:/myProjects/wt/sm-ios`) carry the redesign. Suppliers now uses cover cards
with directory-provided imagery, a logo or monogram fallback, city, product
count, order minimum, All/Following, and the existing follow, message, and
price-comparison actions. The directory paginates through the existing
`GET /api/suppliers` endpoint. The messaging shortcut uses the existing supplier
`tenant_id` to open the conversation.

Supplier Catalog now uses an adaptive product grid, the existing product image
fields, resolved contract or quote pricing, stock, unit, SKU, MOQ, and order
multiple. Search, category, and stock filters use the existing product endpoint.
Category choices come from that supplier's loaded catalog pages. The filter
sheet can load more choices. Quick Lists and Deals retain their existing
navigation and entitlement checks.

Quick-add uses the cart store's MOQ handling. The quantity controls use the
Cart's order-multiple rules and support direct entry. The floating cart entry
uses the existing cart and shows a subtotal when all products have prices in
one currency. Press feedback respects reduced motion.

The design reuses the Restaurant Home components, API contracts, permissions,
entitlements, and cart rules.

The Android Pixel 7 emulator verified supplier search, All/Following, city
filters, follow/unfollow and restoration, messaging, product SKU search,
category and stock filters, live contract pricing, quick-add, plus/minus, direct
quantity entry, the cart subtotal, removal, and back navigation. ERP and both
native TypeScript checks passed, with 27 focused Jest tests passing per native
worktree. Local Android screenshot evidence is in
`design-audit/mobile/round-03-restaurant-marketplace/`. Runtime verification
was on Android.

## 2026-11-25 — Restaurant floating tab bar and Home polish pass (Android verified, iOS mirrored)

**Restaurant tab bar (both worktrees):** a floating frosted capsule above the home indicator replaces the docked bar.

- The selection is a violet lens that springs between tabs and stretches slightly in flight. Icons cross-fade from outline to filled, with a press-in scale and a selection haptic.
- All five tabs stay. Menu still opens the drawer, now with a haptic.
- Each tab scene is wrapped through the navigator's `screenLayout` in its own blur target (`menu/tabGlass.tsx`), so the bar frosts whichever tab is on screen.
- Home scrolls under the bar and pads its own content. Every other tab keeps its full content above the bar, so no other screen changed.
- Wide/tablet layouts still use the side rail. iOS "Reduce transparency" makes the bar solid.

**Home polish:**

- Latest orders: the carousel snaps one card at a time. The neighbouring card shows only its padded edge (never cut content) and scales to 0.95. Sliding page dots and a selection haptic on snap. RTL starts at the right.
- Supplier cards use the supplier's own image full-bleed with a scrim, or a tinted monogram cover.
- Category photos share one colour grade, and labels fit in two lines.
- On the order card, the amount sits on the name line so the reference and date are never truncated at 360dp.
- Fix in the shared `AnimatedCount` (`components/ui/home.tsx`, also used by Supplier Home): an interrupted value fade, such as a live language switch, could leave the number invisible. It now always settles to a plain opacity-1 render. Covered by `animatedCount.test.tsx`.

No API, auth, permission, feature-key or environment-variable change. No new dependency. iOS runtime is not verified (Windows host).

## 2026-11-25 — Restaurant menu drawer, tab bar, Home V4.1, partial-word search (Android verified, iOS mirrored)

**Restaurant navigation (both worktrees):** the More tab now opens a left (RTL: right) sliding drawer instead of a page.
It keeps every former More destination with the same permission and plan gates (`menu/useRestaurantMenu.ts`, covered by `RestaurantMenu.test.tsx`), with no intermediate group pages.
It adds a profile hero with branch switching, a screen filter, live badges (cart, receiving, unread), a language control, sign out and delete account.
A More-only role still gets the full page.
The restaurant tab bar is custom: docked, Phosphor icons, and a sliding indicator. Wide/tablet layouts keep the side rail.
Supplier and other roles are unchanged.

**Home V4.1:** frosted scroll header, gradient category art, cover-style supplier cards, open orders as tracker cards (Placed → Confirmed → On the way → Delivered, from the real status) plus a Recent list.

**New mobile dependencies:** `phosphor-react-native` 3.0.6, `react-native-svg` 15.15.4, `expo-blur` ~56.0.4. iOS needs `pod install`.

**API (needs deploy, no contract change):** `GET /api/search` and `GET /api/products?q=` match partial words (prefix tsquery + name substring, `lib/search-query.js`).
Until it is deployed, the app also matches partial words on-device against up to 200 visible products.

No auth, permission, feature-key or environment-variable change. iOS runtime is not verified (Windows host).

## 2026-11-25 — Restaurant Home V4 (Android verified, iOS mirrored)

Commerce-first redesign of the restaurant Home screen only, in `C:/myProjects/wt/sm-android`
and mirrored byte-for-byte to `C:/myProjects/wt/sm-ios` (branch `design/round-01-home`,
uncommitted). New layout: a header band with greeting and branch switcher; a search pill;
an attention strip (to receive, low stock, in transit), shown only for real non-zero counts;
quick actions; a category rail; a followed-supplier rail with logos; "Order again" (favourites
and Quick Lists); and grouped latest orders with supplier identity and compact snapshot pills.
New `HomeSearch` stack route (gated on `CATALOG_VIEW`): cross-supplier search through the
existing `GET /api/search`, and category results through `GET /api/products?categoryId=|category=`.
New client hooks for existing endpoints (`services/api/queries/discovery.ts`):
`/api/products/categories` with a fallback to distinct `product.category` names,
`/api/products/favorites`, `/api/restaurant-inventory?status=LOW_STOCK` summary, `/api/search`.
Additive optional type fields: `Supplier.logo_url`, `Product.image_url` and `image_thumb_url`.
Optional `enabled` arguments on `useQuickLists` and `useInfiniteProducts`. No API, auth,
permission, feature-key or environment-variable change. Screenshots and decisions:
`design-audit/mobile/round-02-restaurant-home/README.md`. iOS runtime is not verified (Windows host).

## 2026-11-25 — Local Graphify repository graph

Built a local Graphify index of repository source and Markdown. This developer tooling has no mobile contract impact.

## 2026-11-25 — UI skills for Codex and Claude Code

Added repository-local Emil Kowalski and Expo UI skills for design and implementation guidance. Mobile source changes are unnecessary because these skills are developer tooling.

## 2026-11-25 — Graphify developer tooling

The repository-local Codex skill supports codebase exploration. Android and iOS are out of scope because the installation only adds developer tooling.

## 2026-11-24 — V3 post-implementation audit fixes (Android verified, iOS mirrored)

Device audit of the uncommitted V3 working set: `design-audit/mobile/v3-post-implementation/`.
Mobile changes, identical in `.worktrees/mobile-v3-android` and `.worktrees/mobile-v3-ios`:
role permission labels for every permission key (R23/S21, with Arabic strings and a readable
fallback), and a taller line height for the 34 px confirmation headlines (R08, D04) so
descenders are not clipped on Android. API changes, no mobile contract change:
`POST /auth/mobile/refresh` now refreshes as the public mobile client
(`KEYCLOAK_MOBILE_CLIENT_ID`, default `supplify-mobile`), which ends the sign-out at the first
token refresh; receiving no longer orders lines by the non-existent `order_item.created_at`.
Both API fixes need a deploy. iOS runtime is not verified (Windows host).

## 2026-11-24 — V3 account setup and invitation acceptance

Android and iOS carry the same workspace chooser, organization setup, and
invitation review. Sign-in, email OTP and reset use hosted Keycloak. Native
submissions use the existing registration and invitation contracts, including
workspace authorization and legal consent. The next visual and workflow checks
use one Android Expo pass. The user deferred iOS runtime and builds.

## 2026-11-24 — V3 product details, route activity, and workflow states

Both source worktrees carry the supplier product editor, the restaurant
Assistant's stock and pricing evidence, and the driver's route activity.
The restaurant support screen opens existing order, invoice and workspace
screens and can start a Supplify support conversation under the existing
chat permissions and entitlements.
Both source worktrees now also show the active workspace team, pending invites,
and role permissions. Managers can change custom-role permissions through the
existing tenant role API. The access-denied screen gives account and team links.
The driver stop reads proof for the delivered assignment. Catalog and invoice
rows wrap long names and references and show price and unit together when space
allows.
Restaurant supplier filters use the directory city filter and followed status.
The warehouse list shows the active supplier account under its title.
Checkout rejections, receiving confirmations, startup, and connectivity use
the shared V3 controls. The receiving confirmation requires a successful
response. Legacy pending approvals display as placed orders on the restaurant
list and detail. These changes use the existing API contracts. The user
deferred the iOS build and device checks.

## 2026-11-20 — Figma V3 native migration in progress

Android and iOS carry matching V3 source on `design/figma-v3`. The
worktrees contain shared V3 typography, color, navigation, controls, original
Figma art, role Home and Driver overview presentation, catalog and product
details, ordering and receiving presentation, invoices, and public shopping.
Supplier Catalog and the Messages shortcut use the existing permission and
feature gates. The existing order, stock, workspace and authentication
contracts power the updated screens. The optional image fields in the native
Product type match fields already supplied by the product API and used by web.
Restaurant Invoices and Supplier Receivables open a shared native detail that
uses the existing scoped invoice endpoint on both platforms.
Restaurant checkout shows a native confirmation based on the validated API
response, with separate currency totals and resolved delivery dates per order.
Notification startup uses the Android system sound through the existing channel.
The next pass mirrors V3 notification feeds, quick-list creation from the cart,
supplier customer detail, scoped warehouse counts, public order receipts and
driver delivery confirmation. Both apps reuse the existing endpoints and
permission gates for these screens.
Restaurant inventory and stock counts, business conversations, and purchasing
and sales reports now use the same native V3 screens on Android and iOS.
The inventory clients use the existing paginated list, stock summary and
quantity endpoints. Conversation links use the existing order route and match
the server's view and send permissions. Both report clients use the existing
category and order-value endpoints, keep currency totals separate, and match
the server's `ORDERS_VIEW` and `reports` checks.
The dispatch queue in both apps now reads the fulfillment API's four
delivery buckets and preserves multiple driver assignments for one order.
Route progress, active driver selection, warehouse stop selection, and native
route tracking use existing scoped endpoints. Promotion drafts can use live
catalog products, offer dates, and the existing audience filters on both apps.
Mobile More now opens the Restaurant Branches and Supplier Workspace screens.
Account switching shares the existing session isolation, token storage and
user refresh with the quick switcher. Supplier warehouse rows open the
permitted warehouse's stock view.
The [coverage report](./MOBILE_FIGMA_V3_COVERAGE_2026-11-20.md) tracks the
individual frames, source paths, supported flows and native evidence.

## 2026-11-19 - driver-detail optional assignment id

API: `GET /api/orders/:id/driver-detail?assignment_id=<uuid>` narrows to one driver assignment (invalid values ignored; driver scoping still applies). Mobile: `useDriverDetail(orderId, assignmentId)` and the Stop screen pass `driverAssignmentId` in both `supplify-mobile` and `supplify-mobile-ios` (branch `audit/driver-app-2026-11-19`). Background tracking, the supplier-timezone column default and the two notification quirks were deliberately not changed (see audit doc).

## 2026-11-19 - Driver backend fixes (rate limits, clock skew, warehouse allowlist)

API: driver `POST /api/orders/:id/location` pings are exempt from the global and orders-write
per-IP limiters (own limiter, 1500/15min/IP in prod) so a driver with several active orders can
still complete deliveries; every limiter 429 is now the JSON envelope
`{ok:false,error:{name:'RATE_LIMITED'}}` instead of `text/plain` (mobile previously surfaced
"Invalid server response"); `recordedAt` up to 15 min ahead is clamped to server time instead of
400; restricted-warehouse drivers may call `complete-delivery`.

Mobile (both `supplify-mobile` and `supplify-mobile-ios`, branch `audit/driver-app-2026-11-19`):
no contract change (same URLs/bodies). Client now maps a 429 (JSON or legacy text/plain) to
`RATE_LIMITED`; driver Home/Run sheet keep cached data on a failed refetch; Stop screen has an
error state; load errors show the server message for not-linked / feature-off / maintenance;
GPS watcher no longer leaks when it finishes starting after cleanup; `Linking.openURL` and
double `goBack` guarded. Android and iOS diffs are identical; tsc + full Android jest pass
(150 tests). Not run on a device.

Second pass (same branches): one `DriverTrackingProvider` for GPS (Home + Stop no longer each
run a watcher), future-dated orders not tracked, tracking-off / waiting banner states,
proof-of-delivery can be confirmed with a recipient name when photo upload is switched off,
maintenance 503 no longer labelled a scan outage, double-tap guard, 44 new Arabic strings
(needs native review), local-date fixes, `Planned` status label. API: per-order position and
throttle from `driver_location_ping`, `stored:false reason:delivery_closed` for late pings,
timezone validation, `delivery-status` 404. Android and iOS diffs identical; tsc + full jest
pass on both (43 suites / 165 tests). Not implemented: background location (needs
expo-task-manager + native rebuild + store declarations).

## 2026-11-19 - Security audit hardening pass (mobile: verified, no code change)

API: `POST /api/roles/users/:userId/assign` now 404s (`NOT_FOUND`) when the target user is not
already a member of the workspace (role row or active membership); proof-of-delivery /
complete-delivery now require the proof key to be under `uploads/<user>/pod/<orderId>/`;
uploads in preprod/prod reject a per-file inconclusive ClamAV scan (503
`MALWARE_SCAN_UNAVAILABLE`) instead of storing it; logout always attempts the refresh-token
revoke. Web: legal markdown is HTML-escaped.

Mobile (`supplify-mobile` and `supplify-mobile-ios`): no change required. Both apps only assign
roles to existing team members (`warehouses.ts`), and `DeliveryProofScreen.tsx` uses the
server-minted `presign.fileKey` for the same order, so the new proof-key check is already
satisfied. Verified by reading both repos; not exercised on a device.

## 2026-11-19 - Every feature behind an admin flag (default-on kill switches)

API: 35 new **default-on** feature keys (26 restaurant / 23 supplier, see
`docs/admin/feature-flags.md`) plus 8 platform default-on keys (demo, sign-up,
consumer accounts, invite acceptance, referral landing, WhatsApp, web push,
organization transfer/close, plus `platform_access` maintenance mode, `file_uploads`,
`stripe_webhooks`, `e2e_routes`). Maintenance mode returns 503 `MAINTENANCE_MODE` to
non-admin users on every authenticated call; both apps surface the API message through
their existing error handling (no new client contract). They resolve ON unless
an admin forces them off globally or per account, so no current account loses access.
Gates are `tenantFeatureGate` / `publicTenantFeatureGate` / `platformFeatureGate`;
`feature-route-coverage.test.js` fails if a mounted router is neither gated nor exempt.
Disabled authenticated routes return 403 `FEATURE_DISABLED` (no upgrade paywall, no
conversion event; plan-sold keys keep `FEATURE_NOT_AVAILABLE`); disabled public routes (consumer storefront, public booking, staff portal, guest
checkout, demo) return 404 `FEATURE_DISABLED`. The entitlements `features` map now
carries the default-on keys (normally `true`).

Mobile (both `supplify-mobile` and `supplify-mobile-ios`): `useEntitlements.ts`
mirrors `DEFAULT_ON_FEATURE_KEYS` and `resolveFeatureFlag` (absent default-on key →
ON; explicit false → OFF; plan-sold keys stay fail-closed). `withFeatureGate` shows
"{{v0}} is turned off for this workspace" for default-on keys. Restaurant screens
gated: Shop (suppliers), Catalog, Cart, DeliveryLocation, Notifications(+prefs),
MyPrices, Consumer menu/orders/loyalty, Staff, Quote requests (list/create/detail),
Reservations (+create). Supplier screens gated: Customers, Notifications(+prefs),
PublicSales, RunSheet, QuoteInbox/QuoteResponse, SupplierProducts, ContractPricing,
SupplierLoyalty, and Orders + OrderDetail in both apps (`order_management`). New en/ar copy added. `npx tsc --noEmit` passes in both repos;
navigation/hooks/shared/i18n jest suites pass. Web: Admin → Features labels default-on
keys "Inherit (on by default)"; sidebar hides mapped entries. No permission key, env
var or notification payload changed. Admin-panel type change (`AdminFeatureFlag.defaultOn`)
is admin-only — no mobile admin surface.

## 2026-11-19 - Supplier calendars and order-note updates

Web, Android and iOS Order types now expose optional `deliveryResolution` data.
Both native checkout hooks preserve the server's requested delivery day and
resolution for restaurant/manual placement, while sending the original selected
calendar literal. Matching regressions cover these responses alongside existing
cart/retry/quote behavior. The API validates real calendar dates, uses supplier
timezones for cutoff decisions, keeps pricing/header dates aligned and serializes
requested delivery days as calendar text across creation, reads and updates.
Existing native note-update clients already forward `notes`; the server now
persists note-only edits and empty-string clears with existing access guards.

The new timezone input belongs to the existing web Business tab and has English
and Arabic copy. Mobile UI edits are skipped for that web control. A full native
business-settings screen remains in the broader parity audit. Migration 0237
clears unresolvable historical timezone names to the platform fallback and was
applied only to the disposable database. Existing permission gates apply to these
requests.

## 2026-11-19 - Transaction-scoped stock entitlement reads

Server stock-mode checks now use the supplied transaction connection through
organization billing, subscriptions, trial plans and feature overrides. Scoped
reads bypass shared caches, and manual checkout resolves its routing feature
before opening the transaction. Missing compatibility subscriptions retain their
query executor and tolerate concurrent creation. Both native clients already contain the checkout
request/response normalization, typed manual endpoint and quote audit metadata
recorded below. This follow-up changes server database access with the existing
client contract, so additional mobile source edits are skipped. Android/iOS
checkout/cart/quote regressions pass 32 cases per client; all three typechecks pass.

## 2026-11-18 - Checkout transactions, scoped replay and order result contracts

Both native clients now normalize actual restaurant `{ order }` / `{ orders }`
placement responses into the order array promised by their checkout hook. Invalid
or empty confirmation data rejects the mutation so the existing uncertain-checkout
path can retain the cart and retry key. They expose a typed manual-order hook that
forwards existing quote selectors and the same `Idempotency-Key` header, returning
the confirmed order. The server derives actor scope; no new client field is required.
Web mutation types now reflect the same success wrappers. All three clients type
the existing pricing-source/quote-reference/delivery-date fields; the web manual
request also exposes existing optional quote locks.

Server checkout rechecks quote state inside the order transaction, manual pricing
uses its transaction connection, and quoted lines retain their response-item ID.
Manual placement stores the resolved delivery day. Supplier replay is isolated by
supplier/customer; owned historical responses remain retryable. Migration 0236
removes the legacy restaurant/key uniqueness constraint, and has been applied only
to the disposable audit database. No permission/feature key, required environment
variable or notification payload changed.

Matching native tests cover single/split confirmations, malformed data, quote/key
preservation, manual calls, rejection caches and existing cart retention/concurrent
retry behavior. The native manual endpoint is now typed; a supplier manual-order
screen remains a broader feature-parity item. Hosted rollout, all warehouse/plan
combinations, mixed-version retries, precision and physical-device behavior remain
open in the active audit.

## 2026-11-18 - Quote ownership, editable responses and line metadata

Android and iOS now allow editing an open responded quote when `canRespond` permits
it, matching web and the API. Drafts reset when opening another invitation. Edits
retain each line's currency, offered substitute ID and delivery calendar date.
Both native response types/clients now expose the existing optional substitute ID;
web already typed it and now preserves it in its form. All three clients reject
invalid available prices/quantities locally. New quantity messages have English
and Arabic entries in web and both native repositories.

The API rechecks supplier-owned request lines/substitutes and invitation status
under parent/invitation locks. Response and decline decisions serialize; historical
cross-supplier/request links are excluded from detail/cart/pricing reads. Substitute
pricing applies only to its offered SKU. Calendar response fields are literal date
strings, with invalid dates and duplicate lines rejected as validation errors.
No new endpoint, permission/feature key, environment variable or notification payload
was added. Matching screen and hook regressions exercise metadata, request switches,
error/retry/cache behavior and read-only controls. Full checkout-commit, hosted and
physical-device matrices remain open in the active supplier audit.

## 2026-11-18 - Rollover calendar, write guards and cache refresh

Both Android and iOS retain the existing assignment-ID/manual rollover endpoint
and response. Success now invalidates dispatch, orders, all driver views, supplier
deliveries and run sheets, so moved dates and route membership refresh together.
Matching hook regressions cover successful refresh, rejection with cached work
preserved, and a successful retry. The corrected fixture keeps inactive cached
queries until explicit cleanup rather than letting a zero GC timer remove them.

Server rollover fixes the actual PostgreSQL enum/text comparison and DATE parsing,
then rechecks order/assignment status, schedule and the automatic daily marker
under order-before-route-before-assignment locks. It shares route numbering with
normal planning and preserves numbering gaps. No endpoint, payload field, permission,
feature key, notification or environment variable changed. Existing web mutation
invalidates the Order/Fulfillment tags; native caches now refresh corresponding views.

Real SQL covers job execution, manual next-day route creation, stale cancellation,
future scheduling, daily deduplication, numbering gaps and pickup concurrency.
Forced manual replay, long-overdue advancement, retry/rollover route membership,
multi-instance route grouping and physical-device/background behavior remain open
in the [active audit](../audits/SUPPLIER_FULL_AUDIT_2026-11-17.md).

## 2026-11-18 - Direct delivery/route consistency and exact warehouse selection

Android and iOS now resolve the selected assignment before reading its status or
opening proof/problem capture. The selected assignment and warehouse stay paired;
an explicit missing assignment displays the existing not-found state rather than
falling back to another leg. Route navigation without a selector prefers remaining
active work over already delivered legs. Matching home/stop screen regressions
reproduced four failures before correction. Status mutations also refresh the
exact order and driver-detail caches along with the board and route.

Web cards/sticky actions and proof submission preserve that same selected leg.
Route proof confirmation now refreshes after the atomic completion endpoint and
does not send an additional route-stop delivered request. No new request/response
field is required: existing assignment/warehouse IDs and calendar types remain
canonical across all three clients.

The server now commits assignment, proof, order, stop and route state together for
direct delivery changes. It aggregates current warehouse attempts for the route's
driver, rejects a status change without a matching live assignment, and preserves
other drivers' legs. Route driver handover now moves unfinished assignment ownership
with its operational progress, retaining history, completed stops and stock. Order
locks precede the route header in affected writers; concurrent cancellation/POD
completion is exercised with controlled real PostgreSQL transactions.

No permission/feature key, notification payload, environment variable or migration
changed. Provider/GPS-session, retry/rollover membership and physical-device matrices
remain open in the [active audit](../audits/SUPPLIER_FULL_AUDIT_2026-11-17.md).

## 2026-11-17 - Supplier routes, driver requests and failed refreshes

Both native clients now POST `stop_ids` for route reordering and PATCH `orderId`
for next stop, matching the existing canonical endpoints. Optimization types use
the actual `{ preview, route }` response; the home screen labels
`preview.estimatedDistanceKm` as estimated distance rather than savings. English
and Arabic copy accompanies the route error and optimization messages.

Active-route requests now preserve network/API errors, with cached data retained
by React Query on refresh failure. Driver home and run sheet display a route retry
control alongside the available deliveries. A successful null-route response stays
distinct from failure. Matching hook and rendered-screen tests verify both states,
request payloads, retries and optimization copy in Android/iOS. The first Android
edit duplicated the retry banner; the new screen tests caught it and the corrected
screen sources now match iOS.

Route stops expose the order currency in both native types (already present in the
web type), and route dates are literal calendar strings. Active planned-route
lookup and omitted driver-build dates use the supplier day. Server-side creation
reads its own transaction; route/order writes recheck locked state, stop writes
recheck driver scope, and route-stop dispatch locks order before stop/assignment.
The shared gate now admits existing driver-scoped read/manage handlers without
granting supplier board or metadata mutation access. Permission/feature keys,
notification payloads, environment variables and schema are unchanged.

See the [active supplier audit](../audits/SUPPLIER_FULL_AUDIT_2026-11-17.md) for
isolated SQL evidence and remaining route/device/provider coverage. No physical
device or hosted delivery was exercised by these fixtures.

## 2026-11-17 - Supplier assignment, proof capture and delivery detail

Android and iOS standalone `useSubmitPod` clients now accept and forward the
optional `driver_assignment_id`. Their `ProofOfDelivery` type includes that
nullable field, matching the web type. Standalone and atomic completion responses
now expose typed proof data; atomic completion also types the returned assignment
ID and delivered status. The web standalone mutation accepts the same selector.
Both active native proof screens already require their assignment ID and send it
to the atomic endpoint; that flow is retained.

The API binds proof and completion to one locked leg, supports safe single-leg
and warehouse-selector retries, rejects invalid explicit IDs, reuses the active
transaction connection and locks order before assignment during status changes.
Standalone driver proof authorization checks the submitted leg and binds omitted
selectors to the authorized assignment. Driver detail enforces its driver filter,
returns literal calendar dates and avoids attributing ambiguous legacy proof to
every leg. Future assignment dates are retained; missing/past dates use the supplier
day. Existing native detail/schedule types already consume these calendar strings.

Matching React Query hook regressions cover explicit and omitted proof selectors,
atomic retry with the same uploaded file/leg, and success-only cache invalidation.
Real PostgreSQL regressions cover dates, proof/tenant isolation, rollback,
single-connection operation and concurrent reassignment. No permission/feature
key, notification payload, environment variable or schema change was introduced.
Physical-device capture and hosted delivery transactions remain unverified; see
the [active audit](../audits/SUPPLIER_FULL_AUDIT_2026-11-17.md).

## 2026-11-17 - Supplier delivery calendar and fallback reliability

The API now serializes delivery-board `scheduledDeliveryDate` as `YYYY-MM-DD`
instead of slicing the human-readable string representation of a PostgreSQL Date.
Android and iOS already prefer this field over the legacy timestamp when grouping
driver work; both receive matching contract comments and regressions verifying
that a previous-day UTC timestamp does not move a stop out of its scheduled day.
The existing nullable string field and all endpoint/request types are unchanged.

The board's degraded SQL path now retains assignments, actual statuses and all
date/driver/status/area filters. Schema-aware joins preserve assignment scope
without optional driver display data. Reserved-name area labels no longer crash
server grouping. These server query/grouping corrections preserve the response
shape; no native adapter, auth change, notification handler, permission/feature
key or environment variable was introduced. Web dispatch/tracking now prefer the
same calendar day. Source inventory also includes the native Driver navigator as
part of the supplier workforce surface. Full feature/device verification remains
open in the [active audit](../audits/SUPPLIER_FULL_AUDIT_2026-11-17.md).

## 2026-11-17 - Full supplier audit in progress: summary finance authorization

Supplier command-center and run-sheet HTTP responses now remove finance data
unless the caller has the existing `INVOICES_VIEW` permission (or its existing
manage/Owner equivalent). The run sheet is tenant-wide and no longer admits a
driver-only grant, matching the current web/Android/iOS navigation policy.
Both native run sheets now hide unpaid amounts and receivable details without
invoice permission, including data retained in an old query cache. Matching
authorized/unauthorized rendering regressions pass in both repositories.
Authorized response fields, notification payloads, feature/permission keys and
environment variables are unchanged. Source inventory tooling has no native
runtime contract. See the [active full audit](../audits/SUPPLIER_FULL_AUDIT_2026-11-17.md)
for remaining feature and device verification gaps.

## 2026-11-17 - Supplier dynamic workflow audit: receivables and export dates

Android and iOS now mirror the existing supplier receivables response instead of
typing it as restaurant invoices. Both use camelCase invoice fields, supplier
calendar overdue flags, the full `unpaidCount`, and per-currency unpaid/overdue
amounts. Unknown-currency amounts stay unlabeled. Matching screen regressions
exercise the canonical API payload, mixed currencies, the preview count boundary,
unknown currency and empty accounts. Both native typechecks pass.

The server now selects a debtor's reminder invoice within its restaurant/currency
group, including invoices outside the 100-row preview, without changing the
response shape. Accounting export date filters preserve literal calendar dates
and validate the inclusive 366-day limit. Neither native app calls the supplier
accounting export endpoints; no export client or parser needs migration. No auth,
permission, feature, notification or environment contract changed. See the
[2026-11-17 audit](../audits/SUPPLIER_WORKFLOW_AUDIT_2026-11-17.md) for reproduction,
validation and scope limits.

## 2026-11-16 - Supplier functional audit: run sheet and accounting reliability

Corrected the server run-sheet pick-queue SQL and calendar aging. Run-sheet
collections now include per-currency totals and return a null combined amount for
mixed currencies. Web, Android and iOS mirror nullable KPI/collection amounts,
invoice currency and the currency groups; all three show each currency instead
of relabeling amounts as USD. Both native clients include matching formatting
regressions and screen changes. API permissions, auth, notifications, feature keys
and environment variables are unchanged.

Accounting CSV exports preserve calendar dates, label currencies, group AR by
currency and supplier day, and retain positive header-only invoice amounts in the
QuickBooks fallback. Native accounting exports are opaque downloads, with no CSV
column parser to migrate. No native dependency or binary release is introduced.
Validation and remaining device/provider limits are recorded in the
[supplier audit](../audits/SUPPLIER_FEATURE_AUDIT_2026-11-16.md).

## 2026-11-16 - Restaurant functional audit: checkout and inventory reliability

Fixed concurrent order-key claims against schemas retaining both restaurant/key
and actor/key uniqueness, expiry lot name mapping in reorder suggestions, and a
reserved SQL alias in waste/weekly intelligence. Existing checkout/replay shapes,
inventory response fields, permissions, plan gates, and notifications are retained.
Restaurant order lists also expose the purchased `supplier_name` projection; web
lists show the supplier counterparty and the stored currency.

Both Android (`C:/myProjects/supplify-mobile`) and iOS
(`C:/myProjects/supplify-mobile-ios`) mirror nullable `Order.supplier_name` and
`src/store/cartStore.concurrent.test.ts`. Their existing lists already display
that field and format the order currency. The native checkout stores retain the
same key/payload for concurrent or uncertain submissions and ignore late duplicate
successes, verified by 11 focused tests per platform. The web-only defensive
inventory sort and order table/card presentation require no native layout change.
No auth, RBAC, feature key, notification payload, or environment variable changed.
Migration `0235` also permits the adjustment types already declared in both native
`src/types/inventory.ts` files; the requests and response contract are unchanged.
See the [audit record](../audits/RESTAURANT_FEATURE_AUDIT_2026-11-16.md) for final
typecheck and regression results; device validation is recorded separately.

## 2026-11-16 - Revert web restaurant dashboard polish (mobile skip)

Reverted `67c7c78c` at the user's request, restoring the previous web dashboard
presentation, translations, chart, and calendar markup. Removed the fonts and
review artifacts introduced by that change; the product documentation is restored
to its previous state. Both Android (`C:/myProjects/supplify-mobile`) and iOS
(`C:/myProjects/supplify-mobile-ios`) are skipped under the web-only UI/layout
exception. No API, auth, RBAC, shared client contract/type, feature key, order
state, notification payload, or environment variable changes are involved.

## 2026-11-16 - Design round 1.1: Home finishing pass (presentation only)

Corrections to Round 1 in both mobile worktrees (`design/round-01-home`,
uncommitted, file-for-file parity): compact restaurant priority panel (count as
focal point, integrated footer action, no decorative stripe), supplier Home
rebuilt around a neutral order command center joined to the pipeline, metric and
fulfillment labels that state their scope without changing calculations, capped
violet unread badges (9+), "Chat" tab label with "Messages" as the accessible
name, Login headline sizing, and an Arabic-only LTR isolate around the currency
code in `formatMoney` (`US$` no longer renders as `$US`). New shared pieces:
`OrderCommandCenter`, `compactCount`, `PressFeedback.contentStyle`; ~41 new
`ar.json` entries (97 across Rounds 1 + 1.1, all awaiting native review:
`design-audit/mobile/round-01-1/ARABIC_REVIEW.md`). No API, auth, RBAC, feature
key, order-state, notification or env change. Android: `tsc` clean, 37 suites /
140 tests pass, debug build verified on an emulator
(`design-audit/mobile/round-01-1/`). iOS: same `tsc` and 140 tests pass; not
visually verified. Round 2 finding recorded there: the orders list API has no
supplier name for restaurant rows (suppliers live on `order_item`). Merge note:
uncommitted work in the real mobile repos adds a warehouse-assigned assistant
gate to `SupplierDashboardScreen.tsx`, which must be carried into the
redesigned header.

## 2026-11-16 - Claude Code design skill stack (tooling only, no app change)

Installed and documented the UI/UX and motion-design skills Claude Code uses for
mobile screen work: `docs/mobile/SUPPLIFY_DESIGN_SKILLS.md` and the project skill
`.claude/skills/supplify-mobile-design`. User-scope: Emil Kowalski's animation
set (`animate-expo`, `gestures`, `apple-design`, `review-animations`,
`choreograph`, `break-ui`, `find-animation-opportunities`,
`animation-vocabulary`, `emil-design-eng`) and `impeccable` 4.9.2 (skill only,
no edit hooks, no engine binary). Project-scope (`supplify_erp/.claude/skills`,
gitignored, recorded in `skills-lock.json`): `expo-native-ui`,
`expo-design-system`, `react-native-best-practices`. No dependency, source file,
API, auth, RBAC, feature key, or env var changed in either mobile repo; nothing
to port. Mobile: not applicable.

## 2026-11-16 - Design round 01: Restaurant Home + Supplier Home (presentation only)

Redesigned the two flagship Home screens and the shared foundation they need in
both native repos (worktrees `C:/myProjects/wt/sm-android` and
`C:/myProjects/wt/sm-ios`, branch `design/round-01-home`, **uncommitted**, based on
the committed HEADs `b0d50e1` / `6f16ac1` without the unrelated uncommitted
auth/warehouse work): new tokens (palette, Plus Jakarta Sans / IBM Plex Sans
Arabic bundled via `expo-font`), `src/components/ui/home.tsx` primitives,
status-bar contrast fix (`expo-status-bar` + scrim), no back arrow on tab-root
headers, tab-bar refinement, and count-aware localization (`copyCount`,
`formatCount`; ~55 new `ar.json` keys that still need native-speaker review).

No API endpoint, auth/session, RBAC permission, plan feature key, order lifecycle,
GPS, notification payload or env var changed; existing navigation targets and
permission/entitlement gates are reused as-is. Android: `tsc` clean, 37 suites /
135 tests pass, debug build verified on an emulator with screenshots in
`design-audit/mobile/round-01/`. iOS: source mirrored file-for-file, `tsc` clean,
same 37 suites / 135 tests pass; **no iOS visual verification** (cannot render
locally). Known unrelated defect recorded for the auth owner: Keycloak logout
lands on "Invalid parameter: redirect_uri" (evidence screenshot in the round-01
folder). Web/API/admin docs: not affected.

## 2026-11-16 - Mobile design discovery audit (documentation only)

Added `design-audit/mobile/` (audit report, 34 emulator screenshots, capture
helper) as input for a design-director-led redesign. No mobile or API source was
changed; Android and iOS updates are skipped because no client contract changed.

## 2026-11-16 - Exclude generated Android APKs from source control

Removed the two generated Android APKs from the ERP tree and local workspace at
the owner's request. Future `*.apk` files are ignored; share builds through EAS
or dedicated artifact storage. This is repository housekeeping only, with no API,
auth, RBAC, type, notification, feature, or environment-variable change. Android
and iOS source updates are skipped because no client contract changed.

## 2026-11-15 - All-role mobile design transformation

Android and iOS share the new violet/light presentation, reactive English/Arabic
copy, adaptive navigation, tablet layouts, controls, sheets, motion, and role
screens. Restaurant navigation prioritizes Home, Suppliers, Orders, Messages,
and More; reservations remain directly reachable. The existing read-only
Assistant/reorder work is preserved. No backend endpoint, auth/session contract,
permission key, feature key, notification payload, or required environment
variable changed. Local client query-enablement options remain wire-compatible.

Both native repositories were updated. The user requested an Android **dev APK
only**; iOS source/type/test parity is required while native iOS builds and device
checks are deferred. The obsolete npm locks were removed; pnpm is pinned in EAS
and the promotion/pruning scripts now use the pnpm lockfile.

The signed Android dev APK was built and installed on an emulator. Its embedded
URLs and real sign-in handoff target Development. Native checks cover the
signed-out shell; live operational/device UAT remains separate. Motion uses
React Native's built-in native driver and Gesture Handler, avoiding the new
Reanimated/Worklets imports affected by SDK 56's upstream Hermes regression.

See [implementation and verification record](MOBILE_UI_TRANSFORMATION_2026-11-15.md)
and [screen inventory](MOBILE_UI_SCREEN_INVENTORY_2026-11-15.md). Exact build and
final validation evidence is recorded there before handoff.

Web = full cockpit. Mobile v1 = operational app. Driver mobile = complete and simple.

## 2026-11-14 - Development verification and unconfigured public booking

Release follow-up: the owner requested committing and promoting the verified ERP
and both native sources through `dev`, `preprod` and `prod`. No new contracts or
native binaries are introduced by promotion. See
[all-environment release](../operations/ALL_ENV_RELEASE_2026-11-14.md).

The iPad repair API and migration `0232_consumer_checkout_idempotency.sql` are
verified in Development. Invoice detail/PDF, product detail, organic deals and
banner eligibility use the contracts already mirrored in both sibling clients
in the November 13 entry. No additional native client contract changed.

A live card-view check also exposed four deal routes passing a query function
where the existing boost lookup requires a database adapter. Detail, interaction,
coupon and message routes now pass `{ query }`, restoring their existing response
shapes. This is an internal database-adapter correction with no new mobile
endpoint, payload, permission, notification or feature contract. Both native deal
clients still use the mirrored active-deal API; no native detail/coupon/message
screen is introduced. The shared native files were rechecked byte-for-byte.

The public web booking page now gives contact guidance when a restaurant has
no tables or no seating capacity, instead of reporting that a guest's party
exceeds a capacity of zero. Confirmation remains disabled. This is a web-only
presentation change. Guest-menu featured cards also use a separate vertical
layout, recover from failed photo URLs, and respect the current preorder/closed
mode. Payment date/method labels are associated with their controls for accessible
names and easier touch focus. Android/iOS source updates are not needed for these
web-only follow-ups. The focused menu/booking suites pass six regressions, and root typecheck,
web build and web lint pass. Deployment and live checks are recorded in
[Development rollout](../operations/DEV_IPAD_ROLLOUT_2026-11-14.md).

## 2026-11-13 - iPad web defects and guest checkout reliability

Both sibling Expo clients now parse the actual promotion type/discount fields,
distinguish a failed deal request from an empty offer list, and support refresh.
Both include matching public diner checkout request types, API helpers, and
regressions carrying the additive `idempotencyKey` field unchanged on retries.
Public diner ordering screens remain web portals; native guest-order and rewards
administration continues using its existing contracts.

Final parity validation: 30 suites / 116 tests and TypeScript pass in each sibling;
the seven changed source/test files match byte-for-byte. No new signed binaries
were produced in this pass.

Product supplier authorization and invoice detail/PDF SQL fixes restore the existing
response shapes; native product lists and invoice clients require no payload or
navigation changes. Organic deal discovery now matches the documented follower,
explicit-target, or sponsored eligibility; both native deal clients consume the
same corrected endpoint. No new permission, feature flag, notification payload,
or runtime environment variable is introduced.

iPad filter/dialog layouts, reorder quantity handoff/list selection, public booking
availability state, public guest-menu cart/branch behavior, guest session display,
and rewards progress are web-only. The server checkout replay store is introduced
by migration `0232_consumer_checkout_idempotency.sql`; apply it with the API before
releasing clients that send checkout keys. Native public API contracts are mirrored
even though no native diner checkout screen is introduced.

Evidence and deployment limits: [iPad and guest-flow review](../operations/IPAD_WEB_REVIEW_2026-11-13.md).

## 2026-11-13 - Supervised web and Android pilot readiness

Both sibling clients now share currency-separated cart/dashboard estimates,
per-supplier checkout summaries, stable checkout retries, account/workspace
cache/cart/request isolation, serialized token writes and notification target
isolation. Quick-list clients/types preserve the API's additive
`product_currency` field. Native cart/product controls use 48-pixel targets and
responsive rows; recent dashboard figures identify their ten-order sample.
The Android-only `pilot` EAS profile inherits production API/Keycloak settings
and emits an internally distributed signed APK. iOS distribution is intentionally
outside this pilot; its shared source and tests are updated.

Cron startup/retry fixes, bounded SMTP transport and suppression of demo/test
email envelopes have no client contract change. Keycloak's server-side email
adapter also relays rendered recovery/verification mail through the existing
authenticated API mail channel; `/api/internal/auth/keycloak/email` is strictly
server-to-server and requires no native API client, token, type, or navigation
change. Both clients' session/navigation/chat isolation fixes are already
propagated; their final suites pass 113 tests each plus TypeScript.
Web collapsible navigation and supplier currency presentation are web-only.
No new permission, feature flag,
notification payload or required environment key is introduced. Validation and
remaining live/device gates: [pilot readiness](../operations/PILOT_READINESS_2026-11-13.md).

## 2026-11-11 - Original bilingual print flyer (marketing-only)

Created original English/Arabic A5/A4 print and share artwork under `output/horeca-flyer/`, with an ivory/ink/citrus identity, supplier-promotion and 40+ feature messaging, protected business workspaces and live demo QR codes. The QR attribution uses the existing public campaign path and fields. These static marketing deliverables change no API, auth/session flow, RBAC, shared type, notification, feature key or required environment variable. Android and iOS require no source update. Print/verification instructions: `docs/marketing/flyer-print-guide.md`.

## 2026-11-11 - Responsive v3 demo film (web-only)

Replaced the public demo player with the supplied v3 landscape/portrait films, matching posters and English captions. The film now sits immediately below the hero/capability strip; phones receive the portrait composition, with no cropping or automatic video download. Rotation during playback preserves position. This affects only public web presentation/static assets and introduces no API, auth/session, RBAC, shared type, notification, feature-key or environment-variable change. Android and iOS require no additional source update.

## 2026-11-11 - Full runtime branch promotion verified

The complete Android runtime is promoted through dev `17e5682`, preprod `c147756` and prod `43f03e0`; iOS through dev `d26631e`, preprod `31d6399` and prod `9aa4a79`. Both native typechecks pass and their source/assets/build configuration match the promoted runtime. ERP preprod `76c23759` and prod `9586ab72` are live with the same runtime tree; API readiness, auth realm discovery and anonymous campaign contracts are verified. Native binary builds/store releases were not requested. The storage compatibility correction is server-only and introduces no native client contract change. See `docs/marketing/PROGRESS.md` for release checks and the startup background-job follow-up.

## 2026-11-11 - Hosted release dependency restoration (infrastructure-only)

The existing preprod/production PostgreSQL, Redis, ClamAV and Keycloak services were started with explicit user approval, preserving their current configuration and data volumes. The server storage readiness verifier also recognizes explicit `NotImplemented` public-access-block responses from documented private-only Railway endpoints after private ACL/configuration checks. This restores existing dependencies without a new native API contract, auth/session flow, permission, feature, notification or required environment key. No additional Android/iOS source change is required; their full release branches already contain the matching campaign clients.

## 2026-11-11 - Railway demo alias correction (web-only)

Demo aliases now emit relative redirects behind Railway TLS so QR attribution remains on the public HTTPS origin. This Nginx-only correction has no API, auth, RBAC, shared type, feature, notification or environment contract impact; Android and iOS require no additional source changes. Both native full runtime trees are already promoted through preprod and prod with their anonymous campaign clients.

## 2026-11-11 — Public demo integrated into the main Supplify deployment

**Mobile impact:** Both Android (`supplify-mobile`) and iOS (`supplify-mobile-ios`) now include matching `src/types/demoCampaign.ts` and `src/services/api/demoCampaign.ts` for `/api/public/demo/leads` and `/api/public/demo/events`. These helpers omit ERP cookies/tokens and do not refresh, sign out or create accounts. Web contracts are exported from `apps/web/src/types/demoCampaign.ts`. Operational screens, auth/session behavior and notifications are unchanged. Campaign lead administration is web-only and reuses `ADMIN_GROWTH`; no new permission/feature/environment key. See `docs/features/demo-experience.md` for payloads, migration 0231 and deployment URLs. The complete dev release, including prior Android/iOS changes, follows dev → preprod → prod.

---

## 2026-11-11 — HORECA business messaging and image fit (mobile skipped, web-only campaign)

**Mobile impact:** None for `supplify-mobile` (Android) or `supplify-mobile-ios` (iOS). Campaign copy now highlights existing supplier Deals/Boosts, 40+ supplier/restaurant capabilities, separate company workspaces and implemented security safeguards, with a fuller personal-demo invitation. Product-gallery screenshots now fit fully on phones and within bounded desktop frames, retaining enlargement. No product capability, API, auth, RBAC, shared type, notification, feature-key or environment-variable contract changes. Evidence and wording limits: `docs/marketing/feature-coverage.md`.

---

## 2026-11-11 — HORECA microsite UI refresh (mobile skipped, web-only presentation)

**Mobile impact:** None for `supplify-mobile` (Android) or `supplify-mobile-ios` (iOS). Refreshed `apps/horeca-experience` with a Cartify-inspired two-audience hero, staggered real product previews, feature cards, responsive navigation, role selection shortcuts, a refined guided-demo frame and a rounded demo-request banner. Existing sample walkthrough actions and backend contracts are preserved. The accent selector now supports arrow keys, Home and End. No ERP API, auth, RBAC, shared type, notification, feature-key or environment-variable change. See `docs/marketing/creative-direction.md` and `docs/marketing/PROGRESS.md`.

---

## 2026-11-11 — HORECA Beirut 2026 microsite `apps/horeca-experience` (mobile skipped, standalone marketing app)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). `apps/horeca-experience` is a standalone Next.js campaign site with its own Postgres (leads and anonymous funnel events), admin page, QR generator and Railway deployment files. It is excluded from the pnpm workspace (`!apps/horeca-experience`), does not call any Supplify API, and adds no ERP API, auth, RBAC, feature-key, type or notification change. Its walkthroughs use fictitious sample data. Docs: `docs/marketing/` (`railway-deployment.md`, `PROGRESS.md`).

---

## 2026-11-11 — Mobile violet theme, driver run sheet + notification settings, EAS environments (implemented in both mobile repos)

**Mobile impact:** Implemented in `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS), no API or type change.

- **Theme:** the teal/green brand palette in `src/theme/colors.ts`, `theme/index.ts` shadows, `ui/v2.tsx` brand pill and the Android notification accent in `app.json` now use the web violet (`--primary` 262 68% 42% = `#5822B4`) for every role. Semantic success/warning/danger colors are unchanged. App icon, adaptive icon (background `#5B21B6`), splash and favicon were regenerated from the web violet hexagon mark; the driver GPS banners use the brand tint instead of success green.
- **Driver run sheet:** `DriverRunSheetScreen` was the supplier run sheet (KPIs, orders to pick, priorities, fulfillment alerts). It now shows only the driver own stops from the driver board (waiting / en route / delivered / issues) and opens each stop.
- **Driver notification settings:** drivers see only push + in-app channels and a Delivery confirmations toggle (`notify_order_delivered`, the only preference key the server applies to driver milestones). Assignment, reschedule and failed-delivery alerts have no preference key and are always sent on the enabled channels. Email, WhatsApp, invoices, stock, deals and billing toggles are hidden for the driver role.
- **Push on dev builds (root cause):** the dev API logged `POST /api/push/devices → 409 "Push endpoint is already registered to another account"` for the installed `demo` build. The Expo token identifies the phone, and it was still registered to a previous account on the dev DB, so the signed-in user never got push. `saveExpoPushDevice` (`apps/api/src/services/push.service.js`) now moves the device to the authenticated user; web-push endpoints keep the strict owner check. Mobile needs no change (the 409 simply no longer occurs); it takes effect when the API is redeployed to dev. The `demo` build already contained `GOOGLE_SERVICES_JSON` and pointed at `api-dev`, so Firebase config and environment were not the cause. `eas.json` profiles now also set an explicit `environment` so this stays deterministic.

---

## 2026-11-11 — HORECA demo seed script (mobile skipped, dev tooling only)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). `apps/api/scripts/seed-horeca-demo.mjs` (`pnpm --filter api seed:horeca-demo`) only writes demo data. Its `--only=today` section refreshes today's orders and GPS for the supplier Command Center. The B2C demo seeder's `delivery_zone` insert was also fixed to drop the removed `postcode_prefix` column. No API, type or client contract change. Cheat sheet: `docs/guides/horeca-demo-2026-11.md`.

---

## 2026-11-11 — Driver route stop "items · amount" formatting (mobile skipped, web-only UI)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). Web-only layout fix in `DriverRoutePanel.tsx`: the item count and stop total were adjacent text nodes in one flex item, so they rendered as "5 items108.76". Each now has its own element with a "·" separator, and the total uses `formatCurrency` with the stop's currency, matching `FulfillmentRouteDetailPanel`. The mobile driver screens don't render this line the same way. No API or type change.

---

## 2026-11-11 — HORECA demo dataset seed for the dev environment (mobile skipped, no client contract change)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). This adds only a seed script (`apps/api/scripts/seed-horeca-demo.mjs`, `pnpm seed:horeca-demo`) and a demo cheat sheet (`docs/guides/horeca-demo-2026-11.md`). No API endpoint, type, auth, RBAC or feature-key change. The seeded data (orders, deliveries, GPS, invoices) is visible in the mobile apps through the existing endpoints.

---

## 2026-11-11 — promotions.status column widened (mobile skipped, DB-only)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). Migration `0230_promotions_status_width.sql` widens `promotions.status` from VARCHAR(20) to VARCHAR(32). The statuses `pending_admin_approval` and `approved_pending_payment` were already allowed by the check constraint and API, but writes failed because they didn't fit the column. No status values, endpoints or payloads change.

---

## 2026-11-10 — Resend HTTPS API email transport (mobile skipped, server-side only)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). Server-side email transport only: `EMAIL_PROVIDER=resend` sends through `POST https://api.resend.com/emails` because Railway blocks outbound SMTP. New API env vars `RESEND_API_KEY`, `RESEND_API_URL`, `RESEND_TIMEOUT_MS`. No endpoint, auth, RBAC, type, notification payload or mobile env var change.

---

## 2026-11-10 — Docs and repo restructure (mobile skipped, no client contract change)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). Documentation and repo hygiene only: docs moved into a new folder layout (architecture, security, product, guides, archive), root audit docs moved under `docs/`, dead husky/lint-staged configs removed, and the onboarding generator helpers restored. No API, auth, RBAC, type, notification or feature change. Paths cited by `CLAUDE.md`, `AGENTS.md` and `.cursor/rules/mobile-parity.mdc` are unchanged.

---

## 2026-11-10 — Dispute credit application isolated in a savepoint (mobile skipped, no client contract change)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). Internal transaction safety only: `resolveDispute` now applies the credit note to the invoice inside `withSavepoint`, so a failed application rolls back to the savepoint instead of aborting the resolve transaction. Request and response shapes are unchanged.

---

## 2026-11-10 — Audit batch E: web UI bug fixes (type and notification-route parity only)

**Mobile impact:** Two small identical changes in both `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS); everything else is web-only UI behavior with no API, auth, RBAC or notification payload change. `npx tsc --noEmit` passes in both repos.

**Implemented in both mobile repos:** `src/types/supplify.ts` gains an `OrderStatus` union (`DRAFT`, `PLACED`, `ACKNOWLEDGED`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `RECEIVED_PARTIAL`, `RECEIVED_FULL`, `RECEIVED_WITH_DISPUTE`, `INVOICED`, `COMPLETED`, `CANCELLED`) matching `apps/web/src/types/orders.ts`. `Order.status` is `OrderStatus | (string & {})`, so legacy strings such as `PENDING_APPROVAL` still type-check. `src/navigation/notificationNavigation.ts` now opens the Subscription screen for `/app/settings?tab=plan` links as well as `tab=subscription`, because supplier billing links use the `plan` tab.

**Web fixes (no mobile change needed):** double-submit guard while chat, product and proof-of-delivery uploads run; chat `?conversation=` param cleared on archive and delete; chat image previews keyed by file; staff portal magic-link token dropped on 401/403/404/410 and guarded `localStorage` access; orders tabs now give each status exactly one tab and send single-status tabs (`PLACED`, `SHIPPED`) to the API `status` filter; `AuthGuard` redirects to `/login?returnTo=` only on 401/403 and shows a retry card on network or 5xx errors (`returnTo` is validated as a same-origin relative path); receiving "in progress" ids expire after 2 minutes and are scoped per user; invoice payment dialog keeps raw amount text, uses a controlled local payment date, and compares money in cents; hardcoded `$` replaced by the record currency (cart shows one total per currency when suppliers differ); notification and billing-banner links choose `plan` or `subscription` by tenant type, restaurant `INVENTORY_EXPIRY` goes to `/app/restaurant-inventory`, and `//host` links are rejected; assistant conversation survives closing the sheet; stale contract-price responses can no longer overwrite newer ones; `useDriverLocationTracking` stops GPS and closes the session if unmounted mid-start and builds URLs with `apiUrl()`, and its tracking-session POSTs now send the `X-Requested-With: Supplify` CSRF header (they were rejected with 403 under cookie auth; mobile uses Bearer and is unaffected); hardcoded English toasts moved to i18n (en and ar).

**Checked and not applicable on mobile:** the staff portal token bug (neither app implements the staff magic-link portal) and the float money comparison bug (neither app has an invoice payment form). Mobile already types `Order.status` loosely, so no exhaustiveness fixes were needed. Money fields typed `number` actually arrive as strings from Postgres NUMERIC on web and mobile; no type migration was done in this batch.

---

## 2026-11-10 — Audit batch F: account linking, role matrix, SSRF, OAuth redirect, 5xx bodies (mobile updated for dispute resolution; auth verified)

**Mobile impact:** `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS) were both inspected. One identical file changed in each repo: `src/features/disputes/DisputeDetailScreen.tsx`. `npx tsc --noEmit` passes in both. Nothing committed in either repo.

**RBAC (S7):** `POST /api/disputes/:id/resolve` with `credit_note` or `refund` now requires `INVOICES_MANAGE` (Owner, Accountant) instead of `FULFILLMENT_MANAGE`; `replacement` and `no_action` still use `FULFILLMENT_MANAGE`. Both mobile apps now show the "Credit note" and "Refund" resolution chips only when `can('INVOICES_MANAGE')`, and default the picker to `replacement` otherwise, so a fulfillment-only supplier user no longer gets a form that the API rejects with 403. The Promotions Manager role lost `ORDERS_MANAGE` (it keeps `ORDERS_VIEW` and `CATALOG_VIEW`). Both apps already derive order accept/decline/cancel gating (`can('ORDERS_MANAGE')`, `usePermissions`) from the permission list the API returns, so no mobile change is needed there. Existing tenants pick up the matrix change when `ensureTenantSystemRoles` next runs; `pnpm --filter api roles:sync` forces it for all tenants.

**Auth (S6):** the Bearer path now applies the web `/auth/callback` unverified-email gate. With `AUTH_EMAIL_OTP_ENABLED=true`, an access token without `email_verified=true` gets 403 `EMAIL_NOT_VERIFIED` (the mobile `email` scope already makes Keycloak put `email_verified` in the access token; `src/features/auth/keycloakAuth.ts` requests `openid profile email offline_access`, identical in both repos). A first Bearer login whose email matches an existing account with a different real Keycloak `sub` is refused with 403 `ACCOUNT_LINK_CONFLICT`, and email linking now needs `email_verified === true`. The shared API client already surfaces 403 `error.message` to the user (`src/services/api/client.ts`), so no new handler was added.

**Other API-only changes (no client contract change):** `X-Requested-With: Supplify` is now required on consumer-shop cookie writes under `/api/public/consumer/*` (both mobile clients already send it on every non-GET); 5xx JSON bodies outside local dev now carry the generic message `Internal server error` with no `details` (neither app reads `details` from 5xx responses); guest checkout has a 20/hour/IP cap and per-recipient notification caps; the SSRF guard, OAuth `redirect_uri` allowlist, e2e secret compare, consumer-auth secret fallback, driver-link membership check, receiving ownership order and chat read-receipt guard are server-side only.

---

## 2026-11-10 — Checkout rejects when a promotion runs out mid-order (mobile checked, no code change needed)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). `POST /api/orders` now answers `409` with `error.name` `PROMOTION_NO_LONGER_AVAILABLE` and a readable `error.message` when a promotion that qualified for the order lost the atomic usage claim (another checkout took the last redemption) instead of placing the order without the discount. Both apps' `CartScreen` catch `ApiError` (built from `json.error.message` in `services/api/client.ts`) and show `error.message` in the "Checkout failed" alert, so the reason reaches the user with no change; web `CartPage` already toasts `error.data.error.message`. No order is created (the API rolls the transaction back), so the cart stays intact for a retry. Scheduled quick-list and consumer orders do not apply promotions, so they are unaffected.

## 2026-11-10 — Audit batch D2: stock accounting, promotions, loyalty refunds, amendments, scheduled-order timezone (mobile skipped, no client contract change)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). Checked by grep in both repos: neither app creates amendments (they only `GET /api/orders/:id/amendments` and render `requestedQuantity` / `unitPrice`, both still returned; `unitPrice` is now `null` for new items), neither computes an order total (they display the server's `total_amount`), neither special-cases 400 vs 409 on `PATCH /api/orders/:id` (the shared client handles 401/402/403 only; the one 409 check is the public-shop checkout and is unaffected), and no permission key, feature key, notification payload or env var changed. No mobile files were touched, so `tsc` was not needed.

**Stock (API):** returning dispatched warehouse stock (cancel or failed delivery) now raises `quantity_available` together with `quantity_on_hand`. A redelivery after a failed delivery re-opens the failed warehouse legs (fresh `pending` leg, failed leg `superseded`) and reserves stock again, so the stock leaves the warehouse when the order goes out for delivery the second time; an insufficient-stock redelivery returns 400. Legacy (non-warehouse) suppliers now consume the placement reservation (`reserved_qty`) when an order first ships, idempotently (`customer_order.legacy_stock_committed_at`, migration `0229`); a cancel after that point restores `available_qty` only. Scheduled quick-list orders and amendment re-reserves now reserve like normal placements. Cancel restore sums duplicate product lines.

**Promotions and loyalty (API):** a promotion no longer drops `QUOTE_PRICE` lines from the order total (`total = full subtotal - discount`; discount still computed on eligible lines). `usage_limit` / `stock_quantity` are enforced with one atomic UPDATE; when the last redemption is taken concurrently the order is placed without the promotion. The `deal_redemptions_per_day` meter now rolls back with the order. Cancelling a non-draft order refunds redeemed loyalty points (compensating `REVERSAL` ledger row) and decrements `promotions.usage_count` (idempotent, `promotion_usages.released_at`, migration `0229`). Mobile already shows `total_amount` and loyalty balance from the server, so both just reflect the corrected values.

**Amendments (API):** `requestedQuantity` / `originalQuantity` must be positive (400 otherwise; removal is the `item_removal` type), `unitPrice` is ignored and never used for pricing, a substitute product must belong to the order's supplier, and an amendment recalculates the total with the loyalty discount and delivery fee preserved.

**Scheduled orders (API):** due time, execution date and next run date are evaluated in the restaurant's timezone (`restaurant.timezone`, platform default fallback) instead of UTC. No request or response shape changed.

**Order update (API):** a concurrent state change on `PATCH /api/orders/:id` now returns 409 `ORDER_STATE_CHANGED` instead of 400. Neither mobile app distinguishes the two; both show the server message.

---

## 2026-11-10 — Audit batch D1: invoice, credit note and dispute money fixes (mobile skipped, no client contract change)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). No request shape, permission key, feature key or notification payload changed. Checked by grep in both repos: the dispute resolve screens send the same body (`resolutionType`, `creditNoteAmount`, `refundAmount`, `refundReference`) and only display `creditNotes` read-only; neither app voids invoices or calls `/api/payments` (web only: `finance.ts`, `InvoicesPage`). No mobile files changed, so `tsc` was not needed.

**Disputes:** a `refund` resolution now writes its credit note already consumed (`APPLIED`, `remaining_amount 0`) and no longer applies it to the invoice, so a refund can no longer be paid twice. Credit and refund resolutions are capped at the supplier/invoice total minus non-void credits already issued for the order or invoice, under an order row lock. A resolve that exceeds the remainder returns 400 `ValidationError` with the remaining amount in the message (the mobile screens show server messages as they are). The resolve response's `invoiceAdjustment.status` is `refunded_externally` for refunds; no client reads that field.

**Invoices:** voided invoices no longer block a corrected invoice for the same order, or get reused by receiving (migration `0228` makes `uq_invoice_order_supplier` ignore `VOID`). `PATCH /api/invoices/:id` with `VOID` returns 409 `ConflictError` when the invoice has completed payments or applied credit notes (it now also maps `ValidationError` to 400 instead of 500). Receiving rewrites an unpaid prior manual invoice to the accepted quantities; for a paid one it records the over-billed difference as the auto-dispute's `disputed_amount`. Loyalty points redeemed at checkout now reduce the invoice. `/api/payments` is gated by `finance_invoices` like `/api/invoices`. The overdue job always sets `OVERDUE` and only skips the notification for locked tenants. Payment plus credit is compared in 2dp in `restaurant-finance`.

---

## 2026-11-10 — Audit batch C: contact_email ownership, socket tenant rooms, CSRF on cookie writes (mobile verified, no change needed)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). Both repos were inspected; no mobile files changed, so `tsc` was not needed.

**Sockets:** both apps connect Socket.IO with an `extraHeaders.Cookie` built from the Bearer access token, refresh token and `active_tenant_token` (`src/services/chatSocket.ts`, identical in both repos) and never send a tenant id. That path is unchanged: the server still resolves the tenant from the active-branch token or the user's workspace assignment, but now requires `userCanAccessTenant` for either, and the `contact_email` lookup is gone. Members still join their `restaurant_<id>` / `supplier_<id>` room.

**CSRF:** `/auth/*` and `/api/public/*` writes are now CSRF-checked when they carry the web session cookie (`access_token` / `refresh_token`). Mobile uses Bearer (valid Bearer skips the check) and `POST /auth/mobile/refresh` (explicitly exempt, token in the body). Neither app calls `/api/public/invitations/*` or the cookie-based `/auth` writes (`/auth/refresh`, `/auth/legal-acceptance`, `/auth/me/locale`, `/auth/admin-preferences`); the only `/auth` write is `POST /auth/logout` with Bearer.

**contact_email:** branch-account-link invite acceptance, linked child account access and branch parent resolution now require a verified owner (system Owner role; legacy memberless tenants keep the contact-email bootstrap). `PATCH /api/suppliers/:id` and `PATCH /api/restaurants/:id` return 403 when a non-owner changes `contactEmail`. Neither app edits `contact_email` or accepts link invitations; `/api/branches` and `/api/branches/switch` response shapes are unchanged (only stricter for hijacked access).

---

## 2026-11-10 — Audit batch B: data-integrity fixes (mobile skipped, no client contract change)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). All changes are server-side transaction and job behavior; no request or response shape, permission key, feature key or notification payload changed, so no mobile files were touched and `tsc` was not needed.

**Orders:** cancelling a `DRAFT` order via `PATCH /api/orders/:id` no longer calls the stock release path. Stock is only reserved when an order is placed, so the old behavior added inventory that never existed. `PLACED` (and later) cancellations release stock as before.

**Draft placement:** placing a draft order through `PATCH /api/orders/:id` (DRAFT to PLACED) now reserves stock like a direct place and can fail with a 400 `VALIDATION_ERROR` (insufficient stock); the order then stays DRAFT. Neither mobile app places drafts via PATCH (the cart creates orders with `POST /api/orders`, `status: 'PLACED'`), so no mobile change is needed.

**Transactions:** added `withSavepoint(client, fn)` in `apps/api/src/lib/db.js`. Best-effort steps inside a transaction (auto-invoice and loyalty earn on receiving, consumer loyalty earn on delivery, each scheduled quick list, per-row menu/inventory/image imports, invoice-number sequence, referral sponsorship link on registration) now roll back to a savepoint on failure instead of poisoning the outer transaction, which Postgres would otherwise silently roll back at COMMIT while the API reported success.

**Billing:** a FAILED renewal charge is now retried by `subscription-billing.job.js` once per 24h (up to 7 attempts, inside the 7-day grace window) using a fresh gateway idempotency key per attempt. A renewal payment stuck in PROCESSING for 30+ minutes is never re-charged automatically; the job logs an error with the subscription and payment ids for manual reconciliation.

---

## 2026-11-10 — Audit batch A: billing gateway lockdown + owner role-name hardening (mobile skipped, no client contract change)

**Mobile impact:** None for `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS). Neither app sends `provider` to `/api/billing/*`, sponsorship or promotion endpoints, and neither creates or renames tenant roles. Checked by grep in both repos; no mobile files changed, so `tsc` was not needed.

**Billing:** tenants can no longer send `provider` on `POST /api/billing/payment-methods`, `/checkout`, `/pay-now` or the supplier sponsorship pay/retry routes (Zod strips it). The server picks the gateway from `BILLING_GATEWAY`, and a stored payment method can only be charged by the gateway that tokenized it. The `manual` gateway settles charges only while it is the configured gateway (pilot mode). Once another gateway is configured, a method stored under `manual` returns `requires_admin_confirmation`, so checkout fails with 402 and the plan is not activated. Prod startup now requires an explicit `BILLING_GATEWAY` when `PAYMENTS_MODE=live`.

**RBAC:** `RESTAURANT_OWNER` and `SUPPLIER_OWNER` are now reserved role names on role create and rename (case-insensitive, trimmed; returns 400). Owner names only grant the owner bypass when they come from system roles: `getRolesForUser` relabels a non-system role with an owner name as `Custom: <name>`, and `userHasOwnerRole` requires `is_system`. Assigning any owner-named role requires an Owner. The owner-name list in mobile `usePermissions.ts` is unchanged and still correct.

---

## 2026-10-23 — Mobile look-and-feel pass: type scale, radii, depth (implemented)

**Mobile impact:** Implemented in both `supplify-mobile` (Android) and `supplify-mobile-ios` (iOS) with identical `src/` changes. Visual only: no API, auth, RBAC, type or env changes.

**What changed:** theme tokens (`src/theme/index.ts`): larger type scale (body 15, captions 12.5, overline 12), larger radii (sm 10 / md 12 / lg 16 / xl 20), new `shadow.card`. `textFaint` darkened to `#66758C` to clear 4.5:1 on white. Shared components (`ui/index.tsx`, `ui/v2.tsx`, `HomeChrome.tsx`): 50px buttons with press-scale feedback, shadowed rounded cards and quick-action tiles, brand-tinted avatars, larger badges/pills (11.5–12px), a status dot replaces the 3px side stripe on attention rows, icon-in-circle empty/error states, circular notification button with red count badge. Tab bar: larger labels and icons, soft top shadow. Section headers are now `h2` titles instead of tiny uppercase overlines.

---

## 2026-10-22 — Legacy order completion cannot overwrite a cancel

**Mobile impact:** None. Android and iOS already send `DELIVERED` through the locked order update path. No request or response fields changed.

**Server:** `PATCH /api/orders/:id` with legacy `status: COMPLETED` now locks the order, re-checks that it is still `SHIPPED`, and updates only that status. A concurrent cancel commits first and the completion returns 400 instead of rewriting the order to `DELIVERED` after stock was released. Warehouse release and dispatch stock updates lock assignment rows. First-time warehouse stock seeding inserts with `ON CONFLICT DO NOTHING` so a second checkout cannot copy a stale legacy quantity over a reservation that already landed.

---

## 2026-10-01 — Public shop / consumer account UX (admin feature flag)

**Mobile impact:** Both Expo apps + API. New public contract + platform feature key.

**Problem:** Login “Browse public catalogs” opened guest Discover with “Recent guest orders / Create account / No suppliers found”, which looks broken when no suppliers have public sales enabled and confuses B2B users.

**Fix:**

- Platform admin feature key `mobile_public_shop` (migration `0226`, default **off**). Toggle in Admin → Features (global on/off). Not a tenant plan key.
- Unauthenticated `GET /api/public/features` returns `{ mobile_public_shop: boolean }`.
- Mobile Login / CONSUMER Discover / guest CTAs read that flag (fail-closed). Removed `EXPO_PUBLIC_PUBLIC_SHOP_ENABLED`.
- When off: Login is B2B sign-in only; CONSUMER sees “Shopping is not available” + Account.
- When on: guest CTAs stay guest-only; Discovery empty/error copy explains public-sales enablement; `ConsumerAccountScreen` hardened (prefill, errors, address validation).

Enable via Admin → Features → `mobile_public_shop` → On (after migrate). No app rebuild required for the toggle.

---

## 2026-09-30 — Screen back affordance + receiving report create hardening

**Mobile impact:** Both Expo apps + API.

- `Screen` shows a back chevron when the route can go back and the native stack header is hidden (avoids double backs). Public guest browse and Receive use it.
- Receive UI aligned with API: requires `RECEIVING_MANAGE`; surfaces server `details` on failure; navigates back on success.
- API `POST /api/receiving/receive`: resolve `supplier_id` from order, skip inventory when `product_id` missing, keep receive successful if auto-invoice/loyalty/forecast side-effects fail, move forecast dirty mark outside the txn.

---

## 2026-09-30 — Cold-start Login + supplier account switcher

**Mobile impact:** Both Expo apps.

- Unauthenticated cold start now opens **Supplify Login**, not public Discover / guest shop. Guest catalog browse is optional via Login → “Browse public catalogs”.
- Supplier (and restaurant) **Switch account / branch** exposed in More → Workspace, and via home header title (chevron). Previously switcher was restaurant-only in More.
- Orders lists (restaurant + supplier) and supplier home rows moved to dense `V2OrderRow`.

No API/permission key changes.

---

## 2026-09-30 — Mobile V2 restaurant UI restyle (implemented)

**Mobile impact:** Presentation-only restyle in both Expo apps. No API, permission, entitlement, pricing, cart-validation, order-state, receiving, or dispute-gate changes.

Implemented per `SUPPLIFY_MOBILE_V2_RESTYLE_SPEC.md`:

1. V2 theme tokens (Supplify green `#0F766E`) + denser type/shadows + solid brand filter chips
2. Shared primitives in `src/components/ui/v2.tsx` (`V2ProductRow`, `V2SupplierRow`, `V2OrderRow`, `V2QuantityControl`, `V2StickyCheckoutBar`, `V2QuickActionTile`, etc.)
3. Screens restyled (Catalog benchmark → Suppliers → Cart → Order Details → Home) + tab bar polish
4. Explicit OMIT retained: approvals, weekly spend forecast, unified/barcode search, Marketplace tab, taxonomy chips, fabricated timelines/cutoffs, Preferred/compliance badges, persisted cart

**Parity:** Same files applied to `supplify-mobile` and `supplify-mobile-ios`. `npx tsc --noEmit` passed on both.

---

## 2026-09-30 — Mobile V2 restyle specification (docs only)

**Mobile impact:** Spec authored first; implementation landed in the entry above.

Figma (`DYoom98NpoZ6VOMi2xMkPj`) treated as visual reference. Capability matrix + screen-by-screen restyle contract written for Restaurant Home, Suppliers, Catalog, Cart, Order Details. Spec lives at:

- `C:/myProjects/supplify-mobile/docs/SUPPLIFY_MOBILE_V2_RESTYLE_SPEC.md`
- `C:/myProjects/supplify-mobile-ios/docs/SUPPLIFY_MOBILE_V2_RESTYLE_SPEC.md`

No APIs, permissions, entitlements, or business-logic changes in the spec itself.

---

## 2026-09-30 — Audit MEDIUM/LOW fixes M5/M10–M12/L1–L8/H13

**Mobile impact:** All changes are either web-UI-only, API-internal correctness patches,
or server-side gate additions with no client contract change. No new endpoints, no changed
response shapes visible to mobile, no new permission/feature keys, no new env vars.

Summary of changes:

- **M5** `0004_restaurant_inventory.sql` — Added clarifying comment: inventory is tenant-wide, not per-branch.
- **M10** `WarehouseFulfillmentSettings.tsx` — Aligned `canManageFulfillment` from `SETTINGS_MANAGE` → `WAREHOUSES_MANAGE` (web UI only).
- **M11** `OrderInvoiceTab.tsx` — Description now based on invoice presence, not order status (web UI only).
- **M12** `orders/detail.js` + `OrderDetailPage.tsx` — Ship/Deliver gated on `has_driver_assignment`, `has_pod`, and `pod_required` from order detail. Deliver only requires POD when `pod_required` is true. Mobile types updated in both repos.
- **L1** `orders.helpers.js` — Hard-deprecation comment on `createInvoiceFromOrder`; no behaviour change.
- **L2** `warehouseInventory.js`, `orders/update.js` — Comments on dead `REJECTED`/`FULFILLING`/`CONFIRMED` status references; no behaviour change.
- **L3** `warehouseRouting.js` — Deleted dead `assignWarehousesToOrderLegacy`; no callers.
- **L4** `order-status-transitions.js` — Added `DRAFT → PLACED` and `DRAFT → CANCELLED` transitions so DRAFT orders can be placed/cancelled without a 400.
- **L5** `object-download-auth.js` — Signed URL TTL shortened from 24 h → 1 h.
- **L6** `inventory.routes.js` — `inventoryManagementGate` added to `GET /alerts` and `PATCH /alerts/:id/acknowledge`.
- **L7** `consumer-order.service.js` + `consumer/orders.routes.js` — `createConsumerOrder` returns `isNew` flag; `emitConsumerOrderNew` gated on `isNew !== false`.
- **L8** `supplier-org.js` — `getOrgRolePermissions`: deny when `branchScope === 'assigned'` even when `supplierId` is absent (previously leaked permissions through on missing supplierId).
- **H13** `docs/features/receiving.md` — Added one-report-final note and UI hint.

**Mobile action required for M12 only:** Order detail returns `has_driver_assignment`, `has_pod`, and `pod_required`. Gate Ship on driver assignment (non-pickup); gate Deliver on driver assignment and, when `pod_required`, on `has_pod`. Types already ported to both mobile repos.

---

## 2026-09-30 — Audit CRITICAL fixes C1–C4 (+ receiving/invoice lifecycle)

**Mobile impact:** C1–C3 are API-internal (billing, receiving/invoice, POD on supplier Mark Delivered). No mobile app changes required for those.

**C4 (consumer public track) — response hardened:** `POST /api/public/consumer/:slug/orders/track` no longer returns `receipt_token`, guest email/phone, or other PII; order numbers for new orders are non-sequential; track/create are rate-limited. Mobile consumer track UIs (if any) must not rely on `receipt_token` from track — use the create response or receipt URL. Android/iOS: verify track consumers; no ERP B2B mobile contract change.

Summary:

- **C1** `plans.js` / `billing-service.js` + migration `0225_cancel_spurious_free_over_past_due.sql` — never mint Free ACTIVE over `PAST_DUE`/`SUSPENDED`; billing prefers commercial rows.
- **C2/H1** `invoice.service.js` / `receiving.routes.js` / `disputes.service.js` — reuse existing invoice on receive; keep `INVOICED`; gate manual invoice to post-delivery; distinct conflict errors.
- **C3** `orders/update.js` / `orders.helpers.js` — enforce POD on Mark Delivered; complete `driver_assignments` to `delivered`.
- **C4** `consumer-order.service.js` / `consumer/orders.routes.js` — non-enumerable order numbers, rate limits, projected track payload.
- **H13** Documented one-report/one-invoice policy in `docs/features/receiving.md` (no multi-receive redesign).

---

## 2026-09-30 — Audit bug fixes H4/H8/H9/H10/H11/H12 (API-only, no client contract change)

**Mobile not affected.** All fixes are server-side correctness patches — no new or changed
endpoints, no changed request/response payload shapes visible to mobile clients, no new
permission or feature keys, no new env vars.

Summary of changes:

- **H4** `driver-fulfillment.service.js` (`assignDriverToOrder`) — Block driver assignment on
  `RECEIVED_PARTIAL`, `RECEIVED_WITH_DISPUTE` in addition to existing post-delivery statuses.
  Auto-promote only `ACKNOWLEDGED → PROCESSING` (removed `PLACED` from the auto-promote condition
  so the `PLACED → ACKNOWLEDGED` step is not skipped).
- **H8** `branch-invitations.js` / `supplier-org.js` — Map invite role to least-privilege org role:
  `Driver` and `Viewer` branch invitees now receive `Org Viewer` instead of `Regional Manager`.
  `ensureOrgAccessForBranchStaff` backfill applies the same mapping based on the stored branch role.
- **H9** `order-amendments.service.js` — `quantity_change` amendments now keep the original
  `unit_price` from the database and only call `resolveAmendmentUnitPrice` when the amendment
  item carries `reprice: true`. Prevents silent repricing on pure quantity changes.
- **H10** `resolve-product-price.service.js` — Batch price resolver now surfaces `minOrderQuantity`,
  `contractPriceAtMoq`, and `contractCurrencyAtMoq` when a contract exists but the requested
  quantity is below MOQ. The catalog-display enricher passes these fields through. No contract
  price is claimed at qty < MOQ.
- **H11** `orders.calendar.routes.js` — Moved `INVOICED`, `RECEIVED_PARTIAL`, and
  `RECEIVED_WITH_DISPUTE` from the pending bucket to the completed bucket. Removed dead `CONFIRMED`
  from the pending set.
- **H12** `route-permissions.js` / `supplier-org.js` — `orgStructureGuard` now allows
  `PATCH /branches/:id` for users with `SETTINGS_EDIT` (in addition to `SETTINGS_MANAGE`). Added
  `SETTINGS_EDIT` to `Org Manager` and `Regional Manager` org role permission sets so those roles
  can update branch details without requiring the create/billing-level `SETTINGS_MANAGE`.

---

## 2026-09-30 — Audit bug fixes H2/H3/H5/H6/H7 (API-only, no client contract change)

**Mobile not affected.** All five fixes are internal API correctness fixes — no new or changed endpoints,
no changed request/response shapes, no new permission/feature keys, no new env vars.

Summary of changes (server-side only):

- **H2** `restaurant-order-create.service.js` — Pass `reserveLegacy: true` when calling
  `reserveStockForPlacedOrder` for restaurant-placed orders in legacy inventory mode. Ensures
  `reserved_qty` is incremented on place so the cancel path's `reserved_qty` decrement is symmetric.
- **H3** `warehouseInventory.js` (`reassignOrderWarehouseAssignment`) — Use the same
  `lineItemsForAssignment` result for both the release and the `reserveWarehouseStockBatch` reserve
  call. Prevents double-reserving lines that belong to a different assignment leg.
- **H5** `delivery-rollover.service.js` — Removed `picked_up` and `out_for_delivery` from
  `ROLLOVER_ELIGIBLE_ASSIGNMENT_STATUSES` (they are in-progress states and should not be rolled over).
  Changed `detachOrderFromPriorRoutes` to detach only from `PLANNED` routes, not `IN_PROGRESS` ones.
- **H6** `lib/dispute-replacement-order.js` + `disputes.service.js` — Replacement order items now
  carry `unit_price = originalUnitPrice` and `line_total = originalUnitPrice * quantity` (was `0`).
  Order `total_amount` is computed from actual line totals. Supplier is notified of `PLACED` via
  `notifyOrderStatusChange` after the transaction commits.
- **H7** `warehouseRouting.js` (`loadCanonicalRoutingContext`) — Unzoned warehouses now fail-closed
  when any sibling warehouse in the tenant has delivery zones AND the destination carries routing
  signals. Unzoned warehouses remain eligible only when no zones exist tenant-wide or when the
  destination has no postal/GPS signal.

---

## 2026-09-30 — Audit bug fixes M1–M18 (API-only, no client contract change)

**Mobile not affected.** All changes are internal API correctness fixes with no new endpoints, no changed
request/response shapes, no new permission keys, no new feature flags, and no new env vars. Clients
(web, mobile) call the same endpoints and receive the same payloads.

Summary of changes (server-side only):

- **M1** `driver-fulfillment.service.js` — emit `notifyOrderStatusChange(SHIPPED)` when `out_for_delivery` promotes order.
- **M2** `orders/update.js` — re-check active driver assignment inside `FOR UPDATE` lock (TOCTOU fix).
- **M3** `warehouses.routes.js` PATCH inventory — validate non-negative quantities; `available+reserved ≤ on_hand`.
- **M4** `receiving.routes.js` — `SELECT ... FOR UPDATE` on inventory rows before updating.
- **M5** (comment only) — noted `restaurant_inventory` UNIQUE(restaurant_id, product_id) constraint.
- **M6** `billingAccess.js` — fail closed (402) when tenant exists but subscription row is missing.
- **M7** `invoice-overdue.job.js` — atomic mark+notify; resolve org billing tenant for subscription checks.
- **M9** `payments.routes.js` — mutation guard accepts `PAYMENTS_MANAGE` in addition to `INVOICES_*`.
- **M13** `consumer/orders.routes.js` — rate-limit public consumer order create (Idempotency-Key store deferred; not required).
- **M14** `consumer-reviews.routes.js` — require consumer session or `receipt_token` on public review POST.
- **M15** `billing-service.js` — invalidate feature-flag cache on plan activation / paid subscription.
- **M16** `route-permissions.js` — `ordersRouterMutationGuard` PATCH no longer allows `ORDERS_CREATE`.
- **M17** `fulfillment/board.js` — replace correlated `item_count` subquery with pre-aggregate join.
- **M18** (already handled in current file) — ValidationError and ConflictError in receiving route are already mapped distinctly.

- **API:** Self-service account deletion (`GET /api/account/deletion-status`, `DELETE /api/account`, ownership transfer, explicit org close). Org OWNER must transfer ownership or close the organization before personal deletion; personal deletion never implicitly closes the business. PII anonymized; orders/invoices/audit retained.
- **Web:** `/account/delete` initiates deletion after sign-in (Play external deletion URL). Settings link + privacy policy retention section updated. AASA + `assetlinks.json` stubs under `apps/web/static/.well-known/` (owner must fill Team ID / signing certs).
- **Mobile (Android + iOS):** Delete account screens for restaurant/supplier/driver/consumer; Privacy/Terms links on Login/Pending/Settings/checkout; Featured Placement purchase + raw card UI removed (web handoff only); location/FGS/photo-library/Face ID declarations tightened to match foreground/camera-only usage.
- **Docs:** `docs/mobile/STORE_READINESS_AUDIT.md`, `docs/mobile/STORE_SUBMISSION_PACKET.md`.

## 2026-09-26 — Driver can optimize their own route and finish proof when the scanner is down

- **API:** `POST /api/fulfillment/routes/:id/optimize` now accepts `DRIVER_DELIVERIES_MANAGE`. The driver is scoped to their linked driver id, so they can reorder only their own route. Warehouse staff still use `FULFILLMENT_MANAGE`. Drivers are not granted `FULFILLMENT_VIEW`.
- **API:** A proof photo whose bytes match JPEG, PNG, WebP, or PDF is stored when ClamAV cannot be reached. The scan status is `scan_unavailable`, which proof submission accepts. Infected files and files that fail the magic-byte check are still rejected.
- **Mobile (Android + iOS):** Proof upload sends the captured file as a raw PUT through `expo-file-system` instead of a Blob body. The installed app needs a new build before this client change is on the device. The scanner fallback is server-side and applies to the current app after the API deploy.
- **ERP web:** No client change. Web uploads already send raw bytes and will use the same scanner fallback.

---

## 2026-09-26 — Dispatch board updates as soon as a driver is assigned

- **API:** Assigning a driver already cleared `fulfillment:dispatch:v1:…`, while the board reads `fulfillment:dispatch:v2:…`. The Assigned column stayed on the previous snapshot for up to 45 seconds, and a second assign reported that every warehouse leg was already assigned. Invalidation now uses the same versioned key as the board.
- **Mobile:** Skipped — no client contract change. Android and iOS dispatch screens already refetch after assign; they were waiting on this server cache.
- **ERP web:** No client change. The dispatch board refetch now sees the new assignment immediately.

---

## 2026-09-26 — Manual QA checklist covers web ERP + both mobile apps

- **Docs:** `docs/qa/regression-checklist.md` retitled for full-system QA; added **Part 13** (Android + iOS test matrix) and **Part 14** (web ↔ mobile parity spot checks). Printable PDF via `pnpm docs:qa:pdf` → `docs/qa/output/Supplify-Manual-QA-Checklist.pdf`.
- **Mobile:** No API/RBAC/type change — QA procedure only. Existing `supplify-mobile/docs/mobile/MOBILE_QA_CHECKLIST.md` remains the mobile-repo release gate; ERP checklist is the handoff doc for QA covering the whole stack.
- **ERP web:** Checklist references updated migration count (`0222`) and legal pack `2026-09-12`.

---

## 2026-09-26 — Order detail no longer crashes on open

- **Mobile (Android + iOS):** `GET /api/orders/:id` returns `{ order }`. `useOrder` now unwraps that payload before screens read `id`, `status`, and `items`. Opening an order from Home, Orders, supplier order detail, receiving, or dispute creation was crashing because the screen called methods on the wrapper. Failed loads show an error state instead of spinning forever.
- **ERP web:** Skipped — web already reads `data.order`. No API change.
- **Verification:** `npx jest src/services/api/queries/orders.test.ts` and `npx tsc --noEmit` in both mobile repos.

---

## 2026-09-26 — Mobile UI/UX polish pass (native only)

- **Mobile (Android + iOS):** Senior polish on the operational redesign. Restored the branded Keycloak sign-in screen (structure from before the first redesign; auth flow unchanged). Tightened Home/Orders/Suppliers/Messages/Driver rows, compacted Best Prices into a horizontal strip, and regrouped More into Today + Tools hubs so every previous destination stays reachable. No API, RBAC, entitlement, or workflow changes.
- **ERP web:** Skipped — web UI unchanged.
- **Verification:** `npx tsc --noEmit` in both `C:/myProjects/supplify-mobile` and `C:/myProjects/supplify-mobile-ios`.

---

## 2026-09-26 — Mobile UI/UX revamp (native only)

- **Mobile (Android + iOS):** Operational UI redesign — shared design system, persona-specific tabs and task-focused home screens (Restaurant, Supplier, Driver). All existing features remain reachable via tabs, stacks, and More. No API, RBAC, entitlement, or workflow changes.
- **ERP web:** Skipped — web UI unchanged.
- **Verification:** `npx tsc --noEmit` in both `C:/myProjects/supplify-mobile` and `C:/myProjects/supplify-mobile-ios`.

---

## 2026-09-26 — API Docker image includes legal-pack-version.json

- **API:** Runner stage copies repo-root `legal-pack-version.json` into the image so `legal-documents.js` can load it (fixes Railway dev API crash loop ENOENT).
- **Mobile:** Skipped — no client change.

---

## 2026-09-26 — Legal copy refresh without pack bump

- **Web + API:** Static legal markdown updated (consumer guest ordering, staff portal, plan naming, GPS, AI assistant). **`legal-pack-version.json` stays `2026-09-12`** so registration and login are not broken by a web/API version mismatch or a forced mass re-acceptance before coordinated deploy. Web and API both import the same JSON file; `legal-pack-version-sync.test.js` guards drift.
- **Web:** Public consumer checkout shows a short privacy notice (`ConsumerGuestPrivacyNotice`) linking to Supplify Terms and Privacy Policy.
- **Mobile:** Skipped — hosted legal URLs only; `GET /auth/me` `legalStatus.currentPackVersion` unchanged until the JSON is bumped deliberately.

---

## 2026-09-25 — Admin org context follows impersonation (server + web)

- **API:** Platform ADMIN `/api/org` and `/api/restaurant-org` bind organization from the impersonated supplier/restaurant, not leftover personal org membership. Unscoped ADMIN cannot bind a leftover personal tenant from `active_tenant_token` (REST or sockets). Assistant restaurant org tools use the current restaurant’s `organization_id`.
- **Web:** Warehouse list queries skip without `WAREHOUSES_VIEW` (pick lists, warehouse/zones settings, order transfer picker). Catalog Adjust Stock is shown only with `INVENTORY_EDIT`.
- **Mobile:** Skipped — native apps do not mount org admin impersonation or these warehouse/catalog settings tabs.

---

## 2026-09-25 — Profile save buttons match SETTINGS_EDIT (web-only)

- **Web:** Restaurant onboarding profile save, supplier profile save, and supplier contacts save are disabled without `SETTINGS_EDIT` (same as the PATCH APIs).
- **Mobile:** Skipped — native apps do not mount these web settings tabs.

---

## 2026-09-25 — Checkout delivery-location GET and warehouse UI permission match (web + API)

- **API:** `GET /api/restaurants/me/delivery-locations` accepts `SETTINGS_VIEW`, `ORDERS_VIEW`, or `ORDERS_CREATE` so Purchaser checkout can list branch pins. PATCH remains `SETTINGS_EDIT`.
- **Web:** Inventory adjust/settings actions require `INVENTORY_EDIT`. Supplier settings delivery/drivers tabs and warehouse fulfillment simulate/toggle skip APIs the role cannot call.
- **Mobile:** Skipped for UI — Android/iOS cart already calls the same GET; Purchaser no longer 403s. Delivery-location save still needs `SETTINGS_EDIT` (unchanged).

---

## 2026-09-25 — Restaurant and supplier settings fields that did not save

- **API:** `PATCH /api/restaurants/:id` accepts `taxId`, `vatNumber`, and `deliveryInstructions`. `PATCH /api/suppliers/:id` accepts `legalName` and `tradeLicenseNo`. These map to columns that already existed.
- **Web:** Restaurant and supplier settings now send those values on save. Website and description inputs were removed because those columns do not exist. The legacy branch dialog no longer asks for delivery instructions that the linked-account create path does not store. Restaurant notification settings use the settings translations, and the reorder-cadence toggle is accepted by `PATCH /api/notifications/preferences` so it persists to `notify_reorder_cadence`.
- **Mobile:** Skipped — Android and iOS do not edit these profile fields. The new keys are optional on existing PATCH bodies.

---

## 2026-09-25 — Warehouse-mode inventory adjustments (server-only)

- **API:** Warehouse-mode product PATCH and IN/OUT adjustments apply to `warehouse_inventory` (default or named warehouse) and then mirror the aggregate into legacy `inventory`. A stale legacy row can no longer wipe warehouse stock. Order amendments require a restaurant or supplier tenant.
- **Mobile:** Skipped — same endpoints and payloads. Native inventory clients keep sending `warehouseId` optionally; insufficient stock at that warehouse now returns 400 instead of clamping another warehouse’s qty.

---

## 2026-09-25 — Command center, analytics, run sheet, and reports correctness

- **API:** Command-center “orders to prepare today” and the run sheet’s default date use the supplier last-order timezone. Run sheet access matches the web page (`ORDERS_MANAGE`, `FULFILLMENT_VIEW`, `INVOICES_VIEW`, or driver deliveries). Dashboard summary `v2` adds role metrics: orders today, open receivables, debtor and overdue counts, assigned and in-progress deliveries, 30-day spend, recent invoice spend, and billed-order count. Supplier fulfillment performance reports an overall completion rate instead of 0/100 per status.
- **Web:** Analytics KPI cards use those role metrics (finance balance, warehouse orders today, 30-day spend, assigned deliveries). The supplier order-status chart labels the residual bucket “Other”. Reports shows the full restaurant and supplier set, with receiving, waste, and invoice tabs gated by permission or feature, and product quantity reads `total_qty`. The run sheet date picker uses the local calendar day.
- **Mobile:** Skipped — Android and iOS do not call command center, run sheet, dashboard summary, or `/api/reports`. Extra summary fields are additive if a client appears later.

---

## 2026-09-25 — Restaurant price intelligence, invoices, contract prices, and reports

- **API:** Cheaper-buy options only quote a contract that applies at quantity 1 and a substitute price that is already in effect, and they are not dropped before a saving is known. Price-history totals use the full window, not the page. Contract dates are returned as calendar days. Checkout and scheduled orders price on the delivery date that will be stored. Quantity amendments reprice against that delivery date and update `pricing_source`. A payment cannot revive a void or draft invoice, an omitted cash amount still pays the remainder, and an explicit `0` does not invent a cash payment. Expense totals no longer multiply by the number of payments. Cash-on-delivery terms are due immediately. Report date filters use the calendar day, invoice aging is open balance as of the end date, supplier order volume includes line revenue, and supplier branch revenue respects the period and status filters. Migration `0220` keeps void invoices void and keeps past-due partial payments overdue.
- **Web:** Credit notes show `credit_amount`. Credit-only payment no longer sends the leftover cash amount. Invoice due dates use the calendar day. Supplier addresses render as text. Contract edits can clear a minimum, a start date, a discount, and notes. Scheduled contracts stay visible as scheduled and can be deactivated. Price-intelligence cards fail independently. Org overview analytics read the unwrapped report payload. Report presets use the local calendar day.
- **Mobile:** Skipped. Native clients do not mount price intelligence, contract-price management, org analytics, or the invoice payment dialog. Existing invoice and report list calls keep the same paths; supplier order volume adds `total_amount`, report rows include `currency` and are no longer summed across currencies, and contract date fields are still `YYYY-MM-DD`. Partial-receive invoices prorate promotions from accepted quantity at the ordered price. Manual invoices reject a zero total, keep tax-included prices from being taxed again, and use the order currency. Overdue notices quote the open balance and are stamped only after the notification is sent. Cheaper-buy suggestions skip a contract or substitute priced in a different currency from the latest order. Invoice outstanding, overdue, receivables, payables, and supplier statements stay split by currency. A statement opening balance is what was still owed before the start date, and an applied credit is not subtracted twice. A credit note or cash payment cannot pay an invoice in another currency. Price history does not average a currency change into a percentage move. Price alerts and cheaper buys show that currency. An order amendment does not apply a contract or substitute price from another currency. Supplier fulfillment reports leave out orders that are still waiting for approval. Catalog and price-comparison screens use the current unit price, and a bulk tier is not ranked against a unit price. Supplier invoice collection leaves out void and draft invoices. Invoice, due, and payment dates are calendar days (`YYYY-MM-DD`) on list, detail, payables, receivables, statements, and CSV. A credit payment requires a credit note. Invoice and contract amounts display in their own currency. Price-history summaries include that currency, and report money cells use the row currency. A contract end date defaults to the local calendar day. Restaurant and supplier reports use the tenant timezone for order windows and date buckets. Organization reports count each branch on that branch's own calendar day. Invoice overdue days, expense windows, and the overdue job use the restaurant's local calendar day. Credit notes offered on an invoice match that invoice's currency. Payables and receivables aging uses the restaurant or supplier local day. Contract lists treat a price as active or expired on that viewer's local day. Cheaper-buy contracts and invoice-anomaly windows use the restaurant's local day. A contract price with no delivery date is judged on that same local day. Report summary totals do not label a cost that has no currency as USD. Invoice overdue and statement totals are one amount per currency, and a missing currency is not shown as USD. Overdue badges follow the restaurant's day count. A price-intelligence amount with no currency stays a plain number. A new invoice uses the tax rate in effect on the supplier's local day. Payment lists return the payment date as a calendar day.

---

## 2026-09-25 — Supplier–restaurant fulfillment correctness

- **API:** A dispute invoice must belong to that order. Route creation locks the order and allocates the route number from the day's highest suffix. Driver-built routes follow `scheduled_delivery_date`. Driver delivery detail uses that driver's live stop and returns the order reference and requested time. Zone routing matches the rule's zone. Completing a pick wave packs only that list's warehouse leg. Warehouse assignment locks stock before choosing a location. A substitution amendment and its fulfillment issue commit together; notifications go out after that commit. Accepting an amendment supersedes the warehouse leg released for that change, so the replacement reservation is the one that can be delivered. Dispute lines must belong to the order, and credit amounts cannot exceed that supplier's total. An untied driver delivery cannot mark every warehouse leg delivered. Dispatch `has_pod` and the live route follow the driver assignment on that card. Adding an order to a route locks it so a concurrent route cannot take the same order. Planning that route does not take a warehouse leg another driver already holds, and it does not reset a leg this driver has already picked up. Removing a stop or cancelling a route releases only that route's driver, so another warehouse leg stays assigned. Retrying a failed delivery that was not tied to one warehouse leg replaces only the failed legs and leaves delivered lines reserved where they already succeeded. Postal-code zones match after spacing and case are normalized, and rings-format polygon holes stay outside the zone. Dispatch and route area labels use a zone only when the delivery destination is inside it, using the order snapshot, then the branch, then the restaurant. Branch zones use that same match. Delivery-status `hasPod` follows the driver leg named on the update. Restaurant confirmation leaves already-confirmed proofs unchanged. Route overview delivered-today counts skip an order that still has an open driver leg. Reassign locks the order and the driver leg before inserting the replacement. Receiving an order with an expiry date stores the order branch on the inventory lot. Opening a dispute locks the order so a second active dispute cannot be created, and each order item can appear only once. Replacement quantities for the same line are combined and capped at the ordered quantity. Warehouse transfer allows acknowledged and processing orders, and zone eligibility uses the delivery snapshot's nested address, then the branch, then the restaurant. An untied driver dispatch or failure with several open warehouse legs requires `warehouse_assignment_id` and does not commit or release every leg. A whole-order warehouse leg no longer commits or releases lines that already belong to their own warehouse assignment. Completing a route stop updates only that route's driver, and a route with no driver cannot change its stops. A stop leaving the warehouse moves only that driver's live tracking session. Mobile request fields are unchanged. Proof of delivery is one row per driver leg (migration `0219`); a retry updates that leg and cannot replace another leg's proof. The proof GET returns every leg in `proofs` and keeps `proof` as the latest; a driver account only sees that driver's proofs. Marking a leg delivered checks that leg's proof. Live tracking moves `current_stop_id` when a stop goes in transit. GPS pings attach to the caller's assignment and driver. Credit-note numbers take the next numeric suffix under a transaction lock. The exceptions list `openCount` is a full count of open rows, not the latest page. An open exception is kept per driver leg and warehouse, so a second failed delivery on the same order is still recorded. Going out for delivery commits stock for that warehouse leg only. A failed dispatched leg restores on-hand quantity, and an order whose every leg failed returns from `SHIPPED` to `PROCESSING`. Cancelling an order removes it from planned and in-progress routes and releases the driver. Accepting or rejecting an amendment closes the linked fulfillment issue. The shortage endpoint no longer opens a substitution amendment. Reschedule no longer writes `notes` twice. A dispute opened before receiving leaves the order `DELIVERED` until a receiving report exists; closing a dispute with no receipt returns it to `DELIVERED`, and accepted quantity (not rejected arrivals) decides partial vs full. Auto receiving disputes no longer set a credit amount for units the invoice already excluded, and credit notes use the order or invoice currency. Multi-warehouse driver assign fans out only when `assign_all_warehouse_legs` is true; otherwise the caller must send `warehouse_assignment_id`. Reassign drops stops only on the previous driver's route. Rescheduled legs stay unique (migration `0218`). Zone create and update store one coverage type and clear the other geometry; a postal zone needs codes and a radius zone needs a center. Native apps do not write warehouse zones. Reassign accepts a rescheduled driver leg, which the dispatch board already offers. Postal zones match a district prefix such as SW1 or E1, and they still require an exact numeric code. Retrying a whole-order warehouse failure does not reserve lines that already have their own live warehouse leg. Native retry requests are unchanged. Rollover removes incomplete stops only from routes dated before the new delivery day, so a route already planned for that day keeps the order. The rollover request is unchanged. Planning a route rejects a failed delivery attempt until it is retried. Native apps do not build routes from the dispatch board. Cancelling an order releases its route stops and live driver legs in that same transaction. The cancel request is unchanged. A signed-in driver's delivery detail returns that driver's assignment when an order has several legs. The detail response fields are unchanged. Polygon matching ignores leftover radius fields and respects holes. Route reads inside a transaction use the same connection.
- **Web:** Dispatch shows “Ready to dispatch” on the assigned column for rescheduled legs, and assign/reassign send the card’s warehouse and driver assignment ids.
- **Mobile:** Android and iOS assign and reassign send `warehouse_assignment_id` and, on reassign, `driver_assignment_id`. `DispatchOrderCard.assignment` includes `warehouse_assignment_id`. Native apps submit proof and do not read the proof list. The GET adds `proofs` beside the existing `proof` field. GPS, credit notes, and exception counts keep the same request fields; native clients already send `driver_assignment_id` on proof and location when they have it.

---

## 2026-09-25 — Hospitality guest orders, reservations, and shifts

- **API:** Cancelling a guest order returns redeemed rewards points and removes points earned on that order. A completed reservation cannot change status, and visit or no-show counts run only when the status changes. Assigned tables must seat the party and cannot already be booked at that time. A public booking outside the party-size range, or while the restaurant is closed, returns that reason. A zero deposit does not require acknowledgment. Staff reservation create will not confirm a party the free tables cannot seat, and will not book a time in the past. Auto-assignment uses one free table that fits before combining smaller tables. Public bookings and accepted waitlist offers keep the restaurant’s seating duration. A blackout date also blocks a new host booking. The same guest cannot hold two overlapping reservations, including a waitlist offer, and only a pending or confirmed booking can be moved online. Accepting a waitlist offer rechecks the live floor. The host booking form starts from the restaurant’s seating duration and shows the server’s reason when a booking is rejected. A staff shift whose end clock time is earlier than the start finishes the next day. The request fields are unchanged. The reservation board day, guest time slots, and guest ordering hours use the restaurant’s local timezone. A guest cannot cancel a seated booking. Clearing a dish photo removes it. An inactive or archived person cannot be scheduled, clocked in, or given time off. A cancelled booking does not receive a reminder. Guest rewards cannot be redeemed against a zero food bill, and a modifier 86'd before commit is rejected. An hourly rate of zero stays zero. An approved shift swap will not overlap another shift for the person covering it. Staff shifts must end after they start and cannot overlap another shift for the same person. Clock-out must be after clock-in, and payroll preview counts an open shift only up to now. Time off cannot end before it starts or overlap another open request. Guest checkout only prices this restaurant’s available menu for the selected branch, and an item 86’d before commit is rejected. Ticket numbers are issued one at a time from the highest number that day. A scheduled guest order must fall inside live ordering hours. Guest-order rewards preview earns on the bill after a redemption. A modifier group cannot require more choices than its maximum, and a line price cannot go below zero. Restoring a cancelled or no-show booking is refused when that table or the remaining seats are already taken, and restoring a no-show removes it from the guest count. Payroll hours use the restaurant’s local pay period, so a punch after local midnight stays on that day. Guest checkout shows the current menu price and blocks a dish that is no longer available. The order request still sends item ids, not prices. Takeaway and dine-in orders must meet the branch minimum, and a delivery zone uses the higher of the branch and zone minimums. A shift swap can be requested only by the person on that shift, and it can be decided only once. Approved time off blocks a shift, a clock-in, and a swap onto that person, and time off cannot be approved over an existing shift or a time punch on those days. A host booking with a free table stays pending when the room is already 90% full, and is waitlisted only when no table fits. A public booking and an accepted waitlist offer hold a free table instead of confirming with no table assigned. Moving a booking online holds a free table at the new time. The guest menu cart shows the current menu price, and a dish that left the menu is marked unavailable. The order request still sends item ids, not prices. Public availability now includes `depositRequired`, `depositAmount`, and `depositPercent`. A zero amount does not set `depositRequired`. A person can have only one open time punch (migration `0222`); a second clock-in returns the existing open-entry error. Guest fulfillment options include `timeZone`. Checkout treats the scheduled time as that restaurant clock. The order request still sends `scheduledFor` as an instant. Guest ticket numbers use the restaurant’s local day. Guest intelligence counts a completed visit only; a no-show is not a visit and does not make the guest a VIP. Cancelling a guest order removes only the earned points still on the account, and lifetime totals keep points already spent on another order. A delivered guest order cannot be cancelled.
- **Web:** Guest-order board labels follow delivery, takeaway, or dine-in, and open tickets can be cancelled.
- **Mobile:** Skipped. Stored guest-order statuses are unchanged, so native clients keep the same request fields. New failures use the existing error JSON (`INVALID_STATUS`, `SHIFT_CREATE_ERROR`, `SHIFT_UPDATE_ERROR`).

---

## 2026-09-25 — Order warehouse GET and inventory mutation tenant scope (server-only)

- **API:** `GET /api/orders/:id/warehouses` uses the same `assertOrderReadAccess` gate as order detail. Inventory settings PATCH and alert acknowledge require the supplier tenant (no unscoped admin or cross-supplier updates). Product inventory GET falls back to the catalog row when only warehouse stock exists.
- **Mobile:** Skipped — same endpoints and payloads. Native clients receive 403 instead of cross-tenant warehouse assignments or inventory mutations when the caller has no matching tenant.

---

## 2026-09-25 — Org branch impersonation and support-chat ADMIN_SUPPORT (server-only)

- **API:** `/api/org` and `/api/restaurant-org` reject unscoped admins (impersonation required). Org branch GET is scoped with `organization_id` (no `IS NULL` bypass). Socket chat no longer treats ADMIN as access to every conversation; support threads require `ADMIN_SUPPORT`. Duplicate unscoped admin-join on the tenant support router was removed.
- **Mobile:** Skipped — native apps do not mount platform admin support inbox or unscoped org-admin APIs. Tenant org/branch clients keep the same payloads; admins without impersonation now receive 403.

---

## 2026-09-25 — Unscoped admin tenant query overrides (server-only)

- **API:** Driver assignment no longer accepts `?supplier_id=` without impersonation. Branch/org/invitation APIs require impersonation instead of `ADMIN_TENANTS` query overrides. Chat ADMIN access is limited to support threads or the impersonated tenant. Restaurant/supplier/product/price GETs and product object downloads require a matching tenant. Warehouse/driver feature gates use tenant context only.
- **Mobile:** Skipped — same endpoints. Native clients receive 403/404 instead of cross-tenant rows when an admin is not impersonating.

---

## 2026-09-25 — Supplier deal draft, validation, and pause

- **API:** Saving a deal without `submitForReview` stays `draft`. Create and edit reject an empty description, a percentage outside 1–100, a non-positive fixed discount, Buy X Get Y without quantities, a coupon CTA without a code, and an end date that is not after the start. Pause applies only to active or scheduled deals and pauses the live boost campaign. Resume marks the deal expired when the boost or offer window has already ended.
- **Web:** The supplier create dialog collects the description and Buy X Get Y quantities, and only sends a discount value for percentage and fixed deals.
- **Mobile:** Skipped — Android and iOS create-deal screens already send a description, keep drafts until submit, and enforce the same percentage and fixed-discount rules. No new request field.

---

## 2026-09-25 — Order packing slip and admin tenant scope (server-only)

- **API:** Packing slip JSON/PDF require the same tenant order access as order detail. Unscoped admins cannot list or PATCH orders. Finance invoices-by-order, catalog price/product PATCH, and product file attach require impersonation or native supplier/restaurant tenant. Warehouse/driver `?supplier_id=` must match that tenant. Warehouse owner joins use `getWarehouseSupplierColumn()`.
- **Mobile:** Skipped — same endpoints and payloads. Native order and warehouse clients now receive 403 instead of cross-tenant rows when the caller has no tenant.

---

## 2026-09-25 — Admin flags gate support, exports, and add-ons

- **API:** Tenant support chat requires `support_sla` as well as `chat`. Supplier and restaurant accounting CSV downloads require `api_integrations` as well as `finance_invoices`. A positive admin add-on quantity requires `feature_flags_access`. `requireFeature` no longer re-enables `fulfillment` or `driver_management` after an explicit admin off.
- **Mobile:** Skipped — native apps do not call support chat, accounting CSV export, or admin add-on routes. Existing entitlements payloads are unchanged.

---

## 2026-09-25 — Invoice and inventory tenant scope (server-only)

- **API:** Invoice list/detail/create/PDF and cash payments no longer allow unscoped platform-admin access; admins must impersonate. Inventory list, alerts, product GET/PATCH, adjustments, and adjustment history require the supplier tenant. Product `initialStock` mirrors into warehouse inventory. Restaurant invoice list is filtered by restaurant, not emptied.
- **Mobile:** Skipped — same endpoints and payloads. Native invoice/inventory clients now receive 403/404 instead of cross-tenant rows when an admin is not impersonating or a caller is on the wrong tenant.

---

## 2026-09-25 — Admin feature flags keep plan tiers

- **API:** Forcing a feature flag on keeps the subscription plan’s tier string instead of replacing it with boolean `true`. Forcing `fulfillment` or `driver_management` off is not re-enabled by the `fulfillment_tools` alias. `notifications: false` sends no channels. Restaurant deal redemption also requires `supplier_deals_redeem`.
- **Mobile:** Skipped — no new endpoint, payload field, permission, or feature flag. Native clients already read resolved entitlements; Scale intelligence, notification channels, and deal redemption now follow the admin override without a client change.

---

## 2026-09-25 — Push endpoint ownership and Assistant nav gates

- **API:** Web and Expo push upserts no longer steal `user_id` on `ON CONFLICT (endpoint)` (409 if another account owns the endpoint). `POST /api/push/devices` now uses tenant context + `push_notifications` like `/subscribe`. `DELETE /api/push/devices` stays auth-only for logout. Single-warehouse routing verifies `default_warehouse_id` is owned by the supplier.
- **Mobile:** Android and iOS Assistant stack screens, Settings rows, and restaurant/supplier dashboard rows require `ai_assistant` plus the same baseline view permissions as `/api/assistant`.

---

## 2026-09-25 — Supplier Owner fulfillment/GPS inline checks (server-only)

- **API:** Workspace Owner now passes inline `hasPermission` gates on `GET /api/orders/:id/tracking`, POD, `POST /api/orders/:id/location`, fulfillment route reorder access, and driver-self `/routes/today|active|build-from-assignments`. Driver-self routes still need a linked driver. Restaurant onboarding profile `branch_count` joins `branch.tenant_id`. Route depot lookup uses `getWarehouseSupplierColumn` (`tenant_id` or `supplier_id`).
- **Mobile:** Skipped — no client contract change. Native GPS and tracking clients keep the same routes; Owner accounts no longer 403 on those inline checks.

---

## 2026-09-25 — Driver GPS tracking owner bypass (server-only)

- **API:** `/api/driver/tracking-sessions*` already required a linked driver profile plus `DRIVER_DELIVERIES_VIEW` / `_MANAGE`. Workspace Owner now matches other tenant routes (`rolesIncludeOwner`) instead of 403 when those keys are missing from the permission list. Delivery-zone lookups join `branch` with `tenant_id`.
- **Mobile:** Skipped — no payload or endpoint change. Native driver GPS clients keep the same routes; Owner accounts with a linked driver profile no longer receive a permission 403.

---

## 2026-09-25 — Consumer menu and quick-list branch ownership (server-only)

- **API:** Consumer menu category/item create and update, menu import, public/admin menu `branchId` filters, `POST /api/quick-lists`, consumer kitchen-order list, public/admin fulfillment-options `branchId`, and restaurant `GET /api/orders/calendar?branch=` reject a legacy `branch` id that is not an active location of the restaurant (400). Previously those writes stored a foreign `branch_id` on the caller’s tenant row. Web menu admin is gated with `CATALOG_VIEW` only (same as the API). Route-level `RequirePermission` now wraps the remaining `/app` cockpit pages (orders, reports, disputes, recipes, staff, settings, org, chat, invoices, cart, onboarding, receiving, and related).
- **Mobile:** Skipped — web router guards only. Native apps keep their own navigation permission checks. Quick-list create and menu clients keep the same request shape; a foreign `branchId` now returns 400 instead of persisting.

---

## 2026-09-25 — Mobile tenant owner bypass aligned with API

- **API / web:** Unchanged owner-name list (`Owner`, `RESTAURANT_OWNER`, `SUPPLIER_OWNER`). `POST /api/files/presign` now accepts `CHAT_SEND` / `CHAT_MANAGE` in addition to catalog/settings/staff/receiving/invoice keys; product-image attach does not. Warehouse routing stock and product lookups are scoped to the active supplier. Delivery-board branch joins require `branch.tenant_id`.
- **Mobile:** Android and iOS `isTenantOwner` / `userHasPermission` no longer treat a tenant role named `Org Owner` as a full-permission bypass. Manage keys now imply `_IMPORT` and `_VIEW_COSTS`, matching web.

---

## 2026-09-25 — AI request allowance is per user

- **API:** `ai_requests_per_day` and the trial AI pool are stored per authenticated user in `user_ai_request_usage` (migration `0217_ai_usage_per_user.sql`). Each user receives the full plan limit. `GET /api/subscriptions/entitlements` overlays `usage.ai_requests_per_day` and `aiUsage` for the caller. Assistant capabilities and reorder LLM reservations use the same per-user row. Response fields are unchanged.
- **Mobile:** Skipped — no new endpoint, payload field, permission, or feature flag. Native clients that display the existing entitlements or assistant quota now receive that user's own count.

---

## 2026-09-25 — Tenant RBAC follow-up (restaurants directory, calendar, webhooks)

- **API:** `GET /api/restaurants` and `GET /api/restaurants/:id` now require `ORDERS_VIEW` for suppliers and `ADMIN_TENANTS`/`ADMIN_ACCESS` for admins. `POST /api/restaurants/:id/logo` requires `SETTINGS_EDIT` and the active restaurant tenant. Order calendar and receiving no longer resolve tenants by `contact_email`. Notification webhook GET/PUT require `SETTINGS_VIEW`/`SETTINGS_MANAGE`. Restaurant receiving-quality reports also require `RECEIVING_VIEW`. Restaurant Accountant no longer includes `RECIPES_*`. Supplier Catalog Manager no longer has `ORDERS_VIEW`. Command center and run-sheet gates match the web permission checks. Supplier `GET /:id` requires a workspace view key; receiving pending-orders omits `contact_email`.
- **Web:** `/app/restaurants` and `/app/restaurants/:id` now use `RequirePermission ORDERS_VIEW` (same key as the supplier sidebar).
- **Mobile:** Skipped — no new endpoints, permission keys, payloads, or mobile-facing types. Native restaurant-directory and notification-preference clients keep the same routes; drivers without `ORDERS_VIEW` and staff without settings/receiving keys now receive 403 (stricter server enforcement). Catalog Manager native order lists now receive 403 (same keys as web). Seeded Accountant rows need `pnpm db:sync-roles` to drop `RECIPES_*`.

---

## 2026-09-25 — Warehouse/branch IDOR and dual-write stock hardening (server-only)

- **API:** Legacy inventory list/detail/adjustment reads join warehouse names only when `warehouse.supplier_id` matches the product supplier. `GET /api/inventory/product/:id/adjustments` now requires the same product ownership (or restaurant follow) as product inventory reads and returns an explicit column list. Warehouse inventory list joins products by `supplier_id`. Product create rejects a foreign `warehouse_id`. Legacy→warehouse stock mirror applies a delta to an owned warehouse instead of overwriting that row with the product aggregate. Restaurant reorder explain/ask/apply/ai-recommend/forecast-refresh reject a foreign `branchId`; restaurant inventory list/reorder SQL joins `branch` only when `tenant_id` matches the restaurant. Pick-list, driver, routing-rule, fulfillment-board, and order warehouse-assignment names join warehouses only for the same supplier. Order calendar, order detail, invoice CSV, onboarding team, invoices, delivery board/ETA/routes/driver detail, destination lookup, and consumer receipts join `branch` only when `tenant_id` matches the restaurant. Supplier dashboard low-stock sums `warehouse_inventory` only for owned active warehouses. Fulfillment/driver `warehouse_id` filters and pick-wave generation reject a warehouse that is not an active warehouse of the caller supplier (400).
- **Mobile:** Skipped — no new endpoints, permission keys, or required payload fields. Native inventory/warehouse/product clients keep the same routes; foreign warehouse names now come back null, unowned adjustment history returns 404, and an invalid `warehouse_id` on product create returns 400.

---

## 2026-09-25 — Inventory alerts and catalog price read scoping (server-only)

- **API:** Supplier inventory alerts join warehouse names only when `warehouse.supplier_id` matches the product supplier, and no longer return `contact_email`. Restaurant low-stock notifications no longer insert into the supplier `inventory_alert` table. `GET /api/prices/product/:productId` requires `CATALOG_VIEW`, `ORDERS_VIEW`, or `INVENTORY_VIEW` and looks up products by id without joining `supplier.contact_email`.
- **Mobile:** Skipped — no new endpoints, permission keys, or payloads. Native inventory/price clients keep the same routes; alert rows simply omit `contact_email` if they previously relied on it.

---

## 2026-09-25 — Org branch access IDOR and warehouse simulate scoping (server-only)

- **API:** Revoking org branch access and unlinking a branch now require the target supplier/restaurant to belong to the caller organization. `?organization_id=` on `/api/org` and `/api/restaurant-org` is limited to admins with `ADMIN_TENANTS` or `ADMIN_ACCESS`, and a mismatched org during impersonation returns 400. The same admin org-query rules apply to `/api/org/invitations` and `/api/restaurants/invitations/branches`. Warehouse routing simulate looks up products by supplier id. Web Add Warehouse requires `WAREHOUSES_MANAGE` (same as `POST /api/warehouses`).
- **Mobile:** Skipped — no new endpoints, payloads, permission keys, or mobile warehouse-create UI. Native create still hits the same API and already received 403 without `WAREHOUSES_MANAGE`.

---

## 2026-09-25 — Restaurant onboarding RBAC (server-only)

- **API:** `/api/restaurant-onboarding` now requires tenant context. Profile is loaded and updated by restaurant id, not contact email. Team mutations require `STAFF_INVITE` / `STAFF_MANAGE`; profile mutations require `SETTINGS_EDIT`. Restaurant delivery-location GET/PATCH requires `SETTINGS_VIEW` / `SETTINGS_EDIT`. Restaurant and org-branch profile reads omit tax/VAT/license fields except for platform admin, Org Owner, or the owning tenant with `SETTINGS_VIEW`. Public supplier catalog and followed lists omit VAT/license; supplier `GET /:id` is tenant-id scoped rather than contact-email. Price create/update and order-detail fallback access use the active supplier tenant, not contact email.
- **Mobile:** Skipped — restaurant onboarding wizard is web-only. Delivery-location endpoints are unchanged; native clients keep the same payloads and now receive 403 when the user lacks settings permissions (stricter server enforcement, no new keys).

---

## 2026-09-25 — Branch and warehouse scoping hardening (server-only)

- **API:** Org Owner deactivate / reactivate / unlink / PATCH now require the target restaurant or supplier to belong to the caller's organization. Warehouse PATCH, routing-rule reassignment, inventory upserts, and routing simulation stay inside the supplier tenant. Legacy operational `branch_id` writes (reservations, recipes, expiry lots) reject foreign branch IDs. Restaurant report / reorder / forecast / recipe-list / quick-list `branchId` query params now reject foreign IDs with 400 instead of returning empty tenant-scoped rows. Warehouse PATCH and set-default require `WAREHOUSES_EDIT` (Warehouse Manager); deactivation still requires `WAREHOUSES_MANAGE`. Web Settings → Warehouses can edit and deactivate existing locations through those endpoints.
- **Mobile:** Skipped — no new mobile endpoints or payloads. Native apps keep the same warehouse list/create/default calls; edit/deactivate remains a web settings surface.
- **Mobile:** Skipped — no API contract, payload, permission key, feature flag, or mobile-facing type change. Existing branch-switch and warehouse clients keep the same endpoints; the server now fail-closes previously unscoped IDs.

---

## 2026-09-25 — RBAC hardening (owner bypass, accountant matrix, permission wildcards)

- **API:** Tenant `requirePermission` owner bypass is only `Owner` / `RESTAURANT_OWNER` / `SUPPLIER_OWNER`. A custom tenant role named `Org Owner` no longer grants full API access. Org role names are reserved on tenant-role create/rename. Supplier Accountant no longer inherits restaurant `RECIPES_*`. Restaurant Viewer no longer receives supplier-only `GROWTH_VIEW`. Standalone tenant Owners can assign the Owner role without an organization id. Web `hasPermission` now matches API wildcards for `_IMPORT` and `_VIEW_COSTS`. Supplier `/api/inventory` mutations (including alert acknowledge) require `INVENTORY_EDIT` or `INVENTORY_MANAGE`, not view-only.
- **Mobile:** Skipped — no API contract, payload, permission key, or mobile client helper change. Native apps continue to send the same auth/tenant headers; server enforcement is stricter for a previously invalid tenant role name.

---

## 2026-09-25 — Featured review, best supplier prices, and chat attachments

- **Featured suppliers:** Web, Android, and iOS now open a payment UI when a supplier selects a placement package. Purchase/payment creates a paid (or explicitly waived in allowed non-live environments) `pending` request; it no longer activates immediately. Platform admins approve or reject the request, paid rejections are refunded, and the placement duration begins at approval. Migration `0216_featured_placement_admin_approval.sql` records approval/rejection audit data.
- **Supplier best prices:** Added a restaurant-only `GET /api/suppliers/price-comparison` contract and matching web/native panels. Results use current catalog prices from followed supplier organizations and compare only exact normalized name + unit + brand + currency groups with at least two suppliers.
- **Assistant correctness:** Added tenant-scoped `get_followed_suppliers` and `compare_supplier_prices` tools, fixing follow-count answers that previously relied on no authoritative follow tool.
- **Attachments:** Assistant messages now accept up to five JPEG/PNG/WebP/PDF attachments (10 MB each) through the existing authenticated, scanned upload gateway. Images are model-visible; PDF metadata is retained on the message. The ordinary human chat composer has attachment selection/upload on web, Android, and iOS as well.
- **Mobile synchronization:** Updated API contracts, supplier comparison UI, featured payment/review UX, both chat composers, and installed the Expo Document Picker module in `C:/myProjects/supplify-mobile` and `C:/myProjects/supplify-mobile-ios`.
- **Verification:** Focused API suites pass (5 files, 46 tests), the Assistant web suite passes (1 file, 6 tests), Android and iOS `npm run typecheck` pass, and root `pnpm typecheck` passes.

## 2026-09-25 — Reorder Ask box routed to the conversational assistant + AI quota counter fix

**Change (web + API):** The inventory / reorder-assistance "Ask" box previously called `POST /api/restaurant-inventory/reorder-assistance/ask` → `parseReorderIntent`, an intent-to-product matcher whose response shape (`{intent, matchedProducts[], clarifyingQuestion}`) has no answer field and whose allowlist was restricted to products with a current reorder suggestion. Any question outside that narrow set returned "Which items did you mean?". When the `ai_assistant` entitlement is present, the box now sends the question to the conversational assistant (`POST /api/assistant/messages`) and renders the prose answer; the legacy product matcher is retained as the fallback for tenants that have reorder seasonality but not `ai_assistant`, so no existing behaviour is lost.

**Assistant tool coverage:** `get_inventory` no longer requires a `search` argument — calling it with no arguments lists current stock, lowest first, and a new `lowStockOnly` flag returns only items at or below threshold. A new `get_account_overview` tool returns a restaurant-wide snapshot (tracked products, low/out-of-stock counts, and — only with `ORDERS_VIEW` — 30-day order count, spend, and open orders). The system prompt now instructs the model to list candidates rather than ask which product was meant, and `maxRounds` was raised 4 → 8 so multi-tool gathering completes.

**AI quota counter:** the "n/300 AI assists today" meter read `entitlements.aiUsage.current` from a query tagged `Subscription`, but `explainReorderAssistance`, `askReorderAssistance`, `aiRecommendReorderAssistance`, and `sendAssistantMessage` declared no `invalidatesTags`, so the cache was never refreshed and the counter showed its page-load value indefinitely. All four now invalidate `Subscription`. The server-side meter was already incrementing correctly; this was a client cache bug only.

**Mobile:** Skipped — no API contract change. The assistant and reorder-assistance endpoints, their payloads, auth, RBAC, plan feature keys, and mobile-facing types are unchanged; `get_inventory`'s `search` argument became optional, which is backward compatible. The affected surfaces (reorder assistance panel, assistant FAB) are web-only cockpit features with no mobile equivalent.

---

## 2026-09-25 — Admin UI add-on gate (AdminLimitsTab) + final verification block

**Change:** `AdminLimitsTab.tsx` now hides the addon grant/update editor entirely for Restaurant tenants with no historical `restaurant_extra_branch` row, and restricts it to removal-only (quantity forced to zero, controls disabled) for tenants with an existing historical row. `getAdminAddonOptionKeys` is an exported pure helper. Two new API route tests confirm the backend rejects positive quantities for Restaurant plans and accepts zero for cleanup. Final full verification block: API 334 / 1977 ✓, web 137 / 537 ✓, typecheck ✓, lint 0 errors ✓, build ✓.

**Mobile:** Skipped — this is an admin-only UI change to a web-only admin dashboard. No API contract, auth, RBAC, notification, plan feature key, or mobile-facing type was changed. Both Android (22 / 87) and iOS (22 / 87) typechecks and Jest suites pass unmodified.

---

## 2026-09-18 - Railway private-storage readiness compatibility

- **API-only:** Railway Storage buckets are private-only but return an empty public-access-block configuration. The API now accepts that provider-specific proof only for Railway endpoints with `STORAGE_PUBLIC_READ=false` and no public ACL/policy; generic S3 verification remains strict.
- **Mobile:** Skipped — no client contract, auth, RBAC, notification, or mobile feature change.

## 2026-09-18 - Authenticated upload gateway and malware-scan parity

- **API contract:** File presign responses retain `presignedUrl` and `url`, but both now point to authenticated API gateway PUT endpoints. Direct S3/browser PUTs and bucket fields are no longer part of the client contract.
- **Security boundary:** Uploads are single-use database sessions, scanned in private quarantine by ClamAV, checked against magic signatures, and promoted only after a clean verdict. POD, product, chat, logo, import, and dispute attachments use the same boundary.
- **Mobile:** Android and iOS send bearer and active-tenant tokens on gateway PUTs. Malware responses clear the rejected POD key and prompt a replacement; scanner-unavailable responses retain the selected photo and allow retry.
- **Verification:** Android/iOS POD helper tests and typechecks pass.

## 2026-09-16 - Driver POD reliability repair and compact mobile foundation

- **POD transport:** Android and iOS read the captured image blob before presigning, send its real MIME type and byte count to the authenticated API upload gateway, and no longer depend on an S3 `Content-Length` signature or public storage reachability.
- **Atomic completion:** both driver apps send the active `driver_assignment_id` (and warehouse leg when present) to `POST /api/orders/:id/complete-delivery`. The service upserts proof and completes that exact leg in one transaction; a lost response is safe to retry.
- **Recovery and GPS:** a failed upload keeps the photo; a completion failure reuses uploaded media and offers a confirmation-only retry. GPS denial, timeout, or unavailable location is shown as best-effort and never blocks delivery.
- **Lifecycle:** moving a leg to `out_for_delivery` promotes a `PROCESSING` order to `SHIPPED` in the same transaction, preventing a valid delivery confirmation from failing with "must be shipped first".
- **Design parity:** Android and iOS are source-equivalent for the POD flow, semantic light-theme tokens, compact grouped operational rows, role tab labels, and lifecycle-domain status badges.
- **Verification:** targeted API route/service tests, Android and iOS POD utility tests, web typecheck, and Android/iOS typechecks were run.

---

## 2026-09-15 — Fix Railway API deploy: migration 0207 `min(uuid)` (server-only)

**Change:** `0207_ordering_multibranch_hardening.sql` supplier-org backfill used `MIN(supplier_id)` on a UUID column, which Postgres rejects (`function min(uuid) does not exist`). Replaced with `(array_agg(supplier_id))[1]` under the existing single-supplier `HAVING` guard. Unblocks API boot on Development / preprod / production.

**Mobile:** Skipped — migration/startup-only fix; no API contract, payload, or client flow change.

---

## 2026-09-14 — Route-stop advancement is atomic (server-only)

**Change:** `updateRouteStop` now advances linked driver assignment legs, the `route_stop` row, and optional `delivery_route` completion inside a single DB transaction. `updateDeliveryStatus` accepts an optional shared client so multi-leg updates cannot partially commit. Notifications and dispatch-cache invalidation run only after commit (same post-commit pattern as scheduled orders).

**Mobile:** Skipped — no API contract, payload, or client flow change. Drivers still call the same route-stop / delivery-status endpoints.

**Docs:** `docs/features/drivers-and-gps-tracking.md` (transaction boundary).

---

## 2026-09-14 — Ordering Lists manual Order now empties cart (web fix)

**Symptom:** On web Ordering Lists, **Order** / **Order now** showed a success toast and navigated to cart, but no lines appeared.

**Root cause:** `handleOrderFromList` resolved products only from `catalogProducts` (`useGetProductsQuery` with `skip: !showProductDialog`). With the product picker closed that cache is empty, so every list line was skipped silently while the toast still used `list.items.length`.

**Fix (web):** Build cart lines from quick-list API item joins via `cartItemsFromQuickList` / `quickListItemToProduct` (`apps/web/src/lib/quickListCart.ts`). Prefer catalog product when present; fail the toast when zero lines map. Scheduled/cron auto-create path unchanged.

**Mobile:** Skipped — Android/iOS already map list items with `itemToProduct` and load the cart on list tap (`QuickListsScreen.tsx`). No API/contract change.

---

## 2026-09-14 — Driver feature hardening: pick waves, GPS sharing, delivery confirmation, ETAs

Six defects across the driver/fulfillment path, with root causes:

- **Pick wave generation always failed (500).** `resolveEligibleOrderIds` emitted
  `SELECT DISTINCT o.id … ORDER BY o.created_at`, which Postgres rejects (42P10), so every
  auto-generated wave failed. Survived because the service tests mock `lib/db.js`, so no SQL
  was ever executed. Fixed by selecting `o.created_at`; added a test asserting the
  DISTINCT/ORDER BY invariant over every statement the service emits, plus a repo-wide sweep
  (no other instances).
- **Driver location never shared on web / web-mobile.** Four compounding causes:
  `webDriverLocationProvider` did `void onPoint(point)`, swallowing every upload failure while
  the header still read “Location active”; the provider never throttled (`watchPosition` fires
  continuously and `getGpsUpdateIntervalMs` was unused), so the API's
  `GPS_MIN_SEND_INTERVAL_SECONDS` dropped nearly everything; `gpsState` was set to
  `TRACKING_ACTIVE` before any fix arrived; and `useDriverLocationTracking` used
  `Promise.all(...).unwrap()`, so one rejected order discarded the fix for all of them.
  `isTrackableDeliveryStatus` also treated `pending` (no driver assignment — the endpoint
  rejects it) as trackable, which guaranteed those rejections.
- **Oversized driver action bar overlapping content.** Two stacked full-width buttons stood
  ~130px tall against `pb-28` (112px) reserved. Now one compact row that also names the
  delivery it acts on; page padding uses `calc(7rem + env(safe-area-inset-bottom))`.
- **“I’m on the way” delivering the order.** The web sent no `driver_assignment_id` /
  `warehouse_assignment_id`, so multi-warehouse orders were rejected as ambiguous; `delivered`
  fired immediately with no confirmation and no proof capture, so once the first action resolved
  the “Delivered” button sat under the driver’s finger; and the board collapsed `picked_up` into
  `out_for_delivery`, making “Delivered” the primary action for a delivery the driver had never
  departed on. `rescheduled`/`pending` also offered buttons that always errored. The board's
  row order (`COALESCE(da.id, o.id)`) meant “next delivery” was effectively arbitrary.
- **Delivery confirmation failing in both mobile apps.** `DeliveryProofScreen` called
  `updateStatus('delivered')` **before** `submitPod`, but the API rejects `delivered` until a
  proof row exists whenever the supplier sets `pod_required` — so confirmation failed every
  time for those suppliers, and when it did pass it could leave an order delivered with no
  proof. Now ordered proof-first via shared `confirmDeliveryWithProof`.
- **Inaccurate ETAs.** The board advertised `etaAvailable` for `assigned` while the ETA service
  refused it as `assignment_not_active`; both now use the service's own
  `isEtaEligibleAssignmentStatus`. A GPS fix of any age produced a confident ETA — now withheld
  past `DELIVERY_ETA_MAX_LOCATION_AGE_SECONDS` (900s) with `locationRecordedAt` /
  `locationAgeSeconds` exposed. Route legs were each rounded to 0.1km before summing
  (measured 0.2km drift over 8 legs); only the total is rounded now. `route_stop.actual_arrival`
  was being stamped on departure (`IN_TRANSIT`) — migration `0206` adds `departed_at` and
  `actual_arrival` is now set on completion.

- **Mobile:** implemented in **both** `supplify-mobile` and `supplify-mobile-ios` —
  proof-before-delivered ordering, `picked_up` keeps the departure step, no actions for
  `pending`/`rescheduled`, `pending` no longer trackable, GPS pings every active delivery
  (previously only the first, so other stops' restaurants saw no location) tolerating per-order
  failure, and `warehouse_assignment_id` threaded through proof/problem screens.
  Typecheck clean and 80/80 tests pass in both.
- **API contract changes:** `deliveryStatus` on the delivery board can now be `picked_up`
  (previously collapsed); `stats.pickedUp` added while `stats.outForDelivery` still counts both
  as in transit; ETA payloads gained `locationRecordedAt` / `locationAgeSeconds` and the
  `driver_location_stale` reason; route stops expose `departedAt` / `actualArrival` /
  `estimatedArrival`.
- Docs: `docs/features/driver-deliveries.md`, `docs/guides/environment-variables.md`,
  `docs/architecture/rbac-overview.md` (unchanged — no new permission keys).

## 2026-09-14 — Invited staff wrongly sent to organization setup

- **Bug:** After accepting any supplier/restaurant team invite (Driver, Manager, etc.), web AuthGuard redirected to `/register/complete` (“set up organization”).
- **Root cause:** `userNeedsTenantSetup` only checked whether the user’s email was a tenant `contact_email` (owner). Invited members join via `user_workspace_membership` and are never contact_email, so `needsSetup` stayed `true`.
- **Fix:** `userNeedsTenantSetup` returns `false` when an active workspace membership exists; AuthGuard prefers `needsSetup` over bare `PENDING`; RegisterComplete “already set up” escape goes to `/app`.
- **Mobile:** skipped — mobile apps do not use `/api/register/status` / RegisterComplete org-setup gate (no `needsSetup` client). API contract change is additive/corrective for web session routing only.
- Docs: `docs/features/tenant-registration.md`.

## 2026-09-14 — Mobile order crash: permission-gated nav + safe amendment/status render

- **Symptom:** Tapping order-related actions (order detail Receive/Dispute, catalog Cart, quick-list → cart) could hard-close the app when the target stack screen was not registered for the user’s RBAC, or when amendment `change_type` / order `status` was null.
- **Fix (both `supplify-mobile` and `supplify-mobile-ios`):**
  - Gate Cart / Receive / CreateDispute UI and navigation with the same permissions used to register those screens (`ORDERS_CREATE`, `RECEIVING_*`, `ORDERS_MANAGE`).
  - Harden amendment labels (`change_type` / `changeType` fallback) on restaurant and supplier order detail.
  - Null-safe `StatusPill` / `statusTone` / `prettyStatus` and supplier order search status filter.
- **Mobile:** implemented in both repos. No ERP API contract change.

## 2026-09-14 — Admin UI i18n (Limits, Health, Audit, Platform settings, Deals filters)

- Wired remaining hard-coded English on `AdminLimitsTab`, `AdminHealthTab`, `AdminAuditTab`, `AdminPlatformSettingsPanel`, and `AdminDealsPanel` clear-filters/empty states to `useTranslation('admin')`; added matching EN/AR keys under `limits.*`, `health.*`, `audit.*`, `platformSettings.*`, `addonKeys.*`, and `common.*`.
- **Mobile:** skipped — platform-admin web UI only; no API/auth/type contract change.

## 2026-09-14 — Admin UI i18n + token polish (Features, Finance, Operations, Placements, Growth)

- Wired `useTranslation('admin')` on Feature Flags, Finance, Operations, Featured Placements, and Growth Settings panels; added EN/AR keys under `features.*`, `finance.*`, `operations.*`, `placements.*`, and `growth.*`. Replaced light-only Tailwind palette (`bg-emerald-50`, `bg-amber-50`, `bg-sky-50`, etc.) with design tokens (`--mint-pale`, `--amber-pale`, `--brand-ultra`, etc.).
- **Mobile:** skipped — platform-admin surface only; no API/auth/type contract change.

## 2026-09-14 — Admin UI polish + i18n (web-only)

- Dense ops-console polish on admin Overview / Subscriptions / Plans / Limits: token-based status badges, AppPanel vocabulary on overview extras, humanized subscription statuses and limit/feature keys, fixed hard-coded English on high-traffic panels.
- **Mobile:** skipped — platform-admin surface only; no mobile admin app or client contract change.

## 2026-09-14 — Railway preprod outage: API crash loop + web build break

- **Symptom:** `supplify-api-preprod` CRASHED (502); `supplify-web-preprod` / `supplify-web-dev` FAILED builds. Prod/dev API stayed healthy. Preprod API recovered after restart.
- **API root cause:** On listen, ~21 crons fired immediately in parallel with `RUN_MIGRATIONS_ON_START`, stampeding the Postgres pool (`connectionTimeoutMillis=5000`) → `Database migration failed after listen — shutting down` → restart storm.
- **API fix:** register crons only after `markStartupMigrationsReady()` via `startCronsAfterMigrations`.
- **Web root cause:** `PushEnableBanner.tsx` imported `../../ui/button` (and wrong hooks/i18n depth) → Vite `Could not resolve "../../ui/button"`.
- **Web fix:** correct relative imports to `../ui/button`, `../../hooks/...`, `../../i18n`.
- **Mobile skipped:** Railway deploy / web-only push banner imports; no mobile API contract change.
- **Deploy:** promote/redeploy **API + Web** on Railway `dev` and `preprod`.

## 2026-09-14 — Org child branches inherit main unlock (no fake activate)

- Bug: Creating a supplier/restaurant org Branch Account wrote a locked Free `pending_activation` subscription on the child. Switching into that branch made `GET /api/billing/status` read the child row → `/app/activate` (“Trial activation is not available”) even when Scale showed 2/3 branches included.
- Fix: org create uses unlocked `createOrgCoveredBranchSubscription`; billing status / `getSubscriptionForBilling` resolve the main org billing tenant for access; web skips activate redirect when `usesOrgBilling`.
- **Mobile skipped**: branch create/switch and activation gate are web cockpit; mobile opens org/settings on web where needed. No mobile API client contract change.
- Docs: `supplier-branches.md`.

## 2026-09-14 — Supplier team invites: auto-link missing org (Railway preprod)

- Team invites failed on some Railway preprod suppliers with `Organization context required` when `supplier.organization_id` was null (backfill lag / seed accounts). UI looked broken or showed a vague permission error.
- Fix: `ensureSupplierOrganizationLinked` creates + links an org on demand during `/api/org/invitations*`. Workspace membership conflicts return **409** with a clear message. Invite modal surfaces real API errors and prefers the **Driver** role when present.
- **Mobile skipped**: team invites remain web-only.
- **Deploy:** promote/redeploy **API + Web** on Railway `preprod` for this to take effect.

## 2026-09-14 — Supplier team invites no longer require multi_branch

- Bug: Settings → Team → Invite (including **Driver**) hit `/api/org/invitations`, which was gated by `requireFeature('multi_branch')`. Growth plans have `driver_management` but not `multi_branch`, so invites failed with `FEATURE_NOT_AVAILABLE` and the modal swallowed errors (appeared broken).
- Fix: remove `multi_branch` from supplier invitation routes (align with restaurant member invites). Seed system roles on `GET /roles`. Surface invite/role errors in `BranchInviteModal`.
- **Mobile skipped**: team invites remain web-only (`OpenOnWebRow` → supplier settings); no mobile invite API client change.
- Docs: `tenant-roles.md`, `03-supplier-onboarding.md`.

## 2026-09-14 — Web push Enable hung on missing service worker

- Clicking **Enable** for browser push awaited `navigator.serviceWorker.ready` without registering a worker first. In local/dev the SW is intentionally not auto-registered (HMR), so the promise never resolved and the button appeared dead.
- Fix: `ensureServiceWorkerForPush()` registers `/sw.js` on demand (including dev), times out instead of hanging, and pins the SW so the dev cleanup path does not unregister it mid-enable. Enable/Disable buttons show a spinner while busy.
- Shared `PushEnableBanner` popup now shows a spinner + inline error (failures were easy to miss on the floating prompt).
- **Mobile skipped**: native push uses Expo device tokens, not Web Push / service workers.

## 2026-09-14 — Order short-id display consistency

- Orders list/detail/packing on web used the **last** 8 UUID characters while notifications and most other surfaces used the **first** 8, so acknowledge alerts looked like a different order number (`#486DB23D` vs `#28EDEA5F` for the same UUID).
- Canonical short ref is now first 8 chars, uppercase (`orderShortId` / `formatOrderRef`) across API notifications, web orders UI, and both mobile chat order tags.
- **Android + iOS:** chat order picker/chips updated; shared `orderShortId` / `formatOrderRef` helpers added under `src/utils/format.ts`.
- No API contract, env var, feature key, or permission key change.

## 2026-09-14 — Deferred defect closure (quotes, driver, cart, dispatch, POD)

- **Supplier manual orders** auto-apply open quote locks for the supplier’s products (same quote price precedence as restaurant checkout; qty capped to quoted qty). Optional client `quoteLocks` still accepted.
- **Driver deliver** may promote `customer_order` to `DELIVERED` only from `SHIPPED` (or leave already-`DELIVERED`); earlier statuses reject with “must be shipped first”.
- **Cart quote stickiness:** catalog re-add of the same SKU clears quote lock metadata on web + Android + iOS so checkout does not reuse stale RFQ prices.
- **RFQ respond TOCTOU:** `submitQuoteResponse` re-checks `quote_requests.status = 'open'` under `FOR UPDATE` inside the write transaction.
- **Dispatch warehouse filter:** assignment-mode filter scopes to `da.warehouse_assignment_id` so multi-WH sibling legs are hidden; unassigned bucket stays order-level.
- **Tenant POD required:** migration `0205_supplier_pod_required.sql` adds `supplier.pod_required`; `PATCH /api/suppliers/me/business` + web Supplier Business settings toggle; `isPodRequiredForSupplier` reads the column and `assertPodPresentWhenRequired` enforces on deliver.
- **Android + iOS:** cart store clears quote locks on catalog re-add (tests added). Driver apps already honor `podRequired` from delivery-status responses — no new mobile settings screen (supplier business settings remain web).
- Docs: `quote-requests.md`, `drivers-and-gps-tracking.md`, this parity log.
- Verification: focused API suites (driver, quotes, pricing locks, POD, warehouse filter) + cart tests + mobile `tsc`.

## 2026-09-14 — Order workflow and receiving integrity

- API/web fixes keep list item counts and product details aligned across order cards, detail, receiving, and packing documents; product/SKU search and paginated product selection no longer stop at an arbitrary first page.
- Shipping and delivery status changes now require an active driver assignment. The legacy `COMPLETED` input maps to delivery only from `SHIPPED`.
- Invite login and signup retain the validated `/invite?token=...&type=...` return URL through Keycloak, so authenticated users return to the acceptance screen.
- Order-related email notifications infer a direct order CTA for placement/status, shortages, amendments, disputes, invoices, and receiving completion. Receiving completion status alerts target the **supplier** (restaurant already knows).
- Contract prices can explicitly be saved as **Forever (no expiry)**; clearing a prior end date sends `null`. Contract product picker supports name/SKU search and pagination (no first-page hard cap).
- Shortage/substitution creation and amendment responses are rejected after `PROCESSING`; replacement suggestions continue through the counterparty amendment approval flow.
- Receiving requires every line and normalizes both web snake-case and mobile camel-case fields from authoritative order data. Short or non-accepted lines create/extend one active dispute inside the same transaction as the report, inventory, order status, and invoice.
- **Android + iOS:** identical catalog infinite pagination and live cart CTA, corrected `POST` driver assignment client, editable actual receiving quantity/quality/notes for every line, safe amendment history rendering, receive action only after delivery, and supplier per-line shortage reporting in mutable stages.
- No new environment variable, feature key, or permission key was introduced.
- Verification: focused API regression suites, root/web typecheck, and `npx tsc --noEmit` in both mobile repositories pass.

## 2026-09-14 — Admin console shell revamp (web)

- Reworked the platform-admin shell in `apps/web`: collapsible icon-rail sidebar (persisted per browser), vertical workspace switcher, sticky translucent top bar with breadcrumb, light/dark theme toggle wired to `PATCH /auth/admin-preferences`, account menu (settings + sign out) replacing the avatar-as-logout button, skip-to-content link, Escape/scroll-lock on the mobile drawer, and tab-panel enter animation. `.dark` now overrides the Supplify hex tokens so the admin dark theme actually darkens.
- No new endpoint, env var, feature key, or permission key. The preferences endpoint and `AdminUserPreferences` type are unchanged.
- **Mobile skipped**: admin-only. The native apps have no admin surface (the mobile admin hub deep-links into this web console).
- Docs: `docs/ui/ADMIN_SHELL_REVAMP.md`, `docs/ui/README.md`, `docs/admin/admin-guide.md`.

## 2026-09-14 — Contract pricing, fulfillment, and quotation correctness audit

- Audited and fixed critical/high business-logic defects across contract pricing, fulfillment, and quotations in the API/web monorepo; both mobile apps updated for client-contract changes.
- **Contract pricing:** recipe cost hooks on contract PATCH now scoped to the contract restaurant; create/bulk require commercial relationship; validity uses calendar/`CURRENT_DATE` (not UTC `toISOString`); amendments re-resolve prices; discount % can derive price when price omitted (discount-only PATCH fires recipe hook); checkout uses delivery date for as-of validity; bulk dedupes productIds; Active badge respects date windows; order currency from resolved prices.
- **Fulfillment:** receiving requires all order lines; order status transition matrix enforced (restaurant cancel only early statuses); cancel restores dispatched stock when allowed; all-rejected receive → `RECEIVED_WITH_DISPUTE` without false `RECEIVED_FULL`; multi-WH driver updates require assignment IDs; order `DELIVERED` only when all WH legs delivered; route planning syncs all pending WH legs; supplier delivery + fulfillment dispatch boards expose one row per driver assignment; board exposes real `driver_id` / `assignmentId`; POD policy helper (optional until a setting exists).
- **Quotations:** quote locks required when an open responded quote exists; locks require RFQ `open`; close/cancel API + UI; cart merge preserves quote locks; duplicate `productId` lines rejected; supplier inbox filters own products; to-cart validates supplier row ownership; declined cannot re-respond; fail-fast ineligible suppliers; qty capped to quoted qty; notification dedup per supplier-row; substitutes flow into cart; promos skip `QUOTE_PRICE` lines; checkout no longer auto-closes whole RFQ; supplier response uses `defaultCurrency`.
- **Mobile (Android + iOS):** cart quote-lock merge overwrite; quote close/cancel on detail; supplier response respects `canRespond`/closed RFQ + defaultCurrency; driver board rows keyed by `assignmentId` for multi-leg; delivery-status passes `driver_assignment_id` when known. Contract pricing mobile UI remains intentional subset (price/notes). Restaurant cancel UI absent on mobile (API enforces). Receiving already submits all lines.
- **Deferred (continue next session):** deep E2E lifecycle coverage still smoke-level.
- Docs updated: `docs/features/quote-requests.md`, `docs/features/contract-pricing.md`, `docs/features/drivers-and-gps-tracking.md`, `docs/onboarding/13-acceptance-criteria.md` §25.
- Verification: focused API suites for pricing/quotes/receiving/transitions/driver/routes/invoices/orders/board/POD passed; mobile `tsc --noEmit` on both apps.

## 2026-09-14 — Supplier catalog empty despite seeded products (web)

- Web `ProductsPage` filtered supplier results by `product.supplier_email === user.email`, but `GET /api/products` list payloads do not include `supplier_email`, so every supplier saw an empty catalog while pagination still reported the real total (e.g. “0 of 500”).
- Fixed by trusting API tenant scoping (`p.supplier_id = active supplier`) and removing the client email filter.
- **Mobile skipped**: mobile supplier product list does not apply this email filter.

## 2026-09-14 — Legal pack version sync (signup unblock)

- Web had bumped `LEGAL_PACK_VERSION` to `2026-09-12` while API still validated `2026-06-09`, so `POST /api/register/complete` rejected every new signup with “Legal document versions have been updated…”.
- Fixed by aligning `apps/api/src/lib/legal-documents.js` to `2026-09-12` (must always match web). Existing users on the old pack will see one-time `/legal/reaccept` after API deploy — expected.
- **Mobile skipped**: signup/legal pack acceptance for tenant creation is web-only; mobile apps do not own `LEGAL_PACK_VERSION` for registration.

## 2026-09-13 - Native chat push reliability hardening

- Updated the API plus both `C:/myProjects/supplify-mobile` and `C:/myProjects/supplify-mobile-ios`; Android and iOS implementations remain identical.
- Mobile device registration now runs for every authenticated native session, retries transient failures (15 seconds, 60 seconds, 5 minutes), retries when the app returns to the foreground, and exposes registration health plus a manual retry in Notification settings.
- Expo tokens are persisted securely, unregistered before authenticated logout, and transferred safely when the same device signs into another account. Registration no longer re-enables a user's explicit push opt-out.
- iOS registration accepts authorized, provisional, and ephemeral notification permission states as required by Expo SDK 56. Android creates the `supplify-alerts` channel before requesting a token.
- Chat push payloads carry both camelCase and snake_case notification/reference fields. Tapping a chat alert opens its conversation; foreground alerts invalidate chat and notification queries immediately.
- The API now sends only supported Expo payload fields, validates tokens, checks downstream FCM/APNs receipts, removes `DeviceNotRegistered` tokens, and marks `notification_log.push_sent` only after confirmed delivery. Migration `0204_push_subscription_endpoint_ownership.sql` prevents one endpoint from remaining attached to multiple users.
- Added build-only EAS file variable `GOOGLE_SERVICES_JSON` to both mobile `.env.example` files. Shared `app.config.js` injects it into `android.googleServicesFile`. Missing the file warns during Android EAS builds instead of failing them, so installable APKs still ship; remote Android push registration still requires the Firebase file plus FCM V1 credentials. No feature key, permission key, or API response contract changed.
- Release prerequisite: populate `GOOGLE_SERVICES_JSON` in EAS and attach the matching FCM V1 service-account credential; iOS device builds require a valid APNs key. These private EAS credentials cannot be verified from the repository and must be checked before the device demo.
- Verification: focused API push/notification tests and focused Android/iOS registration/deep-link tests pass; full regression results are recorded in the final audit report.

## 2026-09-12 — Client-demo critical mobile hardening

- Applied the same chat, notification, deal, contract-pricing, supplier-directory, and delivery-map fixes to both `C:/myProjects/supplify-mobile` and `C:/myProjects/supplify-mobile-ios`.
- Chat lists now refresh on focus and every 15 seconds, join visible conversation rooms, and invalidate immediately for socket/push message notifications. Restaurant and supplier tabs show aggregate unread badges.
- Chat sockets now send the active-tenant token, retain room subscriptions across reconnects, and use reference-counted listeners so leaving one screen cannot detach another screen's live updates.
- Chat threads mark conversations read, preserve unsent drafts on API failure, hide order attachment actions without `ORDERS_VIEW`, and keep the composer above the keyboard (`adjustResize` on Android and keyboard avoidance on iOS).
- Restaurants can follow/unfollow and message suppliers from the native supplier directory; suppliers can start/open chats from the native customer list. All actions retain API permission and feature gates.
- Supplier deal creation now requires a description of what the deal is about and supports percentage, fixed-value, and free-delivery deal types with matching validation.
- Contract-pricing create/edit sheets are safe-area aware, scrollable, and keyboard-safe. Active-delivery and order-tracking maps now avoid mounting an unsupported native provider and provide a reliable device-maps fallback.
- No new endpoint, environment variable, feature key, or permission key was introduced.
- Verification: both mobile TypeScript checks, both 65-test Jest suites, Android Expo production export, and iOS Expo production export passed.

## 2026-09-12 - End-to-end audit hardening

- API product CSV import now lazy-loads XLSX only for spreadsheet files and correctly handles quoted commas, escaped quotes, UTF-8 BOMs, multiline fields, and unterminated-quote validation.
- Android and iOS chat clients are synchronized with the API contract for order references and Socket.IO conversation join/leave payloads; shared supplier query exports are restored on both platforms.
- Driver More exposes the existing feature-gated Assistant route.
- Platform-admin mobile users now have a functional hub linking all admin monitor, account, billing, growth, and tenant-portal destinations into the authenticated web console. Dense admin editors remain web-hosted.

## 2026-09-12 — Full operational mobile↔web parity pass (goal)

### Verified against web sidebar + RBAC

- **Driver notification settings**: More → Notification settings (root stack); prefs `PATCH` is self-service (no `SETTINGS_*`).
- **System push bar**: Expo push not gated on VAPID; `priority: high` + Android channel `supplify-alerts`; `configurePushPresentation()` at app start; drivers get milestone pushes via linked `drivers.user_id`.
- **Reservations / Host desk**: Host tab + board/create/waitlist under `RESERVATIONS_*`; FOH-only users land on Host.
- **Sidebar coverage**: All restaurant/supplier/driver operational web nav items are **Native** or **Hybrid** (native hub + open-on-web for dense editors). Platform `/app/admin/*` is reachable through the mobile admin hub and remains web-hosted for dense editors.
- **Speed**: default React Query `staleTime` 60s; entitlements/prefs 5m; FlashList + 30s host-desk polling where live.
- **Both apps**: `supplify-mobile` and `supplify-mobile-ios` typecheck clean (`npx tsc --noEmit`).

### Still hybrid (deep edit on web)

Recipe authoring, full loyalty rule builders, warehouse zones, team invites/payroll, bulk import, org billing profile — listed in-app with open-on-web footers.

## 2026-09-12 — Supplier loyalty, customer growth, inventory (mobile)

### SupplierLoyaltyScreen + CustomerGrowthScreen + SupplierInventoryScreen

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added types: `src/types/loyalty.ts`, `src/types/growth.ts`, `src/types/supplierInventory.ts`.
- Added queries: `loyalty.ts` → `GET /api/loyalty/supplier/program`, `GET /api/loyalty/supplier/balances`; `growth.ts` → `GET /api/supplier/growth/metrics`, `GET /api/supplier/growth/customers/prospects`; `supplierInventory.ts` → `GET /api/inventory`, `PATCH /api/inventory/product/:productId` (`availableQty`).
- Added `src/utils/supplierStockStatus.ts` (ported from web supplier stock helpers).
- Added `canViewSupplierGrowth()` to `src/hooks/usePermissions.ts` (owners always; else `GROWTH_VIEW` | `CUSTOMERS_MANAGE`).
- **SupplierLoyaltyScreen**: program status + earn/redeem rules summary; restaurant balances FlashList when `ORDERS_VIEW`; open-on-web footer for program edit (`/app/loyalty`).
- **CustomerGrowthScreen**: metrics stat cards + sponsorship funnel summary; prospects FlashList; open-on-web footer for import/invite/sponsor actions.
- **SupplierInventoryScreen**: stat cards (SKUs, low stock, out of stock); FlashList stock rows with status pills; tap-to-set quantity sheet when `INVENTORY_EDIT` | `INVENTORY_MANAGE` (simple PATCH).
- **Gates**: `SupplierLoyalty` when `CATALOG_VIEW` (matches web `/app/loyalty` sidebar); balances query additionally requires `ORDERS_VIEW` (matches API). `CustomerGrowth` when plan feature `supplier_growth` + `canViewSupplierGrowth`. `SupplierInventory` when plan feature `inventory_management` + `INVENTORY_VIEW`.
- **Discoverability**: More → Operations native rows **Loyalty program**, **Inventory**, **Customer growth**; removed open-on-web rows for inventory and customer growth.
- Program edit, CSV import, prospect invite/connect/sponsor, and inventory adjustments/settings remain web-first (open-on-web footers).
- No API contract changes.

## 2026-09-12 — Recipes list, recipe costing dashboard, guest rewards (mobile)

### Restaurant `RecipesScreen` + `RecipeCostingScreen`

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `src/types/recipes.ts` and `src/services/api/queries/recipes.ts`:
  - `GET /api/recipes` (active list, optional search)
  - `GET /api/recipe-costing/dashboard`
  - `GET /api/recipe-costing/alerts`
- **RecipesScreen**: FlashList of active recipes (name, category, calc status, cost per portion and food cost % when `RECIPES_VIEW_COSTS`); debounced search; pull-to-refresh; open-on-web footer for create/edit.
- **RecipeCostingScreen**: stat cards (active, above target, missing cost, recently impacted); portfolio food cost when costs visible; active alerts list; top highest-cost recipes when `RECIPES_VIEW_COSTS`; link to native recipes list; open-on-web footer for price impact.
- **Gates**: stack routes `Recipes` and `RecipeCosting` when plan feature `recipe_costing` + permission `RECIPES_VIEW` (matches web sidebar + API feature gate).
- **Discoverability**: More → **Recipes & costing** native rows **Recipes** and **Recipe costing**; removed open-on-web **Recipes** row from Also on web.

### Restaurant `ConsumerLoyaltyScreen` (guest rewards)

- **Mobile implemented** in both mobile repos.
- Extended `src/types/consumer.ts` and `src/services/api/queries/consumer.ts`:
  - `GET /api/loyalty/consumer/program`
  - `PUT /api/loyalty/consumer/program` (enable/disable toggle)
- **ConsumerLoyaltyScreen**: program status stat cards; earn/redeem rules summary; fulfillment multiplier summary; enable/disable toggle when `CATALOG_EDIT` | `CATALOG_MANAGE`; read-only hint otherwise; open-on-web footer for full rule editing.
- **Gates**: stack route `ConsumerLoyalty` when `CATALOG_VIEW` (matches web `consumer-loyalty` nav).
- **Discoverability**: More → Guest ordering native **Guest rewards**; removed open-on-web **Guest rewards** row.
- No API contract changes.

## 2026-09-12 — Supplier warehouses + drivers lists (mobile)

### SupplierWarehousesScreen + SupplierDriversScreen

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `src/types/supplierSettings.ts` with `SupplierWarehouse`, `SupplierDriver`, address formatting, and status/linked-user helpers.
- Added `src/services/api/queries/warehouses.ts` → `GET /api/warehouses`.
- Added `src/services/api/queries/drivers.ts` → `GET /api/drivers?active=false` (includes inactive drivers).
- **SupplierWarehousesScreen**: FlashList of warehouses (name, address, default badge, active/inactive pill); pull-to-refresh; footer open-on-web rows for add/edit and zones.
- **SupplierDriversScreen**: FlashList of drivers (name, phone, active pill, linked-user hint, warehouse name); pull-to-refresh; footer open-on-web for add/edit.
- **Gates**: `SupplierWarehouses` when plan feature `warehouses` + `WAREHOUSES_VIEW` (matches web supplier-settings warehouses tab); `SupplierDrivers` when plan feature `driver_management` + `FULFILLMENT_VIEW` (matches drivers API/list intent).
- **Discoverability**: More → **Supplier settings** native rows **Warehouses** and **Drivers**; removed open-on-web **Supplier settings**; **Zones & rules on web** retained (`/app/supplier-settings?tab=delivery`); team invites open-on-web now deep-links `?tab=team`.
- Create/edit deferred to web (list + open-on-web footers) — driver user linking and warehouse zones remain web-only.
- No API contract changes.

## 2026-09-12 — Supplier contract pricing + restaurant guest ordering (mobile)

### Supplier `ContractPricingScreen`

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `src/services/api/queries/contractPricing.ts` → `GET/POST/PATCH/DELETE /api/restaurant-pricing` (list with `status`/`q` filters, create upsert, update price, deactivate).
- Extended `src/types/contractPricing.ts` with supplier `ContractPriceRow` types.
- **ContractPricingScreen**: FlashList of restaurant × product contract rows; debounced search; active/all/inactive filters; tap-to-edit price modal; long-press deactivate; create modal (restaurant + product pickers + price) when `CATALOG_EDIT` or `CATALOG_MANAGE`.
- **Gates**: stack route `ContractPricing` when `CATALOG_VIEW` (matches web sidebar); write actions inside screen require `CATALOG_EDIT` | `CATALOG_MANAGE`.
- **Discoverability**: More → Operations **Contract pricing**; removed open-on-web **Contract pricing** row.

### Restaurant guest hospitality admin

- **Mobile implemented** in both mobile repos.
- Added `src/services/api/queries/consumer.ts` and `src/types/consumer.ts`.
- **ConsumerMenuScreen** (`GET /api/consumer/menu`, `POST/PATCH /api/consumer/menu/items`): category sections + item FlashList; stat cards; pull-to-refresh; tap edit name/price; 86 toggle via `isAvailable`; quick add item when categories exist; open-on-web footer for modifiers/QR/import.
- **ConsumerOrdersScreen** (`GET /api/consumer/orders`, `PATCH /api/consumer/orders/:id/status`): status filter chips; order cards with lines and totals; advance status when `ORDERS_MANAGE`.
- Added `src/utils/consumerOrder.ts` for status labels and next-status helpers.
- **Gates**: `ConsumerMenu` when `CATALOG_VIEW`; `ConsumerOrders` when `ORDERS_VIEW` (matches web `sidebarNavConfig` hospitality add-ons).
- **Discoverability**: More → **Guest ordering** section with native **Guest menu**, **Guest orders**, and **Guest rewards**; recipe costing under **Recipes & costing**.
- No API contract changes — uses existing ERP consumer and restaurant-pricing routes.

## 2026-09-12 — Dispute detail screens (mobile)

### DisputeDetailScreen (restaurant + supplier)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Extended `src/services/api/queries/disputes.ts` with `useDispute(id)` plus mutations: `useReviewDispute`, `useResolveDispute`, `useRejectDispute`, `useCancelDispute` — wired to existing ERP routes (`GET /api/disputes/:id`, `POST .../review|resolve|reject|cancel`).
- Expanded `src/types/disputes.ts` with detail response types and camelCase/snake_case field helpers.
- Added shared `src/features/disputes/DisputeDetailScreen.tsx`: summary, description, line items, credit notes, replacement-order link; supplier actions when `FULFILLMENT_MANAGE`; restaurant cancel when `ORDERS_CREATE` and status `open`.
- **Navigation**: stack route `DisputeDetail` gated on `disputes_returns` + `ORDERS_VIEW` (restaurant) or `FULFILLMENT_VIEW` (supplier); list rows in `DisputesScreen` / `IncomingDisputesScreen` navigate to detail.
- **Notifications**: `notificationNavigation.ts` deep-links dispute alerts to `DisputeDetail` when `referenceId` or `/app/disputes/:id` URL is present.
- No API contract changes.

## 2026-09-12 — Cart preferred delivery date (mobile)

### deliveryDate on checkout (parity with web CartPage)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Updated `useCreateOrder` in `src/services/api/queries/orders.ts` to accept optional `deliveryDate` (ISO `YYYY-MM-DD`) and `notes`.
- Updated `CartScreen.tsx`: Today / Tomorrow / +2 days chips (default Tomorrow); cutoff hint matching web copy; sends `deliveryDate` on `POST /api/orders`.
- Added `src/utils/deliveryDate.ts` helpers.
- No API contract changes — uses existing order create schema.

## 2026-09-12 — Native My Prices + Reports hub (mobile)

### Restaurant contract pricing list (`MyPricesScreen`)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `useMyContractPricing` in `src/services/api/queries/restaurant.ts` → `GET /api/restaurant-pricing/my-pricing` (optional `q`, `supplierId`, `productId` filters).
- Added `src/types/contractPricing.ts` with `MyContractPrice`, summary, and response types.
- **MyPricesScreen**: FlashList of contract lines (supplier, product, your price vs catalog); debounced search; pull-to-refresh; stat cards for line/supplier counts.
- **Gates**: stack route `MyPrices` when `CATALOG_VIEW` **or** `ORDERS_VIEW` (matches web sidebar intent).
- **Discoverability**: More → Orders & sourcing **My prices**; restaurant dashboard quick action; removed open-on-web **My prices** row.

### Reports hub (`ReportsScreen` — restaurant + supplier)

- **Mobile implemented** in both mobile repos.
- Added `src/services/api/queries/reports.ts` and `src/types/reports.ts`.
- **Restaurant** (when `reports` plan feature + `ORDERS_VIEW` | `INVOICES_VIEW`): order volume, spend by supplier, top products via `/api/reports/restaurant/*`.
- **Supplier** (when `reports` plan feature + `FULFILLMENT_VIEW` | `INVOICES_VIEW` | `CATALOG_EDIT`): revenue trend, top restaurants, order volume via `/api/reports/supplier/*`.
- **ReportsScreen**: role-aware tabs; date chips (Last 7 / 30 days); summary StatCards; FlashList rows with text progress bars (no chart library).
- **Navigation**: stack route `Reports` with `withFeatureGate(..., 'reports', ...)` in `RestaurantNavigator` and `SupplierNavigator`.
- **Discoverability**: More → Finance & stock (restaurant) / Operations (supplier); dashboard quick actions; removed open-on-web **Reports** rows.
- No API contract changes — read-only parity with existing ERP report endpoints.

## 2026-09-12 — Restaurant staff members list (mobile)

### StaffScreen (parity with web Staff → Team tab roster)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `src/types/staff.ts` with `StaffMember` and helpers (`staffDisplayName`, `staffStatusLabel`).
- Added `useStaffMembers` in `src/services/api/queries/staff.ts` — `GET /api/staff/members`; query key `staffMembers`.
- **StaffScreen**: FlashList of members (display name, role, status pill); pull-to-refresh; empty state; footer **Manage on web** rows for schedule and (when `STAFF_EDIT` | `STAFF_MANAGE` | `STAFF_INVITE`) invites/payroll.
- **Navigation**: stack route `Staff` gated on `STAFF_VIEW` in `RestaurantNavigator`.
- **Discoverability**: More → **People → Staff** native row; **Also on web → Schedule on web** retained for scheduling/payroll (`/app/staff`).
- **Supplier**: `STAFF_*` permissions exist in supplier org roles but team management uses tenant roles / branch invitations (`/app/supplier-settings`), not `/api/staff/*` (restaurant-only API). No `Staff` stack route in `SupplierNavigator`; supplier More → **Team & invites** open-on-web row when `STAFF_VIEW`.
- No API contract changes.

## 2026-09-12 — Supplier product catalog list (mobile)

### SupplierProductsScreen (parity with web `/app/products` list for suppliers)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `useSupplierProducts` in `src/services/api/queries/supplier.ts` — reuses existing `GET /api/products` with `includeStock=true`; API auto-scopes to the signed-in supplier tenant (no `supplier` query param needed).
- Added `SupplierProductsScreen.tsx`: FlashList of products (name, SKU, price, stock badge, category); debounced search; pull-to-refresh; up to 100 rows per fetch.
- **Capability level**: **Read-only native list** for all users with `CATALOG_VIEW` | `CATALOG_EDIT`. No in-app PATCH (API product update does not expose price/active toggles on PATCH). Users with `CATALOG_EDIT` | `CATALOG_MANAGE` get tap-to-open-web and a header **Web** shortcut for create/pricing/bulk tools; **Bulk import** remains an open-on-web row in More → Also on web.
- **Navigation**: stack route `SupplierProducts` gated on `CATALOG_VIEW` | `CATALOG_EDIT` in `SupplierNavigator`.
- **Discoverability**: supplier dashboard quick action and More → Operations row **Product catalog**; replaced generic open-on-web **Products** row with native navigate when permitted.
- No API contract changes.

## 2026-09-12 — Restaurant inventory adjust operations (mobile)

### Inventory stock adjustments beyond read-only list

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Extended `src/services/api/queries/inventory.ts` with mutations wired to existing ERP endpoints:
  - `POST /api/restaurant-inventory/add` — add stock (`useAddRestaurantInventory`)
  - `POST /api/restaurant-inventory/adjust` — subtract / waste / count correction (`useAdjustRestaurantInventory`)
  - `PATCH /api/restaurant-inventory/:productId` — set quantity or par (`usePatchRestaurantInventory`; exposed for future use)
- Updated `src/types/inventory.ts` with adjustment/waste types and helpers (`inventoryQuantity`, `inventoryParLevel`); list query normalizes API `quantity` / `low_stock_threshold` fields.
- **InventoryScreen**: tap item (when `INVENTORY_EDIT` or `INVENTORY_MANAGE`) opens `InventoryAdjustSheet` modal — Add stock, Remove stock (count correction), or Log waste (WASTAGE + optional `wasteCategory` and reason). Success/error toasts via `ToastProvider`; React Query invalidates inventory + expiry summary on success.
- No API contract changes — client parity with web `InventoryTab` adjust/add flows.

### ReceivingHub screen (parity with web `/app/receiving` pending tab)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `ReceivingHubScreen.tsx`: FlashList of pending receiving orders via existing `usePendingReceiving`; pull-to-refresh; tap opens `Receive` with `orderId`; empty state when queue is clear.
- **Navigation**: stack route `ReceivingHub` gated on `RECEIVING_VIEW` | `RECEIVING_MANAGE` and `receiving_quality` feature gate; `Receive` stack screen retained for single-order confirmation.
- **Discoverability**: restaurant dashboard quick action and More → Orders & sourcing row now open `ReceivingHub` (labeled “Receiving queue”) instead of bare `Receive`.
- No API contract changes — uses existing `/api/receiving/pending-orders`.

## 2026-09-12 — Driver milestone push to linked app user + mobile “Also on web” rows

### Driver-targeted in-app / push on delivery milestones

- **Change (API)**: `notifyDriverDeliveryMilestone` accepts optional `driverId`. When the driver row has `user_id`, the API sends a direct `sendNotification` to that user (`userType: SUPPLIER`) with driver-facing copy (assignment uses “Order #… was assigned to you”; other milestones reuse supplier i18n strings). `driver-fulfillment.service.js` passes `driverId` on assign and status updates.
- **Mobile impact**: No handler changes required — existing ORDER / driver-deliveries deep links apply. Linked drivers with Expo push tokens now receive milestone alerts on assign, out-for-delivery, delivered, and failed.

### Open-on-web portal rows (More tab)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `src/utils/webAppUrl.ts` (maps `EXPO_PUBLIC_API_URL` host → web origin: dev/preprod/prod Supplify domains; localhost → Vite `:5173`; fallback `https://app.supplifyerp.com`).
- Added `src/features/shared/OpenOnWebRow.tsx` — opens ERP routes in the device browser.
- **SettingsScreen**: new **Also on web** section (RBAC + plan gates) for restaurant and supplier web-only features not yet native.
- Architecture docs updated: reservations/host desk is native; remaining dense ERP modules listed as open-on-web.

## 2026-09-12 — Mobile More/settings discoverability (RBAC + plan gates)

### Restaurant + supplier More menus and dashboard quick actions

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- **SettingsScreen (More tab)**: Reorganized restaurant links into Workspace / Orders & sourcing / Finance & stock / Host desk sections; supplier links into Operations + Workspace (notifications, prefs, assistant, subscription). Every stack destination is linked when the user has the matching RBAC permission **and** plan feature (mirrors `withFeatureGate` keys in navigators).
- **Dashboards**: Restaurant and supplier home quick actions now include Assistant, Plan & features, Chat (nested tab nav), and Reservations (restaurant); feature-gated rows hide when the workspace plan lacks the feature.
- **Performance**: Default React Query `staleTime` is 60s in `AppProviders`; notification preferences and entitlements queries use 5m `staleTime`.
- No API contract changes — navigation wiring only.

## 2026-09-12 — Restaurant reservations host desk (mobile)

### Host desk for FOH / reservations staff

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `src/types/reservations.ts` with `ReservationStatus`, `Reservation`, `ReservationTable`, `ReservationWaitlist`, and `ReservationBoardResponse` (ported from ERP web types).
- Added `src/services/api/queries/reservations.ts`: `useReservationBoard`, `useCreateReservation`, `useUpdateReservationStatus`, `useAssignReservationTables`, `useReservationWaitlist`, `usePromoteWaitlist`; query keys in `keys.ts`.
- **Screens**: `ReservationsScreen` (Today/Tomorrow board, status actions via Alert, waitlist promote, 30s refetch) and `CreateReservationScreen` (guest + booking form).
- **Navigation**: `Host` bottom tab (calendar icon) when `RESERVATIONS_VIEW`; FOH-only users land on Host; stack routes `Reservations` / `CreateReservation`; Settings and dashboard quick actions link to reservations.
- **Notifications**: `RESERVATION` deep link already maps to `{ screen: 'Reservations' }` in `notificationNavigation.ts`.
- No API contract changes — uses existing `/api/reservations/*` endpoints.

## 2026-09-12 — Mobile push reliability + notification prefs self-service

### Expo push no longer gated on VAPID

- **Change (API)**: `sendNotification` in `in-app.js` no longer requires `isPushConfigured()` (VAPID keys) before dispatching push. Expo mobile push works when the user has `push_enabled` and the tenant has the `push_notifications` feature; web push still no-ops without VAPID.
- **Change (API)**: `sendExpoPushToUser` now sets `priority: 'high'`, `channelId: 'supplify-alerts'`, and returns `{ sent }` so successful Expo deliveries mark `push_sent` on the notification log (same as web).
- **Mobile impact**: No mobile code change required — improves delivery for already-registered Expo tokens on servers without VAPID configured.

### Notification prefs PATCH is self-service (drivers can save)

- **Change (API)**: `notificationsMutationGuard` allows any authenticated user to `PATCH /preferences` without `SETTINGS_EDIT` / `SETTINGS_MANAGE`. `POST /test` still requires `SETTINGS_MANAGE`.
- **Mobile impact**: Drivers and other low-privilege roles can persist notification toggles from the app.

### Driver notification settings nav fix (mobile)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`: Driver **More** tab exposes **Notification settings** (see entry below for Driver bottom tab navigator).

## 2026-09-12 — WebSocket real-time chat + Driver bottom tab navigator

### Task 1: WebSocket real-time chat (replaces 15-second polling)

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Added `socket.io-client@^4.8.3` to `dependencies` in both mobile `package.json` files.
- Created `src/services/chatSocket.ts` in both repos: singleton Socket.IO client that authenticates via `Cookie: access_token=<token>; refresh_token=<token>` in the handshake `extraHeaders`, matching the server's `resolveSocketUserFromCookieHeader` middleware.
- `ChatThreadScreen.tsx`: added socket `useEffect` that joins the conversation room (`join_conversation` event), listens for `new_message` and invalidates the `['chat', 'messages', conversationId]` query. Polling interval reduced from 15 s to 60 s (socket handles real-time; polling is fallback).
- `ChatListScreen.tsx`: added socket listener on `new_message` to invalidate `['chat', 'conversations']` so the list stays fresh when any conversation receives a message.

### Task 2: Driver App bottom tab navigator with logout

- **Mobile implemented** in both `supplify-mobile` and `supplify-mobile-ios`.
- Created `src/features/driver/screens/DriverMoreScreen.tsx`: displays driver name/tenant/role, "Notification settings" row (navigates to `NotificationPreferences`), and "Sign out" button. Mirrors `SettingsScreen` styling exactly.
- Rewrote `src/navigation/DriverNavigator.tsx`: top-level `createBottomTabNavigator` with three tabs — **Deliveries** (nested `NativeStackNavigator` containing DriverHome, DriverStop, DeliveryProof, ProblemReport, DriverRunSheet, Assistant, NotificationPreferences), **Run Sheet** (DriverRunSheetScreen), and **More** (DriverMoreScreen). Icons: `car-outline`, `document-text-outline`, `person-circle-outline`. Added `DriverTabParamList`. `DriverStackParamList` retains `DriverRunSheet` for backward compatibility with existing `DriverHomeScreen` navigate calls.

## 2026-09-12 — Web-only UX and legal changes (no mobile impact)

### Task 1: Chat in SupplierMobileNav

- Added Chat (`/app/chat`, `CHAT_VIEW`) to `SupplierMobileNav.tsx`, positioned between Orders and Growth.
- **Mobile skipped**: This is the web responsive mobile-nav bar, not the native Expo app navigation. Native apps manage their own tab bars independently.

### Task 2: Socket.IO WebSocket-first transport

- Changed `transports` order in `apps/web/src/lib/socketOptions.ts` from `['polling', 'websocket']` to `['websocket', 'polling']`.
- **Mobile skipped**: Web-only client configuration. Mobile uses Expo push notifications and its own socket client, unaffected.

### Task 3: Remove full cache invalidation on new_message

- Removed `api.util.invalidateTags(['Chat'])` from the `new_message` handler in `useChatRealtime.ts`. The direct cache upsert is kept.
- **Mobile skipped**: Web-only RTK Query optimization. Mobile has its own state management.

### Task 4: Invite modals — email-sent confirmation

- `RestaurantMemberInviteModal.tsx` and `BranchInviteModal.tsx` step 2 now shows an email-sent confirmation ("Invitation Sent" with CheckCircle2, email address, Done / Invite another person buttons) instead of displaying the invite link with a copy button.
- **Mobile skipped**: Web-only modal UI change. No API contract change; the invitation creation endpoint is unchanged.

### Task 5: InviteEmailMismatchCard — user-initiated logout

- `InviteEmailMismatchCard.tsx` now shows a structured mismatch screen ("You're signed in as / This invitation is for") with explicit "Sign out and continue" and "Cancel" buttons instead of a single auto-described button.
- No auto-redirect on mount was present; this is purely a copy/UX improvement.
- **Mobile skipped**: Web-only invite accept flow. Mobile has its own auth handling.

### Task 6: Legal document updates

- Effective date updated to September 12, 2026 in all four legal docs and `LEGAL_PACK_VERSION` bumped to `2026-09-12`.
- Added real-time messaging, GPS/driver tracking, push notification, Expo platform, and data-rights clauses to TERMS, PRIVACY_POLICY, MOBILE_APP_TERMS, and DATA_PROCESSING_ADDENDUM.
- **Mobile skipped**: Legal markdown files are served from the web app. The `LEGAL_PACK_VERSION` string is used in web legal acceptance payloads only; mobile legal acceptance version is managed separately in each mobile repo.

## 2026-09-12 — Expo push delivery implemented; chat email throttling added

### Expo push notification sending (Task 1)

- **Change**: `apps/api/src/services/push.service.js` now actually sends Expo push notifications. `sendExpoPushToUser` iterates over all `expo:*` rows in `push_subscriptions` for a user and fires them via `expo-server-sdk`. Stale `DeviceNotRegistered` tokens are deleted immediately on receipt of a failing ticket.
- `apps/api/src/services/notification/push.js` `dispatchPushNotification` now calls both `sendWebPushToUser` (browser) and `sendExpoPushToUser` (mobile) fire-and-forget in parallel.
- **Mobile impact**: The mobile apps already register tokens and already handle push payloads — no mobile code change needed. This change makes the server start acting on registrations that were previously silently ignored.
- **`expo-server-sdk@^3.7.0`** added to `apps/api/package.json` dependencies.

### Chat email throttling (Task 2)

- **Change**: `notifyMessageReceived` in `apps/api/src/services/notification/templates.js` now fans out per-user instead of calling `notifyTenantUsers`. For each recipient: (a) if the user has an active Socket.IO connection (`user_<id>` room has size > 0), email and WhatsApp are suppressed; (b) if offline, a Redis `SET NX EX 7200` atomic check enforces a 2-hour email rate-limit per user (`chat_email_throttle:<userId>`). Push and in-app notifications are always delivered.
- **Mobile impact**: None — this is a server-side email delivery optimization. Mobile already receives push notifications through the push dispatch path; no payload or contract change.

## 2026-09-12 — Mobile EAS profiles: distinct development / preprod / production

- **Change**: Both `supplify-mobile` and `supplify-mobile-ios` `eas.json` now bake three hosted backends — `development` → `api-dev` / `keycloak-dev` / realm `Supplify`; `preprod` → preprod hosts; `production` → prod hosts. Previously `development` incorrectly pointed at preprod.
- **Git**: iOS repo gains `preprod` and `prod` branches (same promote path as Android + ERP).
- **Docs**: `KEYCLOAK_MOBILE_CLIENT.md` table updated.

## 2026-09-12 — Restaurant delivery location unsavable on mobile (both apps)

- **Symptom**: Saving the restaurant delivery pin from the mobile app always failed with `No delivery location fields to update`, and the form rendered blank even when a pin was already stored.
- **Root cause (mobile)**: `DeliveryLocationScreen` / `useUpdateDeliveryLocation` sent `{ latitude, longitude, label, addressNotes }`, but `PATCH /api/restaurants/me/delivery-location` reads `deliveryLatitude` / `deliveryLongitude` / `deliveryLocationLabel` / `deliveryAddressNotes`. No key matched, so `parseDeliveryLocationInput` rejected every request. Separately, `useDeliveryLocations` typed the response as `{ locations: [...] }` with an `isPrimary` flag, but the API returns `{ restaurant, branches }` with `delivery*` field names — so hydration silently read `undefined` and the form never populated. Web was unaffected because it already used the camelCase contract.
- **Fix (mobile, both repos)**: `DeliveryLocation` retyped to mirror `mapDeliveryLocationRow()`; added `DeliveryLocationsResponse` and `DeliveryLocationUpdate`; the screen now hydrates from `data.restaurant` and sends the `delivery*` keys. Added `useUpdateBranchDeliveryLocation` for the existing branch endpoint (not yet surfaced in the UI).
- **Fix (API, backward compatibility)**: `parseDeliveryLocationInput` now resolves each field through an alias list — camelCase, snake_case, and the bare `latitude` / `longitude` / `label` / `addressNotes` shape — so **already-installed EAS builds start saving without a rebuild**. First defined alias wins; explicit `null` still clears coordinates. Covered by `apps/api/src/services/restaurant-delivery-location.service.test.js` (12 tests).
- **Live tracking audit**: Driver GPS ingest (`POST /api/orders/:id/location`), tracking read (`GET /api/orders/:id/tracking`), `buildTrackingPayload` → `DeliveryTrackingInfo`, and the restaurant/supplier tracking responses were checked field-by-field against both mobile type definitions — these already match; no change needed.
- **Deploy**: API to dev / preprod / prod. Mobile picks up the corrected contract on the next EAS build or Expo update; the API aliases cover builds already in the field.

## 2026-09-12 — Chat messages invisible on mobile (web→app)

- **Root cause (API)**: `apps/api/src/routes/chat/conversations.js` imported socket from `../lib/socket.js` (missing). Realtime `new_message` / read-receipt emits failed on every send (`Cannot find module .../routes/lib/socket.js`). Fixed to `../../lib/socket.js`.
- **Root cause (mobile)**: API returns message `content` and conversation `last_message_preview`; mobile UI read `body` / `last_message`, so threads looked empty even after refresh while in-app notifications still worked. Both Android and iOS now normalize API shapes; send uses `{ content }` (API also accepts `body` alias).
- **Deploy**: Ship API to **dev / preprod / prod**. Mobile needs a new EAS build (or Expo update if JS-only) to pick up the field mapping.
- **Note**: Push channel for chat was `push:false` in preprod logs (in-app only) — separate from this display bug.

## 2026-09-12 — Preprod incident hardening applied to prod

Issues found on preprod and verified/fixed on **production** so they do not recur:

| Issue                                                  | Prod status                                                                       |
| ------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Missing `supplify-mobile` client / redirect variants   | Present; redirects include `supplify://`, triple-slash, package-id; login form OK |
| Broken `supplify-browser-email-otp` flow               | Re-applied; Cookie + forms + email-otp REQUIRED                                   |
| `KC_HOSTNAME` / issuer mismatch                        | `keycloak.supplifyerp.com` / issuer OK                                            |
| Web blank page (`VITE_KEYCLOAK_URL` empty)             | Railway web vars synced; baked bundle has Keycloak URL + `supplify-prod`          |
| OTP from-domain unverified (`preprod.supplifyerp.com`) | Prod already `noreply@supplifyerp.com` (verified)                                 |
| API `KEYCLOAK_CLIENT_SECRET` ≠ Keycloak `supplify-api` | **Fixed** — regenerated + Railway API updated + redeployed                        |
| OTP mail URL/secret wiring                             | `SUPPLIFY_OTP_MAIL_URL` + secrets match API                                       |

- **Mobile code**: release builds hardcode `supplify://auth/callback` (both Android/iOS) so Keycloak never sees wrong redirect variants.
- **Note**: prod `registrationAllowed=false` (invite/admin create only) — unlike preprod self-signup. PENDING users still must finish `/register/complete` on web before mobile.

## 2026-09-12 — Keycloak mobile client + EAS preprod alignment

- **Keycloak**: Added public client `supplify-mobile` (PKCE, `supplify://auth/callback`, post-logout `supplify://auth/logout`) to `deploy/keycloak/realm-export.preprod.json` and `realm-export.prod.json`. Partial-imported into live `keycloak-preprod.supplifyerp.com` / `keycloak.supplifyerp.com` so mobile login no longer returns "Client not found". Verified: auth without PKCE returns `code_challenge_method` error to the app scheme (client present).
- **iOS EAS**: Aligned `supplify-mobile-ios/eas.json` with Android — `preprod` / `preview` / `ios-simulator` / `production` bake `EXPO_PUBLIC_*` API + Keycloak URLs and `supplify-mobile` client id (`220ff61`).
- **Builds**: Android `preprod` APK queued from tip `227435b`: https://expo.dev/accounts/supplify-team/projects/supplify-mobile/builds/01c5457b-7631-4638-9407-21532c2a1302 . iOS `ios-simulator` queued from tip `220ff61`: https://expo.dev/accounts/supplify-team/projects/supplify-mobile-ios/builds/90b35052-5866-40f8-b7f3-b98fcae78497 . iOS **device** `preprod` blocked in non-interactive mode (no Ad Hoc / internal-distribution credentials); run `eas credentials -p ios` then `eas build -p ios --profile preprod` locally once.
- **Docs**: `deploy/railway/*/KEYCLOAK_CLIENT.md` now list `supplify-mobile`; this parity entry records the live sync.

## 2026-09-12 — Android/iOS release audit

- **iOS parity fix**: Restored the empty src/features/supplier/screens/SupplierPromotionsScreen.tsx from the synchronized Android implementation; SupplierNavigator now typechecks on iOS.
- **Shared test fix**: Replaced the unsupported dynamic import of PaymentRequiredError with a static import in both mobile API client tests.
- **Performance**: Catalog product rows in both native repos now use a memoized product-id-to-cart-quantity map instead of scanning the cart for every rendered row, reducing catalog render work from O(products × cart items) to O(products + cart items).
- **Expo/runtime alignment**: Updated both apps to Expo SDK 56 patch-compatible packages; Expo Doctor passes 18/18 checks on Android and iOS.
- **Verification**: Both repos pass sc --noEmit, 19 Jest suites / 65 tests, and static Android/iOS Expo exports. No Xcode or emulator was run.
- **Security note**: npm audit reports 0 high, 0 low, and 17 moderate upstream tooling advisories, now limited to the Expo/xcode/uuid and React Navigation/query-string chains; the patched Metro 0.84.5 override removes the Metro/image-size high findings. Forcing Expo 46 or unsupported major navigation/uuid substitutions would be breaking and was intentionally not applied.

## 2026-09-11 — Production readiness audit

- **Web/API**: Fixed release-gating web regressions (cart price-resolution effect dependency, reservation test mock, address shape assertions, and Arabic locale key/interpolation parity). Added patched production dependency overrides for high-severity advisories (`socket.io-parser`, `fast-uri`, `brace-expansion`, `nanoid`, `sharp`, `nodemailer`) plus compatible `qs`, `uuid`, and `react-router-dom` updates.
- **Mobile**: Skipped — these are web/API dependency, localization, test, and performance-hygiene changes with no mobile API contract, auth, RBAC, notification, feature-flag, or fulfillment behavior change.
- **Verification**: Web typecheck, lint, full suite (128 files / 468 tests), and production build pass. High- and moderate-severity production dependency advisories are clear after upgrading React Router to 7.18.2 and pinning the patched PostCSS selector parser. Full CI passes (API plus 128 web test files / 468 tests), and the production build passes; local Redis/PostgreSQL-backed runtime smoke checks remain environment-gated.

## 2026-09-10 — Docs & QA readiness (manual QA kickoff)

- **Docs**: `docs/qa/regression-checklist.md` extended with 2026-09-10 smoke pack (hospitality, last-order/contract pricing, promotions ad billing, quote inbox v2, FUL POD/multi-WH, RBAC-X, branded 404/500). SETUP-03/NFR-09 migration baseline through `0203`. `testing-guide.md` + `test-coverage-report.md` file counts refreshed (~293 API / ~126 web). Quote supplier routes fixed in `quote-requests.md`. Broken RBAC QA report link retargeted to checklist RBAC-X. Parity log merge corruption in prior web bullet repaired.
- **Mobile:** skipped — documentation and automated test inventory only; no client contract change in this pass.

## 2026-09-10 — Supplier fulfillment, driver, quote inbox & customer growth hardening

- **Fulfillment (API)**: Route mutations now invalidate the 45s dispatch cache (create / add stops / remove stop / update / activate / cancel / build-from-assignments / manual rollover / rollover job) — the dispatch board previously kept showing an order as unassigned for up to 45s after a driver had been routed. `syncDriverAssignment` stamps `scheduled_delivery_date` from the **route's** date instead of `CURRENT_DATE`, so a route planned for tomorrow is no longer treated as overdue by tonight's rollover job. Removing a stop, cancelling a route (`DELETE /routes/:id` **and** `PATCH` with `status=CANCELLED`) and `releaseOrderFromPlannedRoutes` now release the `assigned` driver legs they used to orphan — those legs kept the order sitting in the dispatch board's "assigned" bucket under a driver with no route.
- **Driver (API)**: `reassignDriver` carries `scheduled_delivery_date` forward (it inserted NULL, dropping the order out of the rollover partial index and out of the driver's today list) and deletes the stale stop from the previous driver's live route. Proof of delivery is now **one row per order** (migration `0200`: dedupe + unique index, service uses `ON CONFLICT (order_id) DO UPDATE` with `COALESCE`), so a driver retrying on a flaky connection no longer stacks duplicate proofs that readers picked from arbitrarily. POD submit invalidates the dispatch cache (`has_pod`). POD submit and restaurant POD confirm map `ValidationError` / `ForbiddenError` / `NotFoundError` to 400/403/404 instead of a blanket 500. An empty POD (no photo, no signature, no recipient name) is rejected.
- **Driver management (API)**: `warehouse_id` is verified to belong to the calling supplier on **create and patch** — create only checked existence and patch validated nothing, so a supplier could attach a driver to another tenant's warehouse. The deactivation guard now also counts `rescheduled` legs, and deactivating a driver cancels their `PLANNED` routes (which no one could otherwise start). `DELETE /api/drivers/:id` was an unguarded async handler, so any throw left the request hanging — now wrapped. `PATCH` maps Zod/Validation errors to 400 instead of 500.
- **Quote inbox (API)**: New `POST /api/quote-requests/supplier/inbox/:id/decline`. `declined` was already a valid `quote_request_suppliers.status` but no code path could set it, so a request the supplier could not serve stayed `pending` forever with the restaurant waiting on it. Responses to a closed or cancelled RFQ are now refused. The inbox status filter accepts only supplier-side values (the restaurant-side `open`/`closed`/`cancelled` silently matched nothing), and the endpoint gained `search`, `sort` (`newest` / `oldest` / `needed_by`), whole-inbox `counts` (including unread and urgent) and `viewed_at` read tracking (migration `0202`, which also adds `decline_reason`). `neededBy` is validated as an ISO date — an arbitrary string reached Postgres as a 500.
- **Customer growth (API)**: The sponsorship funnel's `offersCreated` now counts every offer; it counted only rows still sitting in `offered`, so the number shrank as offers were accepted and `offersAccepted > offersCreated` was possible. Added `offersOpen` for the awaiting-reply count. The customer-import error-report CSV is built from client-supplied text and downloaded into Excel/Sheets — every cell is now quoted and leading `=`, `+`, `-`, `@`, TAB and CR are neutralised against formula injection. Prospect and sponsorship `limit`/`offset` are clamped (a negative offset made Postgres throw and surfaced as a 500), and prospects gained `search` across name, email, phone and contact person.
- **Web**: Quote inbox rebuilt — status tabs with live counts, debounced restaurant search, sort control, urgency badges (overdue / due today / due in N days), unread markers, inline decline, and pagination. The response page now locks with an explanation when `canRespond` is false, refuses to submit a line marked available with no unit price, and offers decline. The growth page renders the sponsorship funnel that the API had always returned but nothing displayed, and formats revenue through `formatCurrency` instead of string-concatenating a currency code. The POD dialog disables save until there is a photo, a signature or a recipient name, matching the new server rule.

- **Mobile (Android + iOS)**: **Implemented in both repos.** `SupplierQuoteInboxEntry` gains `declineReason` / `viewedAt` / `respondedAt`; new `SupplierQuoteInboxCounts` and `SupplierQuoteInboxResponse`; `SupplierQuoteRequestDetail` gains `canRespond` / `quoteRequestStatus` / `declineReason` / `createdAt`. `useSupplierQuoteInbox` takes typed `status` / `search` / `sort` and returns the counts envelope; new `useDeclineSupplierQuoteRequest`. The supplier quote inbox screen gained status tabs with counts, search, urgency and unread affordances, and a confirmed decline action. The driver POD flow already required a photo before confirming, so the new empty-POD rejection is compatible with both apps unchanged.
- **Verification**: `apps/api` full suite 1586 passed / 4 failed — all 4 failures (`register-cron-jobs`, `assistant.routes`, `auth.routes`) belong to a concurrent session's in-flight reservations/assistant work, none touch these files. Web: the affected suites pass (quote inbox 5, fulfillment 17) and every file changed here typechecks clean. Android `tsc --noEmit` passes; iOS reports one unrelated pre-existing `SupplierPromotionsScreen` export error from that same concurrent promotions work.
- **No new env vars, feature keys, permission keys or roles** — decline reuses `ORDERS_MANAGE`, the inbox reuses `ORDERS_VIEW`.

## 2026-09-10 — RBAC + supplier warehouse dispatch correctness

- **RBAC (API)**: Restaurant finance invoice/statement/expense routes now require `INVOICES_VIEW`; restaurant deals routes require `ORDERS_VIEW` or `CATALOG_VIEW`. Tenant Owner permission list includes `RECIPES_*`. Org Owner `"ALL"` resolves via the same `getAllPermissionsForTenantType()` as tenant Owner. API `requirePermission` / `requireAnyPermission` Owner bypass aligned with web (`Owner`, `Org Owner`, legacy owner codes). Manage-wildcard parity for `_SEND` / `_IMPORT` / `_VIEW_COSTS`. Assistant router gated by `ai_platform` + baseline workspace view permissions; assistant tools use `rolesIncludeOwner`. Restaurant tracking/POD/confirm require `ORDERS_VIEW`/`RECEIVING_*`/`ORDERS_EDIT`. Price mutations require `CATALOG_EDIT`.
- **RBAC (web)**: Quote routes, dashboard, command center, run sheet, driver deliveries, fulfillment, inventory wrapped with `RequirePermission`.
- **Warehouses (API+web)**: Single-WH Silver (`warehouses` feature) now enters warehouse inventory mode (not only Gold `multi_warehouse`). Default warehouse assignment skips inactive IDs (including stale `default_warehouse_id` fallback). Manual assignment dispatch commits reserved stock + supplier ownership check. Atomic warehouse reassignment (release old + reserve new). Multi-WH driver assign creates one driver leg per open warehouse assignment; delivery/fail is per-leg (order DELIVERED only when all legs terminal). Zone routing fail-closed with postal/radius/polygon matching; routing rules skip inactive warehouses. PATCH deactivate / set-default require active WH. Dispatch board exposes warehouse badge; warehouse list returns stock aggregates + inventory lines; set-default wired in settings UI; routing simulate accepts postal / empty items; picking tab shows assigned warehouse.
- **Mobile:** **Android + iOS updated** — `DispatchOrderCard` includes warehouse fields; fulfillment dispatch cards show dispatch warehouse. Optional follow-up: driver assign body may include `warehouse_assignment_id` / `assign_all_warehouse_legs` and response may return `assignments[]` for multi-WH; existing single-`assignment` clients remain compatible. Mobile already consumes `tenantPermissions` from `/auth/me` (Owners now correctly include recipes).

## 2026-09-10 — Hospitality excellence (reservations + supplier last-order)

- **Reservations (API+web)**: `NO_SHOW` status; guest CRM-lite; occasion/allergies/source; blackouts; booking policy meta (party limits, cancel window, deposit policy); T-24h/T-2h reminders + review invites cron; reservation-linked reviews (`restaurant_reviews.reservation_id`) with staff reply inbox; public manage review flow.
- **Supplier last-order (API+web)**: `last_order_mode` none|cutoff with absolute time or minutes-before-window + rollover days; cart `deliveryDate` persisted as `customer_order.requested_delivery_date` after rule resolution; supplier Business settings UI.
- **Guest menu (API+web)**: allergen + dietary tags (`0201`), dietary filters, QR download/share on MenuAdminPage, badges on MenuItemCard.
- **Staff/kitchen**: 86 (mark unavailable) from guest-order kitchen board (`ConsumerOrdersPage`) when `CATALOG_EDIT`.
- **Mobile:** **skipped for now** — FOH reservations and public booking remain web+portal; B2C guest menu has no mobile diner app; supplier last-order is a new contract mobile checkout must adopt (`deliveryDate` + surface rolled delivery) before live cutoffs on mobile. No native host/guest reservation surface yet. Follow-up required on both Expo repos when enabling mobile ordering cutoffs.

## 2026-09-10 — Promotion ad disputes + create preview + featured pay UX

- **API**: Stripe webhook `POST /webhooks/stripe` for chargebacks; `handlePromotionAdDisputeByProviderPaymentId` pauses boosts / cancels featured; migration `0203` adds `disputed` payment statuses.
- **Web**: Pay-activation + featured purchase send `idempotencyKey`; deal create dialog shows restaurant-facing preview; admin featured panel Refund; featured panel Pay now for pending.
- **Mobile**: **skipped** — Android/iOS already send idempotency keys on pay/purchase; dispute handling is server webhook-only; create-preview is web-only UX. No native contract change.

## 2026-09-10 — Audience targeting correctness (types + areas)

- **API**: Shared `restaurant-targeting` helpers normalize business types (legacy `restaurant` → `casual_dining`), match areas against city/area/region/street/delivery label, and copy deal targeting into boost `target_audience` on publish. Restaurant create/update persist `business_type` (normalized) and `address.area`.
- **Web**: Restaurant Business profile saves business type + area/neighborhood; deal targeting pickers use the same canonical type list.
- **Mobile (Android + iOS)**: Create-deal screens already send `targetRestaurantTypes` / `targetAreas` with the same canonical types. Restaurant profile edit for type/area remains **web-only** (mobile delivery location screen does not own business taxonomy); no native change required this pass beyond existing create-deal audience UI.
- **Docs**: `docs/features/deals-and-promotions.md` targeting section updated.

## 2026-09-10 — Supplier promotions ad billing (boosts + featured)

- **API**: Boost pay-activation and featured placement purchase now create `billing_invoice` rows (`deal_boost` / `featured_placement`), charge via gateway with `billing_payment.invoice_id`, and refuse silent waive when `PAYMENTS_MODE=live`. Stripe registers when `STRIPE_SECRET_KEY`/`PAYMENTS_SECRET_KEY` is set. Admin mark-paid + refund endpoints for boosts; featured pay + admin refund. Admin insights expose real ad spend. Deal analytics include `adSpend` / `attributedGmv` / `roas` / `costPerOrder`.
- **Web**: Admin Deals insights show ad spend / order GMV / open ad invoices; Mark paid + Refund boost actions. Supplier create flow targets restaurant types + areas; analytics dialog and performance summary show ROAS.
- **Mobile (Android + iOS)**: Implemented supplier Deals & boosts stack — list/pay-activation (402 `PaymentRequiredError` distinct from account lock), create deal with `targetRestaurantTypes`/`targetAreas`, analytics ROAS fields, featured purchase/pay. Dashboard quick action + `promotions` feature gate. Track enabling `PAYMENTS_MODE=live` only after Stripe keys + payment method on file.

## 2026-09-09 — Contract prices always win for the restaurant

- **Correctness (API)**: Scheduled quick-list order creation now uses `resolveProductPricesBatch` (same as checkout) and snapshots `pricing_source` / `contract_price_id` / `default_catalog_price` on `order_item`. Catalog list price no longer bills restaurants with active contracts.
- **Web**: Cart re-resolves all lines after rehydrate so stale localStorage catalog prices cannot stick; supplier detail product cards use `ContractPriceDisplay` (“Your price” + strikethrough list).
- **Mobile (Android + iOS)**: Product types include `pricing_source` / `catalog_price`; catalog badge shows **Your price** only when `pricing_source === 'CONTRACT_PRICE'` (was incorrectly shown for every priced SKU); cart calls `POST /api/restaurant-pricing/resolve` on open and labels contract lines.
- **Verification**: `scheduled-orders.service` contract-price unit test; mobile typecheck expected after client updates.

## 2026-09-07 — Branded 404/500 pages, broken-link fixes, admin analytics correctness

- **Web UX**: New Supplify-branded 404 (`*` catch-all) and 500 (router `errorElement`) pages (`apps/web/src/pages/ErrorPages.tsx`), EN+AR. `LegalFooterLinks` now i18n'd via `Trans` (was hardcoded English). Privacy policy already existed at `/legal/privacy_policy`.
- **Broken links (web)**: notification fallback `/app/notifications` → `/app`; stale Header title-map entries removed; reorder-assistance and expiry links retargeted to `/app/restaurant-inventory`; deep-link params wired (`/app/orders?restaurant=`, `/app/products?supplier=`, `/app/fulfillment?tab=`, `/app/restaurant-inventory?tab=`); tenant-aware upgrade CTA in AssistantFab; SPA `Link`/`navigate` instead of full reloads; hash-anchor scrolling added in Layout.
- **Admin analytics (API+web)**: MRR/ARR count ACTIVE only and include yearly-only plans; subscription counts wired to correct columns; reservations week bounded; health `recentApiErrors` limited to 24h and past-due billing downgraded to Degraded; conversion-stats window key reflects `days`; audit limit/offset clamped and UTC-consistent date bounds; tenant lists deduped via LATERAL; usage-meter over/near-limit restricted to current period; `/admin-dashboard/subscriptions` paginated (default 200, cap 500); promotions `/admin/pending` LIMIT 100 and `/admin/deals/insights` 90-day window + 180s cache; finance top-tenants include suppliers with tenant names (camelCase).
- **Mobile:** skipped — admin dashboard has no mobile surface; link/error-page changes are web-only UI. No shared type or client-contract changes affecting mobile.

## 2026-09-07 — Public endpoint perf pass (caching, parallel queries, indexes)

- **Perf (API)**: `columnExists` results cached per process; public supplier catalog column checks and products/count/categories queries parallelized; `Cache-Control` added to anonymous public GETs (restaurant/supplier profiles, public products, resolve-host, consumer menu); `/uploads` static served with 1y immutable; migration `0196` adds `product (supplier_id, name)` and `(supplier_id, category)` indexes.
- **Perf (web)**: Vite es2022 target + prod console strip, React Query defaults (60s staleTime, no focus refetch), nginx gzip level 6 + no-cache index.html; RegisterComplete/LegalReaccept/Invite/BranchInvite pages, ConsumerShell, and the custom-domain catalog page moved out of the eager bundle (lazy chunks); `loading="lazy" decoding="async"` on list/grid images; logo `fetchpriority=high`; `ProductCatalogRow` memoized.
- **Mobile:** skipped — no API contract, auth, RBAC, or type changes; response bodies unchanged (headers only). Mobile clients benefit transparently from HTTP caching.

- **Correctness**: Restaurant create accepts only `DRAFT`/`PLACED`; stock reserved only for `PLACED`; checkout requires follow/prior-order (parity with product detail); WH-mode inventory list is product-anchored (includes WH-only SKUs).
- **Perf**: Supplier low-stock dashboard preview uses SQL LIMIT 3 (no full catalog scan); dashboard summary cache invalidated on order create.
- **Mobile:** Cart already sends `status: 'PLACED'`. New validation errors if ordering from unfollowed suppliers — no type/shape change required. Android/iOS source unchanged this pass.

## 2026-09-02 — In-stock catalog page fill

- **Correctness**: `GET /products?inStock=true` scans ahead with authoritative stock overlay so offset pages fill to `limit` instead of shrinking after post-filter.
- **Mobile:** skipped — mobile catalog uses `includeStock`, not `inStock` filter; server pagination semantics only.

## 2026-09-02 — Checkout blocklist + catalog/dashboard/fulfillment correctness

- **Correctness**: Restaurant checkout rejects blocklisted suppliers; product list hides blocklisted suppliers; restaurant dashboard `totalProducts` scoped to followed/non-blocked; fulfillment `deliveredToday` counts distinct orders (no route+PoD double-count).
- **Perf/hardening**: Notification list cache invalidates all pages via prefix; mark-read requires `user_type`; product COUNT skips price LATERAL unless price filters apply.
- **Mobile:** skipped — server enforcement/metrics only; response shapes unchanged (blocklist now matches search/detail).

## 2026-09-02 — Chat unread correctness + notification/email health cuts

- **Correctness**: Deal-message path uses `getOrCreateConversation` (participant backfill); per-message read decrements `conversation_participant.unread_count`; support initial message uses tenant `sender_id` so unread does not self-increment.
- **Perf**: Notification list reuses shared unread COUNT cache; admin email 24h stats + health failures cached 60s (overview/summary/health share).
- **Mobile:** skipped — server-side chat/notification/admin fixes; response shapes unchanged.

## 2026-09-02 — Supplier profile LATERAL stats + admin conversion query cut

- **Correctness**: `GET /suppliers/:id/statistics` excludes DRAFT/CANCELLED from order count; spend and AOV use delivered line totals only.
- **Perf**: Supplier-by-id product_count/avg_price via LATERAL (aligned with catalog list); admin `conversion-stats` collapses ~10 scans into windowed event counts + top feature/limit queries.
- **Mobile:** skipped — no mobile client uses supplier statistics; conversion-stats is admin-only.

## 2026-09-02 — Supplier restaurants stats + search blocklist + invoice detail

- **Correctness**: Supplier restaurant list aggregates order/spend via supplier line items; search products honor blocklist; invoice detail uses LATERAL paid sum (no payment JOIN+GROUP BY).
- **Perf**: RestaurantsPage drops 1000-order includeItems fetch; search suppliers use LATERAL product_count.
- **Mobile:** skipped — web supplier cockpit / search / invoice detail paths.

## 2026-09-02 — Quote list aggregates + checkout feature dedupe + test repair

- **API**: Quote request lists use LATERAL count aggregates; checkout dedupes `multi_warehouse` feature resolve by billing tenant.
- **Tests**: Products inStock/detail and supplier command-center mocks aligned with warehouse stock SoT.
- **Mobile:** skipped — no mobile client contract change.

## 2026-09-02 — Restaurant detail correctness + supplier/invoice list perf

- **Correctness**: Public catalog branding gate now calls `isFeatureEnabled(tenantId, tenantType, featureKey)` with correct arg order. Restaurant detail loads one restaurant + restaurant-scoped orders; supplier revenue uses line totals for that supplier only.
- **Perf**: Supplier catalog list uses LATERAL aggregates (product_count/avg_price/featured) instead of correlated subqueries; invoice list uses LATERAL payment sum (no JOIN+GROUP BY).
- **API**: Orders list accepts optional `restaurant` UUID filter for supplier/admin scopes.
- **Mobile:** skipped — restaurant detail over-fetch and supplier browse/invoice list are web cockpit paths; additive `restaurant` order filter unused by mobile.

## 2026-09-02 — Reorder suggestions + deal detail + Quick Lists fetch cuts

- **API**: `GET /restaurant-inventory/reorder-suggestions` rewritten to candidate filter + aggregated movement CTEs (no per-SKU correlated scans); LIMIT 50; prefer order-item last qty for suggestions.
- **API**: `loadDealDetailForRestaurant` loads one deal by id instead of scanning the full boosted catalog.
- **Web**: Quick Lists product picker loads only when dialog opens (`limit: 50` + server `q`).
- **Mobile:** skipped — dashboard reorder widget / deal detail / Quick Lists picker are web cockpit paths; mobile inventory/reorder screens unchanged.

## 2026-09-02 — Client MOQ/pack cart UX + amendment stock/totals

- **API**: Product list/detail expose `moq`, `order_multiple`, `supplier_minimum_order_amount`. Accepted order amendments release then re-reserve stock and preserve promotion discounts when recalculating totals. Supplier low-stock dashboard/command-center use warehouse-aware `listSupplierStockDisplay`.
- **Web**: Shared `orderQuantityRules` snaps cart qty to MOQ/pack; cart validates before place; catalog add defaults to MOQ.
- **Mobile (Android + iOS)**: Same rules in cart store, CatalogScreen MOQ hints, CartScreen step/validate before checkout. Types extended on `Product`.

## 2026-09-02 — Documentation currency audit (ERP docs only)

- **Docs**: Refreshed living onboarding, RBAC, feature catalogs, env/ops, API route inventory, and strategy count claims against current code (`permission-keys.js` 56 keys, `feature-keys.js` 27/26, 196 migrations, 657 discovered routes).
- **Mobile:** skipped — documentation-only; no API, auth, RBAC, or client-contract change.

## 2026-09-02 — Catalog stock authority + inventory list filters

- **Bugfix**: Product catalog/detail stock now overlays warehouse inventory when multi-warehouse is active (fail-closed: missing WH row → 0), matching checkout authority.
- **Perf**: Restaurant inventory list supports server-side `q` / `status` / `supplierId` / `category` + pagination + summary counts; web InventoryTab no longer loads 500 rows to filter client-side.
- **Admin**: Overview extras reuses parent health errors instead of a duplicate health fetch.
- **Mobile**: API additive query params only; default list behavior unchanged. Optional follow-up to pass filters from mobile inventory screens. Android/iOS source unchanged this pass.

## 2026-09-02 — Speed + correctness hardening (API)

- **Security**: Parameterized restaurant finance `/expenses` period filter (removed SQL string interpolation).
- **Checkout correctness**: Order create now enforces product MOQ / pack multiples and supplier `minimum_order_amount` server-side (`order-quantity-rules.js`). Mobile already surfaces API `ValidationError` messages; optional client-side MOQ UX can follow without contract change.
- **Performance**: Supplier order list rewritten to `EXISTS` (no `DISTINCT` item joins); unscoped catalog stock uses `LATERAL` inventory; entitlements usage refresh window raised to 180s; dispatch board bucket limit 200 + cache invalidation on driver assign/status/reassign; grace-period account lock now invalidates subscription caches; legacy stock release batched via `unnest`; web Orders list no longer embeds line items.
- **Mobile action**: No API client shape change required. Confirm cart/checkout screens display the new validation messages. Android/iOS source unchanged this pass.

## 2026-08-21 — Production ship hardening (web/API pass)

- **API/Web**: RBAC tenant checks, warehouse stock source-of-truth/fail-closed ordering, deal-boost payment activation through the existing stub/manual gateway, and settings dead-button cleanup.
- **Mobile**: Deferred by explicit request for this pass. Android and iOS repositories were not changed; mobile parity follow-up is required before adding mobile deal-boost payment UI or relying on the tightened tenant behavior.
- **Safety**: Sponsorship, featured placement, invoice payment, subscription checkout, and gateway providers remain unchanged.

## 2026-08-21 — Transactional email redesign (API-only)

Stripe-like shared email layout, OTP code hero, optional detail strips, and EN/AR copy polish for high-traffic templates (`layout.js` / `registry.js` / `emails.json`).

- **Mobile:** skipped — emails are server-rendered by the API; no mobile client contract change.

## 2026-08-14 — Supplify Assistant (AI chatbot)

- **API**: New `/api/assistant` tool-calling chatbot (read-only). Migration `0195_assistant_conversations.sql`. Gated by `ai_platform` + `AI_ENABLED`.
- **Web**: Floating Assistant FAB + Sheet (not human Chat). Types in `apps/web/src/types/assistant.ts`.
- **Mobile (Android + iOS)**: Assistant screen with `ai_platform` feature gate; entry from More (restaurant/supplier) and driver Tools. API client + types synced in both repos.
- **Admin mobile skip**: Admin overview tools remain web-only; `AdminNavigator` stays deferred (no mobile admin surface).
- **Docs**: `docs/features/ai-assistant.md`.

## 2026-08-11 — iOS EAS project link and simulator build

- **Auth unblock**: Expo/EAS login completed as `ghadimdallal` (owner on `supplify-team`).
- **EAS project**: Created and linked `@supplify-team/supplify-mobile-ios` (`projectId` `34a9b878-8cde-4fc8-8321-2790db6e8dd4`) in `supplify-mobile-ios/app.json`.
- **Simulator binary**: `ios-simulator` EAS build **FINISHED** and artifact inspected on Windows (`Supplify.app` with Hermes, `main.jsbundle`, Expo Location/Notifications frameworks, bundle id `com.supplify.mobile`): https://expo.dev/accounts/supplify-team/projects/supplify-mobile-ios/builds/60da2790-2544-4161-a928-f7aa3c9897dd
- **Device / TestFlight still blocked**: `preview` / `production` iOS builds need interactive Apple credential setup (`eas credentials -p ios`). No app contract or API change; mobile source parity unchanged.
- **Skip reason for Android**: Distribution/config change is iOS-repo EAS metadata only; `supplify-mobile` Android client behavior is unaffected.

## 2026-08-09 — iOS release gate and mobile entitlement contract

- **Repository parity**: Audited both standalone mobile repositories. Restaurant, supplier, and driver application source remains synchronized; the iOS checkout is an Expo SDK 56 application rather than the obsolete Capacitor scaffold described by its former README.
- **Entitlements contract**: Mobile now unwraps `GET /api/subscriptions/entitlements` from `data.entitlements`. Feature values preserve booleans and tier strings instead of incorrectly assuming a top-level `Record<string, boolean>`.
- **Plan-aware UX**: Added a Plan & features screen and feature gates for chat, receiving, quick lists, finance, inventory, deals, disputes, supplier fulfillment, and push registration. The API remains the enforcement authority; unavailable mobile screens now explain plan access before issuing gated domain requests.
- **Billing deep links**: `SUBSCRIPTION` / `BILLING` events and `/app/settings?tab=subscription` notification payloads route to mobile Plan & features instead of notification preferences.
- **Expo release health**: Aligned `expo`, `expo-image-picker`, `expo-location`, and `expo-notifications` to the SDK 56 compatibility matrix; removed the unsupported Metro `server.host` option; restored `.expo/` ignore coverage in iOS; synchronized the iOS env example and local Keycloak default to port `8180`.
- **Verification**: iOS TypeScript, 18 Jest suites / 60 tests, Expo Doctor 18/18, and production Hermes export pass. Android received the same contract, feature, navigation, dependency, and Metro changes.
- **Native distribution boundary**: Simulator/TestFlight/App Store signing still requires the organization's Expo project link and Apple credentials; those secrets are not stored in source control.

## 2026-08-06 — Standalone mobile repository consolidation

- **Repository boundary**: Removed the retired Capacitor `com.supplify.driver` shell, generated Android project, native bridge, Gradle release plumbing, and old APK/AAB outputs from `apps/web`. No native mobile application source remains in the ERP.
- **Android**: The complete operational app is `C:/myProjects/supplify-mobile`.
- **iOS**: The independent parity app is `C:/myProjects/supplify-mobile-ios`.
- **ERP retained**: API contracts, browser/PWA driver UI, browser geolocation, dispatch, tracking sessions, maps, and telemetry storage remain shared backend/web functionality.
- **Permission policy**: Both native apps request foreground location only; persistent background tracking, microphone recording, and Android system-overlay access are not requested.

## 2026-07-01 — Recipe Costing (web-only)

- **Scope**: Restaurant purchasing-linked recipe costing at `/app/recipes`, `/app/recipe-costing`, `/app/recipe-costing/price-impact`. APIs at `/api/recipes` and `/api/recipe-costing`. Plan feature `recipe_costing` (Gold+ restaurant tiers).
- **Reason**: Menu profitability and supplier price impact are finance/operations workflows suited to the web cockpit. Kitchen staff can view instructions via `RECIPES_VIEW` without costs unless granted `RECIPES_VIEW_COSTS`. Supplier users have no access.
- **Migration**: Run `0186_recipe_costing.sql` and `npm run db:sync-roles` before use.
- **Types**: `apps/web/src/types/recipes.ts` for future mobile.

- **Scope**: Emil design-eng motion pass on ERP shell (supplier, admin, fulfillment, staff, login): shared Sheet/Tooltip/Popover/Command primitives, Sonner toasts, motion tokens, skeleton unification.
- **Reason**: Visual polish and perceived performance on web; no API or behavioral changes. Consumer B2C polish deferred to a follow-up pass. Mobile unchanged.

- **Quote requests / RFQ**: Implemented on web only (`/app/quote-requests`). API at `/api/quote-requests`. Types in `apps/web/src/types/index.ts` for future mobile.
- **Supplier mini-store**: Public page `/supplier/:slug` + public API. Mobile not in scope for v1.
- **Reason**: Operational procurement RFQ and public catalog browsing are web-first; mobile can adopt APIs later without blocking web release.

## 2026-06-15 — Bulk product image import (web-only)

- **Scope**: Supplier bulk catalog image import (ZIP by SKU, ZIP + mapping CSV, and `image_url` via product CSV) on `/app/products` → **Import Product Images**. API at `/api/supplier/products/images/import/*`.
- **Reason**: Large ZIP uploads, multi-step preview/confirm, and background job polling are supplier catalog-management workflows suited to the web cockpit. Mobile v1 focuses on operational ordering and fulfillment; suppliers can manage images on web. APIs and types exist in `apps/web` for a future mobile catalog-admin pass if needed.
- **Migration**: Run `0168_catalog_image_import.sql` before using Import Product Images in deployed environments.
- **Docs**: [bulk-product-image-import.md](../features/bulk-product-image-import.md)

## 2026-07-23 — Branch accounts / org / central purchasing foundation (web-first)

- **Scope**: Branch Account link invitations (`bal`), org lifecycle (deactivate/reactivate/unlink), org reports overview, central purchasing draft foundation, warehouse stock overlay + fail-closed reserve. Migration `0191_branch_account_link_invitations.sql`.
- **Reason**: Org admin and multi-location billing workflows are web cockpit surfaces. Mobile can consume APIs later; document before shipping UI-only org features to mobile.
- **Central purchasing**: Foundation only (drafts + submit) — not full line-item catalog UX.

## 2026-07-23 — Supplier-paid sponsorship lifecycle (web-only)

- **Scope**: Offer → restaurant plan select/accept → supplier `billing_invoice` charge (stub/manual gateway) → schedule after trial → activate → complete → restaurant-funded renewal. APIs under `/api/supplier/growth/sponsorships*`, `/api/restaurant/growth/sponsorship-offers*`, admin reconcile/manual-pay/refund. Migration `0192_supplier_sponsorship_lifecycle.sql`.
- **Reason**: Financial consent, invoice payment, and admin reconciliation are web cockpit workflows. Mobile remains metrics/invite-capable later; no mobile sponsorship accept/pay UI in this release.
- **Honesty**: Not PSP-live until a real payment gateway replaces stub/manual.

## 2026-06-15 — Supplier customer growth (web-only)

- **Scope**: Supplier customer import, referral invites, sponsored onboarding, and growth dashboard at `/app/customer-growth`. APIs at `/api/supplier/growth/*`, `/api/growth/referral/:token`, `/api/restaurant/growth/connection-requests`.
- **Reason**: CRM-style bulk import, invite link sharing, and admin growth configuration are web-first supplier acquisition workflows. Mobile can consume metrics API later.
- **Migration**: Run `0169_supplier_growth_program.sql` before using customer growth features.
- **Platform trial**: Free trial default raised to **30 days** platform-wide (admin range 7–90).

## 2026-06-17 — Supplier Ops Wave 2 (web-first)

- **Run sheet**: `/app/run-sheet` — daily ops brief (pick queue, deliveries, receivables, shortages). API `GET /api/supplier/run-sheet`.
- **Pick lists / waves**: Fulfillment → Pick lists tab; API `/api/fulfillment/waves/*`.
- **Collections reminders**: Receivables panel + cron `collections-reminders`; migration `0176_invoice_reminder_log.sql`.
- **POD photo + signature**: `ProofOfDeliveryDialog`, presign upload, restaurant confirm.
- **Excel import**: `.xlsx` on product bulk upload (server-side SheetJS).
- **Warehouse delivery zones**: Settings → Warehouses → Manage zones.
- **Quote price lock**: `QUOTE_PRICE` on checkout from RFQ compare; migration `0178_quote_price_lock.sql`.
- **Accounting export**: Supplier invoice/payment CSV + QuickBooks from `/api/supplier/invoices/export*`.
- **Route optimization**: `POST /api/fulfillment/routes/:id/optimize` (nearest-neighbor; Mapbox optional later).

**Mobile**: Run sheet, pick lists, POD capture, and route optimize are **high priority** for `supplify-mobile` driver/warehouse flows. Excel import and zones remain web-first.

**Migrations**: `0176`–`0179` before deployed use.

## 2026-06-17 — Arabic localization (web-only)

- **Scope**: English + Arabic UI via i18next on web — language switcher in header, RTL `dir` on `<html>`, eager `common`/`navigation` bundles, lazy `auth`/`settings`, locale persistence in `localStorage` (`supplify.locale`), Arabic-aware `Intl` formatting for dates/currency/numbers.
- **Docs**: [ARABIC_LOCALIZATION_I18N.md](../features/ARABIC_LOCALIZATION_I18N.md)

## 2026-06-17 — Restaurant payables, relationship UX, multi-supplier checkout (web-first)

- **Payables panel**: `GET /api/restaurant-finance/payables` + `RestaurantPayablesPanel` on restaurant Invoices (mirror supplier receivables).
- **Connection requests**: Restaurant inbox on `/app/suppliers` — `GET/POST /api/restaurant/growth/connection-requests/*`.
- **Block supplier**: `POST/DELETE /api/suppliers/:id/block` on supplier detail; `is_blocked` on supplier profile.
- **Multi-supplier cart preview**: Checkout shows N orders before confirm (backend already split per supplier).
- **Quote price lock hardening**: Checkout rejects stale quote locks with clear validation error.
- **Reason**: Accountant/purchaser workflows and supplier relationship management are web cockpit features. Mobile can consume payables API and connection-request endpoints in a later restaurant finance pass.

## 2026-06-18 — Mobile v1 parity release (supplify-mobile)

- **Scope**: Full acceptance-criteria parity for driver, restaurant, and supplier roles in `supplify-mobile` — chat, quick lists, invoices/statement, inventory, disputes, run sheet, pick lists, fulfillment dispatch (assign/reassign/rollover), photo POD, route optimize, branch picker, entitlements, offline banner, toast errors.
- **Native push**: `POST/DELETE /api/push/devices` for Expo push tokens (extends existing VAPID web subscribe in `push.routes.js`). Mobile registers via `expo-notifications`; delivery fan-out may require ops configuration.
- **QA**: [MOBILE_QA_CHECKLIST.md](../../supplify-mobile/docs/mobile/MOBILE_QA_CHECKLIST.md) in mobile repo; EAS `preview` profile for internal TestFlight / Play testing.
- **Still web-only**: Arabic i18n, admin, bulk CSV import, loyalty program setup, accounting export, delivery zone CRUD.

## 2026-06-18 — Restaurant inventory bulk import (web-only)

- **Scope**: Restaurant CSV bulk stock import on `/app/restaurant-inventory` — template download, preview, confirm. API `POST /api/restaurant-inventory/import/preview` and `/import` (`restaurant-inventory-import.service.js`).
- **Reason**: Multi-step CSV preview/validation and desktop file workflows match the web cockpit. Mobile v1 has no equivalent bulk-import UI; restaurants can adjust stock on web or use per-line add/adjust flows on mobile when parity is added.

## 2026-06-18 — Supplier B2B loyalty program page (web-only)

- **Scope**: Supplier loyalty configuration stub at `/app/loyalty` (`LoyaltyProgramPage`); APIs at `/api/loyalty/supplier/program` and balance endpoints. RTK types in `apps/web/src/services/api/endpoints/loyalty.ts`.
- **Reason**: B2B loyalty program setup and balance review are supplier catalog/CRM cockpit workflows (web-first). Consumer-facing loyalty remains separate (`/app/consumer-loyalty`). Mobile can adopt supplier loyalty APIs in a later supplier CRM pass.

## 2026-07-15 — AI-assisted restaurant Smart Reorder (web-first, additive API)

- **API additive only**: New `POST /api/restaurant-inventory/reorder-assistance/ai-recommend` (batch LLM decisions with forecast fallback) and `POST .../feedback`. `GET /reorder-assistance` is unchanged in behavior (no LLM in the list path). Response fields on suggestions (`leadTimeDays`, `moq`, etc.) are additive.
- **Mobile**: Can ignore `ai-recommend` / feedback and new AI source labels until a later pass. Existing mobile reorder flows that consume `suggested_reorder_qty` / assistance suggestions remain valid. Document-only deferral — no mobile change required for this release.

## 2026-07-01 — Reorder correctness, WhatsApp + webhook plumbing, AI fixes (server-first)

- **Reorder suggestions (server is source of truth — no mobile change needed)**: Unified the reorder-quantity math behind `apps/api/src/lib/reorder-quantity.js` (order-up-to over lead time + 14-day buffer, minus on-hand, MOQ/pack rounding). Fixed a real bug in `GET /api/restaurant-inventory` (`avg_daily_usage` was averaged per movement row instead of per day). `GET /reorder-suggestions` and `/reorder-assistance` now agree. Quantities may shift for existing items; **mobile consumes the server `suggested_reorder_qty` value directly, so it inherits the fix automatically.** Additive fields on the inventory list rows: `lead_time_days`, `moq`, `order_multiple`.
- **WhatsApp (server-side delivery, no mobile UI)**: `whatsapp.service.js` is now a real Meta Cloud API client gated by `WHATSAPP_ENABLED` + credentials (log-only + not-configured modes mirror email). New `whatsapp_sent` column on `notification_log` (was recorded in the repurposed `sms_sent`). Delivery is server-side; **no mobile change** — mobile just sees the extra `whatsapp_sent` flag on notification rows (additive).
- **Notification webhooks (Platinum tier, server + web-only config UI)**: `email_whatsapp_webhook` plan now dispatches HMAC-signed outbound webhooks (`notification/webhook.js`). Config API `GET/PUT /api/notifications/webhook`; web settings card in restaurant/supplier notification settings. **Mobile not in scope** — webhook management is a cockpit/admin workflow.
- **AI reorder assistant fixes (server-side)**: quota now only counts successful LLM calls (refund on failure), `explain` filters hallucinated product IDs, env `AI_MAX_REQUESTS_PER_TENANT_PER_DAY` is enforced, and `ask` degrades to a heuristic on limit (previously threw). Ask result gains an optional `usageLimited` flag (additive). Behavior only differs when `AI_ENABLED=true`; **no mobile change required**.
- **Migrations**: `0181_whatsapp_delivery.sql`, `0182_notification_webhook.sql` before deployed use.
- **Env**: `WHATSAPP_ENABLED`, `WHATSAPP_LOG_ONLY`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_API_VERSION` (see `apps/api/.env.example`).

## 2026-07-17 — Orders list laptop density (web-only)

- **Scope**: Denser `/app/orders` table layout (`OrdersResponsiveList`): compact type/padding, `#ID` nowrap, horizontal action row, table from `lg`.
- **Reason**: Visual density for web laptop cockpits; no API or order lifecycle changes. Mobile order lists unchanged.

## 2026-07-31 — Keycloak email OTP login

- **Interactive login**: Mobile continues to use the hosted Keycloak OIDC pages. Password login may be followed by the localized six-digit email OTP page.
- **Refresh parity**: POST /auth/mobile/refresh never invokes OTP. Rotation, transient refresh handling, and token expiry behavior are unchanged.
- **Signup**: Hosted registration may show the same email verification required action before the API accepts tenant completion.
- **Unverified recovery** (2026-08-03): Unverified users no longer get a dual login+signup OTP; login defers to the signup required action only. API callback clears Keycloak SSO and re-enters hosted login when `email_verified` is false. Mobile still uses the same hosted pages.
- **Silent SSO clear** (2026-08-05): Web stores `id_token` cookie and passes `id_token_hint` on Keycloak logout so signup/recovery does not show "Do you want to log out?". Mobile passes `id_token_hint` via `endKeycloakSession(idToken)` on logout (implemented in `keycloakAuth.ts`). The `id_token` is persisted alongside `access_token` and `refresh_token` in secure storage.
- **Driver OTP bypass**: Drivers with an active supplier assignment skip email MFA. The API sets the Keycloak attribute `supplify_driver_login=true` via `setKeycloakUserDriverLogin()` when a driver is assigned; it is cleared on unassignment. The OTP step is controlled by `AUTH_EMAIL_OTP_DRIVER_BYPASS` (default `true`). Mobile clients need no change — the bypass is server-side only.
- **Mobile branch switch**: `POST /api/branches/switch` returns `{ activeTenantToken: "<jwt>" }` in the JSON response body for bearer-authenticated requests (mobile path). Clients must store this token and send it as `X-Active-Tenant-Token` on subsequent requests. Web clients continue to use the `HttpOnly` cookie and receive no `activeTenantToken` field.
- **Out of scope**: B2C consumer JWT and staff magic-link flows do not use this OTP feature.

## 2026-08-05 — Driver auth hardening & Android smoke automation

- **Driver identity hardening** (`fix(auth): preserve driver identity metadata`, `feat(android): harden driver auth and release builds`): Driver Keycloak attribute `supplify_driver_login=true` is now preserved across token refresh and re-login flows. The attribute is set on driver assignment via `setKeycloakUserDriverLogin()` in `keycloak-admin.js` and cleared on unassignment. This prevents the OTP bypass being lost on session rotation.
- **Android emulator smoke test** (`test(android): automate driver auth smoke flow`): Auth smoke flow is now automated for the Android build pipeline. The emulator redirect URI `exp://10.0.2.2:8081/--/auth/callback` must be in the Keycloak client's Valid redirect URIs for dev builds — see `KEYCLOAK_MOBILE_CLIENT.md`.
- **Mobile**: Driver flows in both standalone mobile repositories inherit the identity fix automatically (server-side). No mobile code change required.

## 2026-08-05 — Billing trial notification deep link (web)

- **Scope**: Trial/billing in-app + email CTAs pointed at dead `/app/billing`. Now use `/app/settings?tab=subscription` (or `?tab=plan` for suppliers). Web `resolveNotificationUrl` honors `metadata.ctaUrl` / remaps legacy `/app/billing`.
- **Reason**: Web cockpit settings hosts billing; no dedicated billing route. Mobile inherits corrected API `ctaUrl`/`link` on new notifications if it navigates from metadata; no mobile UI change required for this fix.

## 2026-09-14 - Chat composer focus and keyboard behavior

- Web chat keeps the message textarea focused when sending with the mouse and keeps it focusable while a send/upload is in progress, so the cursor does not disappear from the composer.
- Android and iOS chat threads now apply keyboard avoidance on both platforms so the composer moves above the software keyboard. Android continues to use the native softwareKeyboardLayoutMode resize setting.

## 2026-09-14 - Customer growth and AI hardening

- Fixed supplier customer CSV parsing for quoted commas, escaped quotes, BOMs, and multiline fields.
- Customer matching now processes imports with bounded concurrency to reduce large-import latency without unbounded database load.
- Sponsorship offers now carry and validate the supplier-selected plan code; duplicate sponsorship actions are disabled while a request is pending, and supplier-scoped transaction locking protects yearly limits/idempotency during concurrent retries.
- AI tool capability checks and independent tool calls run concurrently, and reorder AI capability resolution avoids duplicate feature-flag lookups.
- Android and iOS customer-growth screens remain metric/prospect views and open the web workflow for import/invite/sponsor; both mobile growth type contracts now document the optional sponsorship plan code.

## 2026-09-14 - Admin dashboard hierarchy and density refresh

- Web-only admin UI refresh: the platform overview now removes repeated KPI cards, prioritizes attention/activity/quick actions, and collapses operational, subscription, and growth detail until requested.
- The admin sidebar keeps all existing destinations but collapses billing and growth groups by default, reopening the active group automatically.
- No API, permissions, notification behavior, or mobile client contract changed; Android and iOS require no code changes.

## 2026-09-14 - Supplier organization fulfillment routing and idempotent checkout

- Restaurant checkout now sends an explicit restaurant delivery branch when multiple active operational locations exist; one active branch remains backward-compatible and ambiguous locations fail closed with a structured DELIVERY_LOCATION_REQUIRED error.
- Android and iOS cart flows send the same branch/delivery contract and retain a placement key across retries. The API enforces database-backed restaurant-scoped idempotency, replay, payload mismatch rejection, and transactional rollback behavior.
- The API consolidates supplier discovery at the organization level without merging tenant-specific products, then routes new non-split baskets through the compatible supplier tenant to one tenant-owned warehouse. Existing line-level assignments remain readable.
- Supplier reassignment now has matching Android/iOS warehouse API contracts and web controls; server checks tenant ownership, organization/branch scope, status, stock, service zones, immutable financial snapshots, reason, audit event, and transfer notification.
- Both mobile repositories were updated and typechecked for the shared order, supplier, warehouse, notification, and permission contracts.
- Deferred: device-level push delivery and production database migration execution require the deployment environment and credentials.

## 2026-09-15 - Delivery and fulfillment contract hardening

- Branch unlinking now uses guarded transactions and the current billing amount column; linked tenant history is preserved and unlink remains non-destructive.
- Warehouse transfers are rendered per warehouse/item fulfillment leg. The API keeps supplier, organization, delivery-zone, status, audit, notification, and atomic reservation checks.
- Delivery destinations resolve in immutable snapshot, branch, restaurant order. Boards, route stops, driver tracking, and driver detail expose the same destination metadata.
- Driver schedule dates use assignment date, route date, requested delivery date, then assignment/order creation fallback. Android and iOS expose deterministic Today, Upcoming, Previous, Overdue, Delivered, Failed, and Rescheduled labels; failed/rescheduled rows are not completed.
- Both mobile clients use the driver-detail endpoint, coordinate-first map navigation with real label/address fallback, binary POD upload validation/retry, and required-reason retry/reassign actions.
- Failed delivery retries create linked warehouse/driver attempts and retain superseded history. Dispute resolutions record one immutable idempotency effect for credit notes, invoice adjustments/refunds, replacements, or no action.
- Branch/account unlink remains a web/admin workflow; no mobile branch-management surface is required. Android and iOS were updated for the shared delivery, dispute, POD, and retry contracts.

## 2026-09-15 - Product/business-logic audit (documentation-only)

- **Scope**: Added `PRODUCT_BUSINESS_LOGIC_AUDIT.md`, a repository-wide shareholder briefing covering actors, product map, end-to-end restaurant/supplier/purchasing/inventory/delivery/finance journeys, state machines, permissions, pricing, notifications, jobs, integrations, existing data, manual work, silos, risks, and the top 30 product opportunities.
- **Parity decision**: This is an analysis/documentation deliverable only. It changes no API endpoint, authentication/session behavior, RBAC key, type contract, feature flag, notification payload, or mobile workflow.
- **Mobile repositories**: `C:/myProjects/supplify-mobile` and `C:/myProjects/supplify-mobile-ios` were reviewed for parity context and require no code changes for this audit.
- **Reason**: The audit records the current Android/iOS coverage and web-first boundaries so future product work can use the parity requirements as an explicit input.

## 2026-09-21 - Supplier product categories and email links

- **Supplier product categories**: `product_category` now supports supplier-owned categories and the catalog category contract includes `supplier_id`. Android and iOS now include the matching `ProductCategory` type plus category list/create/delete React Query clients; their existing supplier catalog screen continues to direct full catalog management to the web workspace.
- **Email links**: Server-side email HTML now converts app-relative `href` values into absolute `WEB_ORIGIN` URLs. This changes no mobile API, auth, notification payload, or deep-link contract.
- **Parity decision**: Web has the native category-management UI. Android and iOS have synchronized API/types so a native product-creation flow can use supplier categories when it is introduced; current mobile catalog management remains web-linked by design.

## 2026-09-22 - Final intelligence entitlement and fulfillment integrity

- Android (`supplify-mobile`) and iOS (`supplify-mobile-ios`) now resolve explicitly false, empty, and zero feature values as disabled, matching API entitlement semantics.
- Restaurant and supplier Assistant screens use the new `ai_assistant` entitlement. It remains unavailable for Restaurant Growth, Restaurant Intelligence, and Supplier Growth by default.
- Driver Assistant routes and entry points were removed from both mobile clients. Drivers retain guided delivery, proof-of-delivery, route, and status tools.
- Receiving, inventory, invoice, route, and driver API changes remain contract-compatible with existing mobile flows; authoritative server validation supplies the corrected outcomes.
- The shared code changes are in the two sibling repositories; no new mobile environment variable is required.
- **Correction applied the same day**: the first pass of `isEntitlementEnabled` treated any non-empty string as enabled, so the plan values `'false'` and `'disabled'` would have read as **on** for mobile, and numeric values were not handled. Both repos now mirror the API's `evaluatePlanFeatureValue` exactly (absent = disabled, `'false'`/`'disabled'`/`''` = disabled, otherwise truthy). Parity tests added in `src/hooks/useEntitlements.test.ts` in both repos; `npx tsc --noEmit` passes in both.
- **Intelligence tier**: `intelligence` is a tiered value (`basic` / `advanced` / `scale`), not a boolean. Mobile reads it through the same `isEntitlementEnabled` helper, so a missing key fails closed. No mobile surface consumes the tier yet — deterministic intelligence screens are still web-only and will be logged here when added.

## 2026-09-22 - Restaurant price intelligence (web-only)

- **Change**: new `GET /api/restaurant-intelligence/price-history/:productId`, `/price-changes`, and `/cheaper-buys`, plus the `/app/price-intelligence` web page and its sidebar entry.
- **Parity decision**: **Skipped on mobile, intentionally.** These are read-only analytical surfaces with dense tabular output, and the mobile clients have no purchasing-analytics section to host them. Android and iOS already fail closed on the `intelligence` entitlement through the shared `isEntitlementEnabled` helper, so neither client exposes an entry point the API would refuse.
- **Contract impact on mobile**: none. No existing endpoint, enum, status value, permission key, notification payload, or deep link changed. `CATALOG_VIEW` is an existing permission; `intelligence` is an existing entitlement key.
- **Revisit when**: a mobile purchasing-insights surface is scheduled. The endpoints are tenant-scoped and tier-gated already, so a future mobile client needs only the API client and types.

## 2026-09-22 - Food-cost and menu-margin warnings (web-only)

- **Change**: new `GET /api/restaurant-intelligence/food-cost-warnings` and `/menu-profitability`, a tier-gated `FoodCostWarningsCard` on the recipe costing dashboard, and a correctness fix to `FoodCostBar` / the dashboard's lowest-margin card.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither mobile client has a recipe-costing surface at all — recipes, costing, and margin are web-only by existing design — so there is nothing to port these onto.
- **Contract impact on mobile**: none for mobile clients. The `/api/recipe-costing/dashboard` payload gained two fields on `lowestMarginRecipes` (`targetFoodCostPct`, `calcStatus`); that endpoint has no mobile consumer, and the change is additive.
- **Permission note**: these endpoints require `RECIPES_VIEW_COSTS`, which is narrower than `CATALOG_VIEW`. No new permission key was introduced.
- **Revisit when**: recipe costing is scheduled for mobile. The endpoints are already tenant-scoped, tier-gated, and permission-gated.

## 2026-09-22 - Smart reorder tier alignment (API + web)

- **Change**: migration `0215` sets `smart_reorder` to `suggestions_only` on Restaurant Growth and Supplier Growth; forecasting stays on Intelligence and both Scale plans. Fixes a cron gate that had never produced a forecast.
- **Parity decision**: **No mobile code change required.** Mobile reads `smart_reorder` only through `isEntitlementEnabled`, which is a truthiness check — `suggestions_only` is truthy, so reorder-assistance screens behave exactly as before. Neither client renders forecast output or calls the forecast endpoints.
- **Behavioural note for mobile**: a Growth tenant's `/reorder-forecasts` response is an empty list with `smartReorder.capabilities.forecast = false`, which is the same shape the endpoint already returned for plans without the capability. No client-side handling changes.
- **Contract impact**: none. No endpoint, enum, permission key, payload, or deep link changed; `smart_reorder` is an existing entitlement key with an existing basic tier.

## 2026-09-22 - Mobile assistant entry points aligned to ai_assistant

- **Gap found during handover review**: the navigators gated `AssistantScreen` on the new `ai_assistant` key, but four **entry points** still gated on `ai_platform` — the Restaurant dashboard row, the Supplier dashboard row, and two rows in Settings. After the key split `ai_platform` covers only Smart Reorder LLM assistance and no longer implies the assistant.
- **Why it mattered**: the two keys happen to move together on the stock plans, but an admin tenant override can set them independently. With `ai_platform` on and `ai_assistant` off, mobile showed an Assistant row that navigates to a screen the navigator blocks — a control that does nothing. With the reverse, an entitled tenant saw no entry point at all.
- **Fix**: all four entry points now gate on `ai_assistant`, matching the navigators and the API's `/api/assistant` gate. No remaining `ai_platform` reference in either mobile client.
- **Verified**: `npx tsc --noEmit` clean and `jest` 22 suites / 87 tests passing in both `supplify-mobile` and `supplify-mobile-ios`.

## 2026-09-23 - Restaurant waste intelligence (web-only)

- **Change**: GET /api/restaurant-intelligence/waste-intelligence adds a read-only, advanced-tier comparison of logged WASTAGE/SPOILAGE movements with the preceding equal-length period, plus repeat/rising-cost product signals. The web Waste & spoilage tab now renders this as an additive card; the existing waste logging and descriptive report are unchanged.
- **Parity decision**: **Skipped on mobile, intentionally.** Android and iOS currently provide inventory adjustment and waste logging only; neither has the web Waste & spoilage analytics surface or consumes this new endpoint. Adding an unseen client/query/type would not make a native feature available.
- **Contract impact on mobile**: none for existing mobile calls, types, permissions, notifications, deep links, or entitlement handling. waste_tracking, INVENTORY_VIEW, and intelligence are existing gates; the native apps already fail closed on missing intelligence entitlement.
- **Revisit when**: a native waste analytics/operational-intelligence surface is scheduled. That work should add this endpoint's types/query and render the data on both clients together.

## 2026-09-23 - Restaurant supplier reliability (web-only)

- **Change**: GET /api/restaurant-intelligence/supplier-reliability combines existing order completion, receiving fill/quality, scheduled driver-assignment timing, and dispute records into an advanced-tier read-only card on the web Receiving page.
- **Parity decision**: **Skipped on mobile, intentionally.** Android and iOS support receiving and waste entry but have no supplier-performance or receiving-analytics screen where this comparative multi-supplier information could be surfaced. Adding an unreachable query and types would not create a native capability.
- **Contract impact on mobile**: none for existing mobile calls, types, permissions, notification payloads, deep links, or entitlement behavior. The existing receiving_quality, RECEIVING_VIEW, and intelligence gates are unchanged.
- **Revisit when**: a native receiving analytics or purchasing-insights surface is scheduled. That work should add this endpoint's types/query and user interface to both mobile clients together.

## 2026-09-23 - Restaurant over-ordering detection (web-only)

- **Change**: `GET /api/restaurant-intelligence/over-ordering` compares a restaurant's existing purchase, receiving, usage, stock, and waste records to identify only supported excess-stock review patterns. It is rendered as a read-only card on the web Restaurant Inventory page.
- **Parity decision**: **Skipped on mobile, intentionally.** Android and iOS support inventory and waste entry but have no inventory-analytics or purchasing-insights surface for a multi-source review card. Adding an unreachable API query and type would not create a native capability.
- **Contract impact on mobile**: none for existing calls, types, permissions, notifications, deep links, or entitlement handling. `waste_tracking`, `receiving_quality`, `INVENTORY_VIEW`, `RECEIVING_VIEW`, and `intelligence` are existing gates.
- **Revisit when**: a native inventory analytics or purchasing-insights surface is scheduled. Implement the API type/query and visible UI in both clients together.

## 2026-09-23 - Invoice anomaly checks (web-only)

- **Change**: a read-only advanced invoice comparison endpoint and web Invoice-page card.
- **Parity decision**: **Skipped on mobile, intentionally.** Native clients have no invoice analytics or finance-review surface. Adding an unreachable query/type would not create a mobile capability.
- **Revisit when**: native invoice analytics is scheduled; add the query, type, and visible UI to both clients together.

## 2026-09-23 - Weekly intelligence summary (web-only)

- **Change**: a read-only advanced summary endpoint aggregates already-authorized waste, supplier, over-ordering, invoice, and non-stale stockout facts for the web Restaurant Inventory page.
- **Parity decision**: **Skipped on mobile, intentionally.** Both clients lack a cross-domain intelligence-review surface. The existing mobile flows retain their source features; adding an unreachable aggregation query would not provide usable parity.
- **Revisit when**: a native operational-intelligence review screen is scheduled; implement the query, types, gates, and visible summary in both clients together.

## 2026-09-23 - Multi-branch comparison (web-only)

- **Change**: Scale read-only comparison of authorized restaurant branch facts on the organization page.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native client has an organization comparison surface.
- **Revisit when**: a native organization comparison surface is scheduled; implement the query, types, source-feature/permission gates, and visible UI on both clients together.

## 2026-09-23 - Multi-branch demand forecasting (web-only)

- **Change**: Scale read-only organization-page view of fresh cached demand forecasts for authorized Branch Accounts; it adds no forecast refresh, order, transfer, notification, or mobile contract.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native client has an organization-level forecasting/comparison surface. Adding an unreachable query and type would not provide a user-visible native capability.
- **Revisit when**: a native organization forecasting surface is scheduled; add the endpoint type/query, Scale and smart-reorder forecast-capability gates, and visible UI to both clients together.

## 2026-09-23 - Cross-branch purchasing insights (web-only)

- **Change**: Scale read-only organization-page comparison of exact same-product/same-supplier order-line price ranges across authorized Branch Accounts. It creates no purchase, cart, transfer, notification, budget, or central-purchasing capability.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native client has an organization-level purchase-price comparison surface. Adding an unreachable query/type would not provide a visible mobile capability.
- **Revisit when**: a native organization purchasing-insights surface is scheduled; add the endpoint type/query, `CATALOG_VIEW`/`ORDERS_VIEW`/Scale gates, and visible UI to both clients together.

## 2026-09-23 - Stock-transfer suggestions (web-only)

- **Change**: Scale read-only transfer hints based on exact product identity, fresh destination forecasts, and explicit source surplus; no transfer mutation exists.
- **Parity decision**: **Skipped on mobile, intentionally.** Native clients have no organization-level inventory review surface or transfer workflow.
- **Revisit when**: a native review-only organization inventory surface is scheduled; add the type/query, gates, and visible UI to both clients together.

## 2026-09-23 - Advanced branch analytics (web-only)

- **Change**: Scale read-only monthly branch trend endpoint with no arbitrary date-span cap.
- **Parity decision**: **Skipped on mobile, intentionally.** No native organization analytics surface exists.

## 2026-09-24 - Assistant price history

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Assistant price-change alerts

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Assistant waste intelligence

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Assistant supplier reliability

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Assistant recipe profitability

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Assistant over-ordering

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Assistant invoice anomalies

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Assistant branch comparison

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Assistant transfer suggestions

- **Change**: server-side assistant tool only; no mobile API contract, navigation, or visible native surface changed.
- **Parity decision**: **Skipped on mobile, intentionally.** The existing native assistant remains the same conversation contract; tool selection is server-side.

## 2026-09-24 - Supplier slow-moving inventory (web-only)

- **Change**: `GET /api/supplier/slow-moving-inventory` and a read-only Supplier Command Center panel report only recorded stock cover for repeatedly sold supplier products. The API requires `WAREHOUSES_VIEW`, `inventory_management`, and Supplier Scale intelligence; it does not mutate inventory or create orders, deals, budgets, or purchases.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native app has the supplier Command Center / warehouse analytics review surface needed to make this result useful. Adding an unreachable endpoint client and type would not provide user-visible parity.
- **Contract impact on mobile**: none for existing native calls, types, navigation, notification payloads, or entitlement behavior.
- **Revisit when**: native supplier command-center or warehouse analytics is scheduled; add the endpoint query/type and visible review surface to Android and iOS together.

## 2026-09-24 - Supplier demand forecast (web-only)

- **Change**: `GET /api/supplier/demand-forecast` and a read-only Supplier Command Center panel project observed completed-order demand for products with sufficient sales history. They require `ORDERS_VIEW`, forecast-capable `smart_reorder`, and Supplier Scale intelligence; no stock, order, deal, notification, budget, or purchase is changed.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native app has a supplier Command Center or supplier sales-forecast review surface. A query/type with no visible native entry point would not provide parity.
- **Contract impact on mobile**: none for existing native calls, types, navigation, notification payloads, or entitlement behavior.
- **Revisit when**: native supplier sales/operations analytics is scheduled; implement the endpoint type/query and visible review UI on Android and iOS together.

## 2026-09-24 - Supplier projected stockout risks (web-only)

- **Change**: `GET /api/supplier/stockout-risks` and a read-only Supplier Command Center panel compare recorded supplier demand projections with authoritative available stock. They require `ORDERS_VIEW`, `WAREHOUSES_VIEW`, forecast-capable `smart_reorder`, and Supplier Scale intelligence; they create no stock, order, deal, notification, budget, or purchase action.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native app has the supplier Command Center / supplier inventory-demand review surface. Adding an endpoint client and type without a visible native capability would not provide parity.
- **Contract impact on mobile**: none for existing native calls, types, navigation, notification payloads, or entitlement behavior.
- **Revisit when**: native supplier operations analytics is scheduled; implement the endpoint type/query, both source permission and entitlement gates, and visible review UI on Android and iOS together.

## 2026-09-24 - Supplier cross-sell opportunities (web-only)

- **Change**: `GET /api/supplier/cross-sell-opportunities` and a read-only Supplier Command Center panel identify exact supplier product pairs repeatedly found in completed orders, for customers that have not ordered the candidate product in the observation window. The API requires `ORDERS_VIEW` and Supplier Scale intelligence; it creates no deal, message, price, order, notification, budget, or purchase action.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native app has a Supplier Command Center customer/product analytics review surface. An endpoint client and type with no visible native entry point would not provide parity.
- **Contract impact on mobile**: none for existing native calls, types, navigation, notification payloads, or entitlement behavior.
- **Revisit when**: native supplier customer/product analytics is scheduled; implement the endpoint type/query, order permission and Scale gate, and visible review UI on Android and iOS together.

## 2026-09-24 - Supplier suggested deal reviews (web-only)

- **Change**: a read-only Supplier Command Center review of slow-moving products not already targeted by active or pending product deals; it requires warehouse/promotions permissions, both source features, and Supplier Scale. It does not create or publish deals.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native client has the supplier Command Center / promotions-review surface. A client without visible review and human approval would not provide parity.
- **Revisit when**: native supplier operations and promotions review is scheduled; add the endpoint type/query, all gates, and visible review UI on Android and iOS together.

## 2026-09-24 - Supplier margin warnings (deferred)

- **Change**: no API, entitlement, navigation, or UI change. Inspection confirmed that supplier-owned cost-of-goods data and cost history do not exist; supplier selling prices and restaurant purchase costs cannot support a truthful supplier-margin calculation.
- **Parity decision**: **No mobile work.** No client contract or feature was introduced.
- **Revisit when**: an owned supplier-cost capture workflow and historical provenance have a product decision; assess web and both native clients together at that time.

## 2026-09-24 - Supplier delivery and fulfillment intelligence (verified existing)

- **Change**: verification only. The established delivery board, Supplier Command Center previews, and run sheet already provide the relevant supplier delivery and fulfillment facts.
- **Parity decision**: **No mobile work.** No API, entitlement, notification, or navigation contract changed.
- **Revisit when**: native supplier fulfillment operations are expanded; evaluate the existing delivery-board and run-sheet contracts for visible Android and iOS parity together.

## 2026-09-24 - Supplier warehouse performance (web-only)

- **Change**: a read-only Supplier Command Center review of active warehouse inventory thresholds and recorded assignment states. It requires warehouse/fulfillment permissions, both source features, and Supplier Scale; it performs no warehouse action.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native client has the Supplier Command Center warehouse-performance review surface. An endpoint type without a visible, permission-aware operational review would not provide parity.
- **Revisit when**: native supplier warehouse and fulfillment operations are scheduled; add the endpoint type/query, all gates, and visible review UI on Android and iOS together.

## 2026-09-24 - Supplier multi-warehouse demand forecast (web-only)

- **Change**: read-only Supplier Command Center forecasts by warehouse/product from delivered exact-item assignment history; gated by order/warehouse permissions, multi-warehouse, forecast capability, and Supplier Scale.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native app has a Supplier Command Center multi-warehouse review surface.
- **Revisit when**: native supplier warehouse operations are scheduled; add the endpoint type/query, all gates, and visible review UI on Android and iOS together.

## 2026-09-24 - Supplier weekly intelligence summary (web-only)

- **Change**: read-only Supplier Command Center aggregation of existing supplier review signals; it uses the union of source permissions, features, forecast capability, and Supplier Scale.
- **Parity decision**: **Skipped on mobile, intentionally.** Neither native client has the Supplier Command Center cross-signal review surface.
- **Revisit when**: native supplier operations intelligence is scheduled; add the summary query, all gates, and a visible review UI on Android and iOS together.

## 2026-09-24 - Supplier Assistant slow-moving inventory

- **Change**: existing Assistant conversation tool now reads the Supplier Scale slow-moving inventory review under its matching source gates and quota.
- **Parity decision**: **No mobile contract work.** Native clients do not expose this Assistant tool registry; no endpoint, notification, permission, or navigation contract changed.
- **Revisit when**: native Assistant tool invocation is scheduled; carry the same Supplier Scale, warehouse permission, inventory feature, quota, and bounded-output semantics to Android and iOS.

## 2026-09-24 - Supplier Assistant demand forecast

- **Change**: existing Assistant conversation tool now reads the Supplier Scale deterministic demand forecast under its matching source gates and quota.
- **Parity decision**: **No mobile contract work.** Native clients do not expose this Assistant tool registry; no endpoint, notification, permission, or navigation contract changed.
- **Revisit when**: native Assistant tool invocation is scheduled; carry the same Supplier Scale, orders permission, forecast-capable smart-reorder, quota, and bounded-output semantics to Android and iOS.

## 2026-09-24 - Supplier Assistant projected stockout risks

- **Change**: existing Assistant conversation tool now reads the Supplier Scale projected-stockout review under its matching source gates and quota.
- **Parity decision**: **No mobile contract work.** Native clients do not expose this Assistant tool registry; no endpoint, notification, permission, or navigation contract changed.
- **Revisit when**: native Assistant tool invocation is scheduled; carry the same Supplier Scale, orders and warehouse permissions, forecast-capable smart-reorder, quota, and bounded-output semantics to Android and iOS.

## 2026-09-24 - Supplier Assistant cross-sell opportunities

- **Change**: existing Assistant conversation tool now reads Supplier Scale exact-product cross-sell evidence under its matching source gate and quota.
- **Parity decision**: **No mobile contract work.** Native clients do not expose this Assistant tool registry; no endpoint, notification, permission, or navigation contract changed.
- **Revisit when**: native Assistant tool invocation is scheduled; carry the same Supplier Scale, orders permission, quota, and bounded-output semantics to Android and iOS.

## 2026-09-24 - Supplier Assistant suggested deal reviews

- **Change**: existing Assistant conversation tool now reads Supplier Scale suggested-deal review evidence under its matching source gates and quota.
- **Parity decision**: **No mobile contract work.** Native clients do not expose this Assistant tool registry; no endpoint, notification, permission, or navigation contract changed.
- **Revisit when**: native Assistant tool invocation is scheduled; carry the same Supplier Scale, warehouse/promotions permissions, inventory/promotions features, quota, and bounded-output semantics to Android and iOS.

## 2026-09-24 - Supplier Assistant warehouse performance

- **Change**: existing Assistant conversation tool now reads Supplier Scale warehouse performance under its matching source gates and quota.
- **Parity decision**: **No mobile contract work.** Native clients do not expose this Assistant tool registry; no endpoint, notification, permission, or navigation contract changed.
- **Revisit when**: native Assistant tool invocation is scheduled; carry the same Supplier Scale, warehouse/fulfillment permissions, feature gates, quota, and bounded-output semantics to Android and iOS.

## 2026-09-24 - Supplier Assistant multi-warehouse demand forecast

- **Change**: existing Assistant conversation tool now reads Supplier Scale multi-warehouse demand forecasts under matching source gates and quota.
- **Parity decision**: **No mobile contract work.** Native clients do not expose this Assistant tool registry; no endpoint, notification, permission, or navigation contract changed.
- **Revisit when**: native Assistant tool invocation is scheduled; carry the same Supplier Scale, orders/warehouse permissions, feature gates, forecast capability, quota, and bounded-output semantics to Android and iOS.

## 2026-09-24 - Supplier Assistant weekly intelligence summary

- **Change**: existing Assistant conversation tool now reads Supplier Scale composed weekly intelligence under every source gate and quota.
- **Parity decision**: **No mobile contract work.** Native clients do not expose this Assistant tool registry; no endpoint, notification, permission, or navigation contract changed.
- **Revisit when**: native Assistant tool invocation is scheduled; carry all source gates, quota, and bounded summary semantics to Android and iOS.

## 2026-09-24 - Atomic supplier product creation

- **Change**: server-side transaction correction for supplier product, price, and inventory writes.
- **Parity decision**: **No mobile contract work.** Endpoint, request/response, permissions, navigation, and notification contracts are unchanged.

## 2026-09-24 - Central purchasing dead-code removal

- **Change**: removed the unreachable web page and unused web/API client hooks; the server path remains an explicit `410 Gone`.
- **Parity decision**: **No mobile work.** Neither native client exposed central purchasing, and no supported endpoint, permission, feature, navigation, or notification contract changed.

## 2026-09-25 - Final tier and feature-flag verification remediation

- **API/web correction:** removed stale Restaurant `gold = Scale` labels and fixtures, made monetization labels tenant-aware, disabled new Restaurant extra-branch add-ons because Scale already has an unlimited catalog branch allowance, and made the database tier verifier enforce the tenant-specific launch ladders and exact AI entitlements.
- **Feature-flag reflection:** the API persists and resolves global/tenant overrides before returning entitlements. Web tests prove resolved `false` values cannot be re-enabled by raw plan JSON. Android and iOS already read that resolved feature map through `useEntitlements`; Assistant navigation, dashboard, and settings entry points all use `ai_assistant` rather than plan-code checks.
- **Mobile implementation:** no native source change was required. The API contract, feature keys, permission keys, and payload shapes are unchanged; the add-on correction is admin-only. Focused Android and iOS entitlement tests pass, and both full native verification blocks are included in the final pre-merge gate.
- **Deliberately unchanged:** no central purchasing or purchasing budget was introduced. The web plan-comparison “Operational intelligence” row remains unchanged pending the explicit product-owner decision.

## 2026-09-26 - Printable product and investor documentation (documentation-only)

- Audited the ERP web/API monorepo and both Expo repositories for the complete product/technical and investor guides.
- Added editable Markdown and print-ready PDF collateral under `docs/printable/` covering current workflows, RBAC, plans, intelligence/AI boundaries, architecture, integrations, and native coverage.
- No API, authentication, RBAC, type, feature-key, notification payload, or runtime behavior changed.
- No Android or iOS code update was required; this entry documents the mobile-parity review and documentation-only exception.

## 2026-09-29 - Native supplier public shopping and personal consumers

- **API/auth parity:** added the global `CONSUMER` role, consumer registration and
  account/order APIs, supplier configuration, public preview/placement/tracking
  contracts, order projections, and notification destinations to both native clients.
- **Guest parity:** logged-out Android and iOS roots now open supplier discovery. Both
  apps share native storefront, search/filter, supplier-isolated cart, authoritative
  preview, delivery/pickup checkout, idempotent placement, receipt, and SecureStore
  tracking history. Public calls use `auth: false` and do not refresh or clear sessions.
- **Consumer parity:** both apps route `CONSUMER` to the same storefront module plus
  saved addresses, authenticated history/detail, notifications, current-price reorder,
  and account management.
- **Supplier parity:** public-sales warehouse/payment settings, share-sheet actions,
  customer-type/contact/fulfillment/payment order details, and existing accept/reject
  lifecycle actions are available in both apps.
- **Links and security:** app-link/universal-link declarations and notification route
  resolution cover supplier storefronts, consumer orders, and guest tracking. Guest raw
  tokens remain device-local after the first successful response.
- **Release follow-up:** physical-device validation of app links, sharing, location
  permission, SecureStore restoration, timeout retries, and notification opens remains
  manual. No new environment variable was introduced.

## 2026-10-01 - 7addak stakeholder presentation (documentation-only)

- Added a standalone, editable stakeholder presentation and print-ready PDF for the 7addak business concept.
- This documentation-only deliverable does not change any API, authentication, RBAC, type, notification, feature-flag, runtime, or environment-variable contract.
- No Android or iOS code update is required; this entry records the intentional mobile-parity exception.

## 2026-10-07 - Final production audit hardening

- **Admin-only RBAC:** tenant creation now requires `ADMIN_TENANTS`; featured-placement review requires `ADMIN_GROWTH`; explicit refunds require `ADMIN_FINANCE`. Native clients expose no platform-admin surface, so Android and iOS are intentionally unchanged.
- **Upload reliability and quota enforcement:** migration `0227_allow_scan_unavailable_file_status.sql` aligns the database constraint with the existing scanner-outage verdict. Generic and POD presign routes now reserve the full server ceiling when an optional size is omitted or zero, and product attachments use server-owned upload metadata.
- **Native verification:** both `C:/myProjects/supplify-mobile` and `C:/myProjects/supplify-mobile-ios` already read local bytes before POD presign and send `prepared.bytes`; their generic attachment upload services send `file.size`. No request/response shape, API path, auth flow, permission key, feature key, notification payload, or required environment variable changed.
- **Parity decision:** no native source edit is required. The server-side fallback only hardens malformed or omitted sizes; compliant native calls retain the same contract and behavior.
- **Web-only cleanup:** removed an unused order-tracking subscription from the web order-detail page and an unused translation hook from the supplier placement panel. Native screens and API contracts are unaffected.

## 2026-11-14 - Read-only Assistant and reorder guidance

Both sibling repositories receive matching Assistant/source/message types, scoped
history queries, selection/pagination, PDF input, role-specific starters, evidence
status/times, selectable answers, and system share/copy controls. New English/Arabic
strings match. Conversation scope is keyed by user/workspace; stale async results
are ignored.

Both native Inventory screens consume the existing reorder-assistance endpoint and
shared types. Stock, incoming, usage, and net need are displayed. Wait/review results
cannot add purchases. Manual additions recheck price/stock and pending checkout,
preserve quantity, and require list selection. No assistant write endpoint, auth
change, permission/feature key, or env var is introduced. Plan access is unchanged;
driver conversational access remains off.

Supplier follow-up evidence contracts and a scoped read query are mirrored in both
native clients. The dedicated supplier follow-up panel remains an existing web
surface; this change adds no native sending controls. Supplier cadence corrections
are server-side and apply to all consumers. No migration or new dependency is required.

Local verification covers source changes; hosted environments and installed native
binaries require a separate release. See [Assistant](../features/ai-assistant.md),
[reorder](../features/ai-smart-reorder.md), and [roadmap](../features/ai-assistant-action-roadmap.md).
Verification evidence and remaining device/provider checks are recorded in the
[2026-11-14 verification report](../operations/READ_ONLY_ASSISTANCE_VERIFICATION_2026-11-14.md).
