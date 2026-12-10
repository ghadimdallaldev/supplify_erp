# Supplify web UI glass redesign — implementation plan

Spec: `docs/superpowers/specs/2026-12-09-ui-glass-redesign-design.md` (owner brief, verbatim, plus owner decisions).
Branch: `feat/ui-glass-redesign` (off `dev`). Product brief: `PRODUCT.md`. Design contract: `DESIGN.md` (written in Task 2; binding for every later task).

Already done before this plan (commits on the branch):

- `47e0a7ea` tooling and baseline: `apps/web/scripts/eager-bundle-size.mjs`, `tests/qa/ui-redesign/capture.mjs`, before screenshots and bundle stats under `tests/qa/docs/qa/ui-redesign-2026-12/`. Baseline eager JS 428.5 KB gzip, eager CSS 28.4 KB gzip.
- `0bc8b02d` foundations: OKLCH tokens, glass materials, ambient canvas, consolidated `index.css` and `tailwind.config.js`, self-hosted Geist / Geist Mono / Noto Sans Arabic, lucide 1.x (Phosphor removed), tenant accent derivation (`lib/oklch.ts`), theme preference (`lib/theme.ts`).
- `0b25f713` capture harness ad-hoc page (`--path`) and `--rtl-only` modes.

## Global Constraints

These bind every task. Reviewers check against them.

**Scope**

1. Visual and interaction redesign only. Out of scope: `apps/web/demo/`, `apps/api`, DB migrations, docker-compose files, and feature behavior. Do not change data flow, permissions, routes, API calls, query/mutation hooks, Redux state, or event handlers' effects.
2. Tests query by role, text and labels. Do not change accessible names (visible button/link text, `aria-label`, label text, headings, roles) unless the task explicitly lists a copy fix. If a test asserts an old class or markup, update the test deliberately, never by deleting it or weakening what it asserts. Update a snapshot only with `-u` on that one test file after confirming its diff is class or markup only.
3. Copy edits change both `apps/web/src/i18n/locales/en/*.json` and `.../ar/*.json`. Arabic must be real Arabic, not English.

**Bundle** 4. The eager JS bundle must stay ≤ 443.5 KB gzip (baseline 428.5 + 15). Lazy-load heavy things (charts, maps, motion). No new runtime dependency without a ruling recorded by the controller. No Framer Motion: motion is CSS (`linear()` springs).

**Tokens and color** 5. Use tokens only. In components, no raw hex/rgb/hsl/oklch literals and no Tailwind default palette classes (`gray-*`, `slate-*`, `zinc-*`, `neutral-*`, `violet-*`, `purple-*`, `indigo-*`, `emerald-*`, `green-*`, `blue-*`, `sky-*`, `rose-*`, `pink-*`, `orange-*`, `yellow-*`, numeric `amber-NNN`/`red-NNN`). Use the named token classes from `apps/web/tailwind.config.js`: `brand`, `brand-mid`, `brand-light`, `brand-pale`, `brand-ultra`, `brand-solid`, `brand-solid-hover`, `on-brand`, `mint`/`amber`/`red`/`info` with `-solid`/`-mid`/`-pale` (and `mint-dark`, `mint-light`), `canvas`, `surface`, `surface-mid`, `surface-muted`, `subtle`, `line`, `line-strong`, `ink`, `ink-mid`, `ink-muted`, `ink-faint`, `chart-1`…`chart-5`, plus shadcn names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`, `card`, `popover`, `destructive`). Opacity modifiers work on these (`bg-brand/10`). Never write `bg-[var(--x)]/NN`: Tailwind 3.4 generates no CSS for it. Plain `bg-[var(--x)]` without a modifier is allowed but prefer the named class. 6. Token roles: `X` (e.g. `text-brand`, `text-mint`, `text-red`) is text-safe on surfaces; `X-solid` carries white text (`bg-brand-solid text-on-brand`); `X-mid` is for fills, bars and icons; `X-pale` is a tinted background. White text only on `*-solid`. Order, fulfillment and invoice statuses use `--status-*` and `--tone-*-fg/-bg` (see `apps/web/src/index.css` section 1). 7. Violet brand is reserved for primary actions, current selection and state. Inactive things are neutral.

**Materials (glass)** 8. Glass only on floating and chrome layers: top bar, sidebar (subtle), command palette, popovers, dropdowns, sheets, dialogs, toasts, sticky table headers and floating action bars. Data surfaces stay solid: tables, forms, KPI values and long text. Apply glass only through the utilities `.glass-thin` (chrome), `.glass-regular` (popovers, menus, toasts, sticky headers, action bars) and `.glass-thick` (dialogs, sheets, command palette). No ad-hoc `backdrop-blur-*` / `backdrop-filter`. Never nest blur (nested glass falls back to solid automatically; don't fight it).

**Slop** 9. No uppercase tracked micro-labels (`uppercase` + `tracking-*` on labels, headers, table heads or badges), no emoji in UI strings, no "New ✨" badges, no decorative gradients (`bg-gradient-*`, `from-*/to-*` decoration, gradient text), no pulsing/pinging dots unless they mean live state, no vague copy, no placeholder illustrations, no identical stock-card grids, no greeting fluff. Copy is direct and plain.

**Icons** 10. lucide-react only, default stroke width. Size scale: `size-3.5` dense badges/inline meta, `size-4` buttons/inputs/menus/table actions, `size-5` navigation and section headers. Decorative icons are `aria-hidden` (lucide 1.x does this by default); icon-only buttons keep an accessible name.

**Motion** 11. 150–250ms via duration tokens (`duration-press` 140, `duration-exit` 140, `duration-ui` 180, `duration-popover` 220, `duration-drawer` 250) and easings (`ease-out`, `ease-in-out`, `ease-drawer`, `ease-spring`, `ease-spring-soft`). Springs for sheets, popovers and the command palette; exits faster than entrances. Honor `prefers-reduced-motion` (`motion-reduce:` variants or the global rule). No animation on high-frequency keyboard actions. Staggered entrances only where they help orientation.

**RTL, responsive, accessibility** 12. Logical properties only for direction-dependent layout: `ms-/me-/ps-/pe-/start-/end-/text-start/text-end/border-s/border-e/rounded-s-/rounded-e-`, `inset-inline-*`, `padding-inline`. Fix physical `ml-/mr-/pl-/pr-/left-/right-/text-left/text-right/border-l/border-r/rounded-l/rounded-r` in any file you touch unless the case is genuinely physical. Directional icons (chevrons, arrows) flip in RTL (`rtl:-scale-x-100`). 13. Works from 375px to wide desktop with no horizontal page overflow at 375px. One shared content width (`max-w-content` / `--content-max`) everywhere. 14. WCAG 2.1 AA in both themes: 4.5:1 body text (including text on glass), 3:1 large text and UI component boundaries. Visible focus ring on every interactive element (the global `:focus-visible` style or `focus-visible:ring-2 ring-ring ring-offset-2 ring-offset-background`). Full keyboard navigation. Keep Radix primitives and their ARIA; never replace them with divs. Touch targets ≥ 40px on mobile. 15. Dark mode is first-class: check every change in light and dark.

**Type and numbers** 16. Body text uses tabular numbers already. Use `font-mono` (or `.num`) for SKUs, IDs, order numbers and amounts in tables and KPIs. Use the type scale (`text-2xs`…`text-6xl`) and weights (`font-medium` 500, `font-semibold` 580, `font-bold` 640); no arbitrary `text-[13px]`-style sizes unless DESIGN.md defines them.

**Primitives** 17. Keep the public props of `apps/web/src/components/ui/*` stable, or update every call site in the same task.

**Git** 18. Work on `feat/ui-glass-redesign`. Never commit to `main`, `prod` or `dev`; never push. Commit only your task's files (never `tests/qa/docs/qa/autonomous-2026-12-03/evidence/web/retest-2026-12-07-head/`). `pnpm` only. Pre-commit hooks run eslint --fix and prettier; let them. 19. Keycloak: if the Keycloak login theme's look changes, bump the `?v=` cache-buster in `deploy/keycloak/providers/email-otp/src/main/resources/theme/email-otp/login/theme.properties`.

## Per-task protocol

Every implementer:

1. Reads `DESIGN.md` (from Task 3 on), `PRODUCT.md` principle 6 "Materials & depth", and the skill files the task names. Design skills: impeccable `C:/Users/ghadi.mdallal/.claude/skills/impeccable/SKILL.md`, unslop `C:/Users/ghadi.mdallal/.codex/skills/unslop/SKILL.md`, apple-design `C:/Users/ghadi.mdallal/.claude/skills/apple-design/SKILL.md`, emil-design-eng `C:/Users/ghadi.mdallal/.claude/skills/emil-design-eng/SKILL.md`, break-ui `C:/Users/ghadi.mdallal/.claude/skills/break-ui/SKILL.md`, choreograph `c:/myProjects/supplify_erp/.agents/skills/choreograph/SKILL.md`.
2. Verifies, from the repo root unless noted:
   - `pnpm typecheck`
   - `pnpm --filter @supplify/web lint`
   - Focused tests while iterating, from `apps/web`: `pnpm exec vitest run <paths>`.
   - Full suite once before the final commit, from `apps/web`: `pnpm exec vitest run --maxWorkers=4` (the default worker count hits EMFILE on this Windows machine).
3. Checks visually. The isolated QA stack is already running: API fixture `http://127.0.0.1:3103`, web `http://127.0.0.1:5180` serving the working tree with HMR. Never point anything at a shared or hosted environment. Capture with `node tests/qa/ui-redesign/capture.mjs --phase after --only <ids> --out tmp/ui-redesign/task-<N>` (ids: `dashboard`, `orders`, `order-detail`, `fulfillment`, `products`, `invoices`, `reports`, `command-palette`, `dialog`, `empty-state`, `restaurant-dashboard`, `login`), or an ad-hoc page with `--path /app/<route> [--role supplier|restaurant|driver|none] [--id name] --out tmp/ui-redesign/task-<N>`. Each run writes light and dark at 1440 and 390 plus one RTL (Arabic) capture. Open the PNGs with the Read tool and look at them. Include at least one RTL capture per task. List the capture paths in the report.
4. Commits with a conventional message: `feat(web): <phase> — <summary>` (or `refactor`/`test`/`docs` as fits), one or more commits per task.
5. Writes the report to the report file named in the dispatch.

---

### Task 1: Foundations review (already implemented)

Review-only task: the controller implemented foundations in `0bc8b02d` (base `47e0a7ea`). The implementer report is at the report path given to the reviewer.

**Requirements (from the spec, Foundations):**

- PRODUCT.md: glassmorphism removed from anti-references; a "Materials & depth" principle describing the glass rules.
- `apps/web/src/index.css` rebuilt: OKLCH tokens, light and dark; glass tokens `--glass-bg`, `--glass-border`, `--glass-blur`, `--glass-saturate`, `--glass-highlight` (1px inner top highlight), `--glass-shadow`; three material levels thin / regular / thick; `@supports not (backdrop-filter)` solid fallback; `prefers-reduced-transparency` → solid; `prefers-contrast: more` handling; quiet low-chroma ambient canvas (no gradient blobs, neon, aurora); dead rules deleted.
- `apps/web/tailwind.config.js` consolidated on the tokens.
- Fonts self-hosted via `@fontsource-variable/*`, Google Fonts link removed; tabular numbers; a real type scale with optical tracking.
- One icon system (lucide upgraded), Phosphor removed.
- Tenant accent: TenantBrandingProvider still accepts a tenant color and derives hover, pale and ring tones with AA contrast.
- Theme preference Light / Dark / System stored per device and applied before paint.
- No eager bundle regression beyond budget; no accessible-name changes; tests updated deliberately only.

### Task 2: DESIGN.md and design tokens file

**Files:** create `DESIGN.md` (repo root) and `apps/web/.impeccable/design.json`.

**Do:**

- Read the impeccable skill in full and follow its DESIGN.md format exactly (and its design.json sidecar format if it defines one; look under its reference files).
- Document what exists, not aspirations: read `apps/web/src/index.css` (tokens section, material utilities, motion tokens), `apps/web/tailwind.config.js`, `PRODUCT.md`, `apps/web/.impeccable/surfaces/src-app-tsx.md` (direction contract), `apps/web/src/lib/oklch.ts`, `apps/web/src/lib/theme.ts`.
- Cover: direction and north star (Linear, Vercel, Raycast, Arc, visionOS; "layered translucent chrome over a calm, legible canvas, so the content stays the hero"); color tokens with OKLCH values for light and dark and their roles (`X` / `X-solid` / `X-mid` / `X-pale`); neutrals; semantic status tones and `--status-*` order/fulfillment/invoice mapping; chart palette `--chart-1..5` with grid and axis tokens; tenant accent derivation and its AA clamps; materials (thin/regular/thick: where each is used, the fallbacks, never nest blur, data surfaces stay solid); ambient canvas; type (Geist / Geist Mono / Noto Sans Arabic, scale `2xs`–`6xl` with tracking/leading, weights 400/500/580/640, Arabic tracking and leading overrides, tabular numbers, mono for SKUs/IDs/amounts); radius; shadows; spacing rhythm; motion tokens and rules (springs for sheets/popovers/palette, exits faster, reduced motion); iconography (lucide, sizes `size-3.5`/`size-4`/`size-5`, default stroke); focus rings; RTL rules; responsive rules and `--content-max`; component rules for button variants, inputs, cards, badges/status badges, tables (sticky glass header allowed, rows solid), dialogs/sheets/popovers/command palette/toasts, KPI cards, page headers, empty/loading/error states (skeletons over spinners, an empty state always offers the next action); and a "Don't" list from PRODUCT.md anti-references and the spec's slop list.
- Where a component rule is not yet implemented (primitives come in Tasks 3–6), state it as the rule those tasks must implement; keep it concrete (classes, tokens, sizes) so implementers can follow it.

**Acceptance:** DESIGN.md follows the impeccable format; every token value in it matches `index.css`; component rules are specific enough to implement without guessing; design.json mirrors the tokens if the format calls for it.

**Verify:** no code changes, so only `pnpm --filter @supplify/web lint` is needed to confirm nothing else changed; no captures needed.

### Task 3: Primitives A — actions, form controls, badges

**Files:** `apps/web/src/components/ui/{button,input,textarea,select,checkbox,switch,label,badge,status-badge,progress,tooltip}.tsx`, `ui/filter-control.ts`, their tests in `ui/`, and any call site that breaks.

**Do:**

- Read emil-design-eng and DESIGN.md component rules first.
- Button: refined variants (primary on `brand-solid` + `on-brand`, secondary/outline neutral, ghost, destructive on `red-solid`, link), heights from DESIGN.md, press feedback (scale ≤ 0.98, `duration-press`), hover on pointer devices only, focus ring, disabled and loading states that keep the accessible name. Keep variant and size prop names.
- Inputs, textarea, select trigger, checkbox, switch: solid surfaces (forms are data surfaces), consistent heights and radii, `line-strong` borders, brand focus ring, error state via `aria-invalid`, placeholder `ink-faint`. Select content is a floating layer: `.glass-regular` with origin-aware motion (`.popover-motion` or equivalent).
- Badge and status-badge: no uppercase, no tracking; sentence case `text-xs font-medium`; status-badge maps every status it supports onto `--status-*` / `--tone-*` tokens so orders, fulfillment and invoices read the same; a dot only where it signals live state.
- Tooltip: `.glass-regular`, small text, open delay per emil-design-eng (instant when moving between tooltips if Radix supports it), fast exit.
- Progress: track `surface-mid`, fill `brand-mid` or semantic `-mid`.
- Remove every default-palette color, raw color and physical direction class in these files.

**Acceptance:** props stable (or every call site updated); tests pass, with class assertions updated deliberately; light/dark/RTL captures of `dashboard`, `products` and `dialog` show the new controls.

### Task 4: Primitives B — surfaces, layout and data display

**Files:** `apps/web/src/components/ui/{card,card-layout,app-panel,kpi-card,page-header,section-header,page-shell,content-container,data-table-shell,table-scroll,table-pagination,responsive-data-list,tabs,alert,info-banner}.tsx`, the matching rules in `apps/web/src/index.css` section 4/6 (`.kpi-card`, `.data-table*`, `.segmented-tabs*`, `.page-stack`, `.table-scroll`, `.tabs-scroll`), their tests, and any call site that breaks.

**Do:**

- Cards and panels are solid data surfaces: `surface` with a `line` hairline, `shadow-xs` at most, radius from DESIGN.md, consistent padding rhythm. No stock "icon in tinted square + title + number" sameness: KPI cards lead with the value (mono, tabular), label in `ink-muted` sentence case, delta in semantic text tokens.
- Page header: one clear title (`text-2xl font-semibold`), description in `ink-muted`, actions aligned at the end; no decorative eyebrow labels.
- Data table shell: solid rows; header row may be sticky with `.glass-regular`; head text sentence case `text-xs font-medium ink-muted` (no uppercase); row hover `surface-mid`; numeric columns end-aligned (logical) with tabular numbers; density per DESIGN.md.
- Tabs: segmented style with a sliding/indicator state using `ease-spring` within budget; keyboard arrows keep working (Radix).
- Alert and info-banner: semantic `-pale` background with `-mid` hairline and text-safe foreground; icon `size-4`.
- Page shell / content container use `max-w-content`.

**Acceptance:** props stable; `dashboard`, `orders`, `invoices`, `reports` captures in light/dark and one RTL show the new surfaces without regressions; tests pass.

### Task 5: Primitives C — overlays

**Files:** `apps/web/src/components/ui/{dialog,sheet,popover,confirm-dialog,command,sonner}.tsx`, matching index.css rules (sheet motion, popover keyframes, command item styles), tests, call sites.

**Do:**

- Read apple-design (materials, spring motion) and emil-design-eng (popover origins, exits).
- Dialog: `.glass-thick` panel, `shadow-xl`, overlay a quiet scrim (`bg-black/30` dark-tuned, no blur on the overlay if the panel blurs), enter with `ease-spring` ≤ 250ms (scale 0.97→1 + fade), exit faster (`duration-exit`), reduced motion = fade only. Restore the command dialog's shadow.
- Sheet: `.glass-thick`, slide with `ease-spring-soft`, faster exit; logical side handling for RTL (a "right" sheet opens from the inline end).
- Popover: `.glass-regular`, origin-aware motion from the Radix transform origin.
- Command primitive: input row, groups with quiet sentence-case headings, items with selected state on `surface-mid` + brand icon, keycap hints in mono.
- Sonner: toasts on `.glass-regular`, semantic icon colors, no default rich colors.
- Confirm dialog: destructive confirm uses `red-solid`.

**Acceptance:** Radix ARIA intact; `dialog` and `command-palette` captures (light/dark/390/RTL) show glass with legible AA text; tests pass.

### Task 6: Primitives D — empty, loading and error states

**Files:** `apps/web/src/components/ui/{empty-state,error-state,skeleton,page-loading,detail-page-skeleton}.tsx`, `apps/web/src/components/ErrorBoundary.tsx`, `apps/web/src/pages/ErrorPages.tsx`, `apps/web/src/components/FeatureLockedCard.tsx`, `apps/web/src/components/dashboard/DashboardLoading.tsx`, tests, call sites.

**Do:**

- Empty state: compact, left-aligned within its container or centered in a panel per DESIGN.md; a lucide icon in a neutral surface (no tinted gradient blob, no illustration), a plain title, one sentence of help, and a primary next action slot (existing `action` props). Keep props.
- Error state: plain cause + retry action; no stack traces to users; semantic red only on the icon.
- Skeleton: shimmer that respects reduced motion (static when reduced) and RTL direction; shapes match the content they replace. Page-loading and detail-page-skeleton become layout-shaped skeletons, not spinners.
- ErrorBoundary / ErrorPages (404, 403, 500 etc.): restyled on the canvas with the same voice; actions keep their accessible names.
- FeatureLockedCard: neutral card with one upgrade action on `brand-solid`; no gradient, no sparkle.

**Acceptance:** `empty-state` capture (light/dark/390/RTL) shows the designed empty state with a next action; no page-level spinner remains in these files; tests pass.

### Task 7: App shell — layout, sidebar, header, banners, mobile navs

**Files:** `apps/web/src/components/{Layout,Sidebar,Header,HeaderNotifications,BranchSwitcher,LanguageSwitcher,ImpersonationBanner,OfflineBanner,LimitExceededBanner,LayoutTenantAlerts,RestaurantMobileNav,SupplierMobileNav,SupplifyLogo,SubscriptionInfo}.tsx`, `apps/web/src/components/sidebar/*`, `apps/web/src/components/assistant/AssistantFab.tsx`, `apps/web/src/components/headerContextAction.ts`, index.css section 4 (workspace shell), tests, i18n keys for new menu labels.

**Do:**

- Glass lives here: top bar `.glass-thin` (sticky), sidebar `.glass-thin` on desktop and `.glass-thick` as the mobile drawer, mobile bottom navs `.glass-regular` with safe-area padding. Content scrolls under the chrome so the glass has something to refract.
- Sidebar: calm section headings in sentence case (no uppercase), active item = surface step + hairline + brand icon (already in CSS; finish it in markup), counts in mono `text-2xs` neutral pills (warning tone only when it means attention), collapsed state keeps tooltips, account block at the bottom.
- Header: breadcrumb/title, command trigger with mono keycap, notifications, branch switcher, upgrade action, user menu. The upgrade action must pass AA in dark mode (it fails today): use `brand-solid` + `on-brand` or a neutral outline.
- Theme switch: add Light / Dark / System to the user menu popover in `Header.tsx` (the popover at the user avatar), wired to `useThemePreference()` from `apps/web/src/lib/theme.ts` (a radio group or segmented control with `role="radiogroup"`/`aria-checked` semantics; lucide `Sun`/`Moon`/`Monitor` icons). Add `en` and `ar` labels. Do not touch the existing menu items' names.
- Banners (limit exceeded, impersonation, offline, tenant alerts, billing overdue placement): one consistent banner style from Task 4's alert/info-banner rules; the limit banner stops being a loud amber slab: `amber-pale` + hairline, text-safe copy, one action.
- AssistantFab: neutral glass or brand-solid with correct contrast; no glow.
- Mobile navs: active tab uses brand, inactive neutral; labels never truncate at 375px; touch targets ≥ 44px.

**Acceptance:** `dashboard`, `orders` captures in light/dark at 1440 and 390 plus RTL show the glass chrome, the account menu theme switch works (capture the open user menu with a scratch Playwright step or describe a manual check), Upgrade passes AA in dark (state the measured ratio), tests pass (`Layout`, `Sidebar*`, `Header*` tests).

### Task 8: Command palette showpiece

**Files:** `apps/web/src/components/search/CommandPalette.tsx`, `apps/web/src/components/search/SearchHistoryDropdown.tsx`, command rules in index.css, tests that cover the palette.

**Do:**

- Read apple-design and emil-design-eng in full; this is the showpiece.
- `.glass-thick` panel centered in the upper third, `shadow-xl`, wide enough for results with meta (max ~640px), input row large and calm with a leading search icon and an `Esc` keycap, results grouped with quiet headings, selected item on a surface step with the brand icon and a trailing `↵` keycap, item meta (type, ID in mono) at the end, footer hint row with keycaps (navigate, open, close) in `ink-faint`.
- Motion: enter with `ease-spring` (scale 0.96→1, translateY 4px→0, fade) ≤ 250ms; exit `duration-exit`; results list height animates without jank or not at all; reduced motion = fade.
- Empty and loading results states: a skeleton row set while searching, a plain "No results for “x”" with a suggestion.
- Keyboard: unchanged behavior (Ctrl/⌘+K, arrows, Enter, Esc); cmdk ARIA intact.
- Mobile 390: near-full-width sheet-like palette pinned to the top with safe-area padding.

**Acceptance:** `command-palette` captures (light/dark/1440/390 + RTL) look like a product people would screenshot and text on glass passes AA; palette tests pass; no new dependency.

### Task 9: Admin shell and admin primitives

**Files:** `apps/web/src/components/admin/shell/*`, `apps/web/src/components/admin/{adminUi,AdminPageHeader,AdminKpiCard,AdminTenantPicker}.tsx`, admin shell rules in index.css section 5, `apps/web/src/lib/adminPreferences.ts` only if styling hooks need it (no behavior change), admin shell tests.

**Do:**

- Same chrome language as Task 7: `.glass-thin` top bar and desktop sidebar, active link = surface step, no uppercase group labels, neutral avatar.
- Admin primitives (`adminUi`, page header, KPI card) align with Tasks 3–4 primitives (reuse them where the props allow).
- Admin keeps its own theme preference flow (adminPreferences); do not merge it with the tenant theme switch.

**Acceptance:** capture `/admin` (ad-hoc `--path /admin --role none` will show login; if no admin fixture user exists, state that and verify with tests and a code-level review of classes) and tests pass (`AdminShell.test.tsx` etc.).

### Task 10: Key screens — dashboards

**Files:** `apps/web/src/pages/{DashboardPage,SupplierCommandCenterPage,SupplierHome}.tsx`, `apps/web/src/components/dashboard/*` (including `dashboard.css`, `workspace-guide.css`), dashboard locale keys in `apps/web/src/i18n/locales/{en,ar}/dashboard.json` and `common.json` where greeting copy lives.

**Do:**

- Remove greeting fluff ("Good afternoon, QA" and similar) in favor of a plain page title and the workspace context; update `en` and `ar` copy and any test asserting it, deliberately.
- KPI strip uses the Task 4 KPI card; widgets are solid surfaces with a clear hierarchy, not identical stock cards; spend trend chart uses the chart palette (`--chart-*`, grid/axis tokens) and a styled tooltip (`.glass-regular`).
- Post-onboarding banners and the workspace guide: plain copy, no gradients/emoji/sparkles.
- Loading uses designed skeletons (Task 6); empty widgets offer a next action.

**Acceptance:** `dashboard` and `restaurant-dashboard` captures light/dark/1440/390 + RTL; tests pass.

### Task 11: Key screens — orders list and order detail

**Files:** `apps/web/src/pages/{OrdersPage,OrderDetailPage}.tsx`, `apps/web/src/components/orders/**`, `apps/web/src/components/ordering/AddToOrderingListButton.tsx`, related locale keys and tests.

**Do:**

- Orders list: dense, legible solid table on the Task 4 data-table shell; order number and amounts mono; status badges from status-badge; filters as a calm toolbar; sticky glass header allowed; mobile list (`OrdersResponsiveList`) as solid cards with a clear primary line.
- Remove the emoji at `OrdersPage.tsx` (~line 254) and any uppercase micro-labels.
- Order detail: header with order number (mono), status, key facts and actions; tabs (Task 4); timeline uses status tokens; delivery tracking panel keeps maps lazy.
- Break-ui pass: long restaurant names, 7-digit amounts, many line items, RTL; fix truncation and overflow.

**Acceptance:** `orders` and `order-detail` captures light/dark/1440/390 + RTL; tests pass.

### Task 12: Key screens — fulfillment and dispatch

**Files:** `apps/web/src/pages/{FulfillmentPage,SupplierRunSheetPage,DriverDeliveriesPage}.tsx`, `apps/web/src/components/fulfillment/**`, `apps/web/src/components/driver/**`, `apps/web/src/components/maps/**` (styling only; maps stay lazy), related tests.

**Do:**

- Dispatch board and route panels: solid data surfaces, status tokens for fulfillment states, mono for route/order IDs, clear selected state on brand.
- Remove the gradient in `DriverRoutePanel.tsx` (~line 175) and any decorative pulse; a live-location dot may pulse only if it means live.
- Driver sticky action bar: `.glass-regular` floating bar with safe-area padding and ≥ 44px targets.
- Map markers use tokens (already in index.css); map containers keep lazy loading.

**Acceptance:** `fulfillment` captures light/dark/1440/390 + RTL, plus ad-hoc `--path /app/run-sheet` (or the actual run-sheet route from `App.tsx`) and the driver deliveries route with `--role driver`; tests pass.

### Task 13: Key screens — products and inventory

**Files:** `apps/web/src/pages/{ProductsPage,ProductDetailPage,InventoryPage,RestaurantInventoryPage}.tsx`, `apps/web/src/components/products/**`, `apps/web/src/components/inventory/**`, `apps/web/src/components/restaurant/inventory/**`, related tests.

**Do:**

- Product catalog table/rows: SKU mono, price and stock tabular, stock state via semantic tokens (stock bar `-mid` fills), images in consistent rounded frames with a neutral placeholder (no illustration).
- Remove the pulse at `ProductBulkUploadDialog.tsx` (~line 157) unless it marks live progress (then use a determinate progress bar if progress is known).
- Inventory tabs and intelligence cards: not identical stock cards; plain headings; semantic tones only for real states (low stock, expiring).
- Break-ui pass on long product names and many categories.

**Acceptance:** `products` captures light/dark/1440/390 + RTL, plus ad-hoc inventory routes for supplier and restaurant; tests pass.

### Task 14: Key screens — invoices and billing

**Files:** `apps/web/src/pages/InvoicesPage.tsx`, `apps/web/src/components/invoices/**`, `apps/web/src/components/billing/**`, `apps/web/src/features/billing/**`, `apps/web/src/components/UpgradeModal.tsx`, related tests.

**Do:**

- Invoice list on the data-table shell; invoice numbers and amounts mono; paid/overdue/etc. via `--status-paid`/`--status-overdue` tones; stats cards from the KPI primitive.
- Invoice detail and payment dialogs on the Task 5 dialog; amounts right-aligned logically with tabular numbers.
- Billing overdue banner uses the shared banner style; payment modal and upgrade modal: no gradients or sparkle; one clear primary action.

**Acceptance:** `invoices` captures light/dark/1440/390 + RTL; tests pass.

### Task 15: Key screens — marketplace and suppliers

**Files:** `apps/web/src/pages/{SuppliersPage,SupplierDetailPage,CategoryPage,RestaurantsPage,RestaurantDetailPage,PublicSupplierCatalogPage}.tsx`, `apps/web/src/components/marketplace/**`, `apps/web/src/components/deals/**`, related tests and snapshots.

**Do:**

- Remove decorative gradients at `RestaurantsPage.tsx` (~lines 476, 628), `SupplierDetailPage.tsx` (~line 222), `DealCard.tsx` (~line 300) and the emoji at `DealCard.tsx` (~line 185); remove "New" sparkle-style badges.
- Supplier cards and detail header: logo in a consistent frame, name, rating and facts in a calm row; follow/add actions keep their accessible names (the `FollowAndAddButton` snapshot may need a deliberate update).
- Category browse uses the lucide category icons with the neutral/semantic tints already defined.
- Deals: plain discount display, brand only for the primary action.

**Acceptance:** ad-hoc captures of the restaurant-role suppliers list and a supplier detail page (light/dark/390 + RTL) and the supplier-role restaurants list; tests pass.

### Task 16: Key screens — reports and the chart palette

**Files:** `apps/web/src/pages/reports/ReportsPage.tsx`, `apps/web/src/components/reports/**`, a new shared chart theme module `apps/web/src/lib/chartTheme.ts` (or the existing chart helper if one exists), every recharts call site found with `rg -l "from 'recharts'" apps/web/src` (style props only), related tests.

**Do:**

- One chart palette: series colors from `--chart-1..5` (read via CSS variables so tenant brand and dark mode apply), grid `--chart-grid`, axis `--chart-axis`, tick text `text-2xs` tabular; no default rainbow; one hue family plus restrained support colors.
- Styled tooltip component: `.glass-regular`, mono values, series swatches; shared by every chart.
- Charts stay lazy-loaded (check that `recharts` does not enter the eager bundle: `pnpm --filter @supplify/web build` then `node apps/web/scripts/eager-bundle-size.mjs` from `apps/web`).
- Report filters bar and panels on the Task 4 primitives.

**Acceptance:** `reports` captures light/dark/1440/390 + RTL; every recharts usage consumes the shared theme; eager bundle within budget (state the number); tests pass.

### Task 17: Sweep — restaurant operations pages

**Files:** `apps/web/src/pages/{CartPage,ReceivingPage,QuickListsPage,QuoteRequestsPage,QuoteRequestDetailPage,CreateQuoteRequestPage,ContractPricingPage,MyContractPricesPage,PriceIntelligencePage,ReservationsPage,StaffPage,StaffSelfServiceDashboard,ChatPage}.tsx`, `apps/web/src/pages/recipes/**`, `apps/web/src/components/{cart,receiving,quick-lists,recipes,reservations,staff,chat}/**`, `apps/web/src/features/cart/**`, `apps/web/src/components/{ContractPriceDisplay,MyContractPriceRow,RecommendedBadge,CalendarView,ActivityLogTab}.tsx`, related locale keys and tests.

**Do:**

- Bring every page onto the primitives and tokens; remove default-palette and raw colors; logical properties.
- Known tells: emoji at `CartPage.tsx` (~line 408), `ReceivingPage.tsx` (~line 195), `tableBuilderShared.tsx` (~lines 109–113) and the `orderReferenceMessage` string in `chat.json` (en and ar); gradients at `StaffTodayTab.tsx` (~line 187) and `ReservationTableBuilder.tsx` (~lines 1030, 1042). Find the rest with `rg -n "uppercase|bg-gradient|animate-pulse|animate-ping|text-(gray|slate|zinc|neutral|violet|purple|indigo|emerald|green|blue|sky|rose|pink|orange|yellow)-|bg-(gray|slate|zinc|neutral|violet|purple|indigo|emerald|green|blue|sky|rose|pink|orange|yellow)-" <files>`.
- Chat bubbles: outgoing on `brand-solid`, incoming on `surface-mid`; composer solid.
- Calendar (FullCalendar) already themed via index.css; check it in dark.

**Acceptance:** the rg command above returns no hits in these files except justified live-state pulses (list them); ad-hoc captures (light/dark/390 + RTL) of cart, receiving, quick lists, reservations and recipes with `--role restaurant`; tests pass.

### Task 18: Sweep — supplier, organization, settings and engagement pages

**Files:** `apps/web/src/pages/{SupplierQuoteInboxPage,SupplierQuoteResponsePage,SupplierSettingsPage,SupplierCustomerGrowthPage,SettingsPage,OrgOverviewPage,RestaurantOrgOverviewPage,BranchDetailPage,RestaurantOnboardingPage}.tsx`, `apps/web/src/pages/{promotions,loyalty,disputes,deals}/**`, `apps/web/src/components/{supplier,restaurant/onboarding,settings,org,promotions,loyalty,disputes,support,reviews,notifications,invite}/**`, `apps/web/src/components/restaurant/{RestaurantDeliveryLocationCard,RestaurantPayablesPanel}.tsx`, `apps/web/src/components/{BranchAccountsPanel,LogoUpload,StaffPortalAccessPanel,WarehouseStaffAccess,TeamRolesPanel.jsx,RolePermissionChecklist.jsx}`, `apps/web/src/features/monetization/**`, related locale keys and tests.

**Do:** same as Task 17 (primitives, tokens, logical properties, the same rg sweep). Settings hub: a calm two-level layout (tabs scroll on mobile), forms solid. Supplier intelligence panels: vary composition by content; no identical stock cards; semantic tones only for real states. Branding settings: make the brand-colors description translatable if it is hardcoded English (`en` + `ar`).

**Acceptance:** rg sweep clean in these files (justify exceptions); ad-hoc captures (light/dark/390 + RTL) of `/app/settings` (supplier), restaurant settings/onboarding, promotions, disputes and an org overview; tests pass.

### Task 19: Sweep — admin console panels and tabs

**Files:** `apps/web/src/pages/AdminDashboardPage.tsx`, `apps/web/src/components/admin/**` except `shell/*`, `adminUi.tsx`, `AdminPageHeader.tsx`, `AdminKpiCard.tsx`, `AdminTenantPicker.tsx` (done in Task 9), related tests.

**Do:** same sweep (primitives, tokens, logical properties, rg sweep). Usage bars and status badges on semantic tokens; tables on the data-table shell; drawers on the sheet primitive.

**Acceptance:** rg sweep clean (justify exceptions); admin tests pass; if no admin fixture user exists for captures, say so and rely on tests and code review.

### Task 20: Auth and public pages, Keycloak theme

**Files:** `apps/web/src/components/auth/{entry.css,setup.css,EntryLayout.tsx}`, `apps/web/src/features/auth/**`, `apps/web/src/pages/{LoginPage,RegisterPage,RegisterCompletePage,AccountActivationPage,InviteAcceptPage,BranchInviteAcceptPage,LegalDocumentPage,LegalReacceptPage,AccountDeletionPage,StaffSelfServiceLogin,PublicReservationPortal,PublicReservationConfirmation,PublicReservationManage,PublicReservationWaitlistOffer,OAuthRedirect}.tsx` (OAuthRedirect lives in components), `apps/web/src/pages/consumer/**`, `apps/web/src/pages/publicSales/**`, `apps/web/src/components/{public,consumer,legal}/**`, `apps/web/src/components/staff/portal/StaffPortalShell.tsx`, and the Keycloak login theme under `deploy/keycloak/providers/email-otp/src/main/resources/theme/email-otp/login/` (resources and `theme.properties`).

**Do:**

- Entry pages: replace the Georgia serif and any old styling in `entry.css`/`setup.css` with the Geist type system and tokens; calm canvas with the ambient layer; one clear form card (solid) and the brand mark; dark mode works.
- Public reservation portal, consumer storefront (shell, menu, cart drawer, floating cart bar as `.glass-regular`, order stepper with status tokens), public sales, legal pages (`legal-prose` max 68ch): same tokens, no gradients/emoji, logical properties, 375px.
- Keycloak theme: align its CSS with the new tokens (font stack, colors, radius, focus ring) using plain CSS (the theme cannot load the app bundle; self-host or system-fallback the font as the theme allows), and bump the `?v=` cache-buster in `theme.properties` because the look changes.

**Acceptance:** `login` captures light/dark/1440/390 + RTL; ad-hoc captures of a public reservation page and the consumer storefront (`--role none`, using a real public route from `App.tsx`); `theme.properties` `?v=` bumped; tests pass.

### Task 21: Docs — parity log and UI docs

**Files:** `docs/mobile/MOBILE_FEATURE_PARITY.md`, docs that describe web UI conventions or the components changed (find with `rg -il "tailwind|design system|ui conventions|components/ui|glass|dark mode|theme" docs --glob "!docs/archive/**"`), `docs/mobile/SUPPLIFY_DESIGN_SKILLS.md` if it references web tokens, onboarding docs only if counts they state changed.

**Do:**

- Add a dated (2026-12-09) entry to `docs/mobile/MOBILE_FEATURE_PARITY.md`: web-only visual redesign with no API, auth, RBAC or type contract change, so mobile is skipped in both `supplify-mobile` and `supplify-mobile-ios`; DESIGN.md tokens can later inform the mobile design system. Match the file's existing entry format.
- Update the UI docs found above to describe the new tokens, materials, theme switch, fonts and icon system, pointing at DESIGN.md instead of duplicating it.

**Acceptance:** entry present in the existing format; every doc that described the old UI conventions now matches the code; no doc claims something the code does not do.
