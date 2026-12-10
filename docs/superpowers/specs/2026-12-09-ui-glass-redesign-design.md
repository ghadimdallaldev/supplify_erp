# Supplify ERP web UI redesign — modern, de-slopped, glass-layered (spec)

Source: owner brief, 2026-12-09. This file is the binding spec for the plan at
`docs/superpowers/plans/2026-12-09-ui-glass-redesign.md`. The brief text below is
verbatim; owner decisions taken after it are listed first.

## Owner decisions (2026-12-09)

- Type: Geist (UI) + Geist Mono (SKUs, IDs, amounts) + Noto Sans Arabic, self-hosted via `@fontsource-variable/*`.
- Icons: lucide-react, upgraded; `@phosphor-icons/react` removed.
- Theme: Light / Dark / System switch in the account menu, stored per device (`localStorage` key `supplify.theme`).
- Motion: CSS `linear()` springs, no new motion dependency.

## Brief (verbatim)

You are redesigning the web UI of Supplify ERP (apps/web, React 18 + Vite + Tailwind 3 + Radix + cmdk + sonner + recharts + lucide-react). The goal is to take it from "competent SaaS" to a best-in-class product tool that people would screenshot: precise, calm, premium, with real depth. You have full freedom to install skills and packages for icons, type, color, motion, charts or anything else, as long as you justify each one (see "Packages").

Read AGENTS.md first and follow it. It overrides anything here.

### 1. Design skills

impeccable (main design workflow: direction, critique, audit, polish, and writing DESIGN.md) — `C:/Users/ghadi.mdallal/.claude/skills/impeccable/SKILL.md`; unslop (finding and removing AI-generated tells, in its order: spacing, color, icons, copy, type, layout, details, visuals, motion) — `C:/Users/ghadi.mdallal/.codex/skills/unslop/SKILL.md`; apple-design (translucent materials, depth, vibrancy, optical type, spring motion — the glass reference) — `C:/Users/ghadi.mdallal/.claude/skills/apple-design/SKILL.md`; emil-design-eng (interaction polish: press and hover states, popover origins, tooltip timing) — `C:/Users/ghadi.mdallal/.claude/skills/emil-design-eng/SKILL.md`; web-design-guidelines (accessibility and UX compliance review at the end) — `C:/Users/ghadi.mdallal/.claude/skills/web-design-guidelines/SKILL.md`; break-ui (stress-testing redesigned tables and cards with worst-case data) — `C:/Users/ghadi.mdallal/.claude/skills/break-ui/SKILL.md`. Repo skills in `.agents/skills/` (animate, choreograph, improve-animations, animation-performance, ask-sonner, supplify-qa) for motion, library choice and QA of the running app.

### 2. Design direction

PRODUCT.md currently lists glassmorphism as an anti-reference. The owner has changed that. Update PRODUCT.md first: remove glassmorphism from the anti-references and add a "Materials & depth" principle that describes the rules below. Then write a DESIGN.md at the repo root, using the impeccable skill's format, with the complete token system and component rules. Every later step must follow it.

North star: Linear, Vercel, Raycast, Arc and visionOS. Layered translucent chrome over a calm, legible canvas, so the content stays the hero. It should not look like a Dribbble glass card demo.

**Glass, done right (non-negotiable rules)**

Glass is for floating and chrome layers only: top bar, sidebar (subtle), command palette, popovers, dropdowns, sheets, dialogs, toasts, sticky table headers and floating action bars. Data surfaces stay solid: tables, forms, KPI values and long text. An operator reading 200 order rows must never read text over blur.

Build it as tokens, not one-off classes: --glass-bg, --glass-border, --glass-blur, --glass-saturate, --glass-highlight (a 1px inner top highlight), --glass-shadow. Define 2–3 material levels, for example thin (chrome), regular (popovers and menus) and thick (dialogs and sheets).

Always ship a fallback: @supports not (backdrop-filter: …) gives a solid surface. Honor prefers-reduced-transparency (go solid) and prefers-contrast: more.

Give the glass something to refract. Use a quiet, low-chroma ambient canvas (a soft mesh or noise behind the app shell, very subtle, static or near-static). No purple-to-pink gradient blobs, no neon glows, no gradient text, no animated aurora behind data.

Text on glass must still meet WCAG AA (4.5:1 for body text). Verify this in light and dark mode.

Performance: limit nested backdrop-filter layers (never blur inside blur) and check scrolling performance on long tables.

**Remove the slop**

Run the unslop audit on the whole app and fix every tell it finds, including: uppercase tracked micro-labels, emoji in labels, "New ✨" badges, decorative gradients, pulsing dots that don't mean live state, uneven spacing, identical stock cards in every section, vague copy ("Manage your stuff easily"), and placeholder illustrations. Copy should be direct and plain.

**Type, color, icons**

Type: pick a distinctive but highly legible variable UI font (for example Geist, Inter Display/Inter, or another serious option), with a mono for SKUs, IDs and amounts. Self-host it through @fontsource-variable/\* and drop the Google Fonts link. Use tabular numbers everywhere money or quantities appear, and build a real type scale with optical tracking.

Color: use OKLCH tokens throughout. Keep the violet brand accent but make it more refined, and reserve it for primary actions, current selection and state. Neutrals should be slightly tinted, not dead gray. Define semantic status colors (success, warning, danger, info) plus order and fulfillment status tokens, and use them consistently. Build full light and dark themes. darkMode: ['class'] is already configured; make sure dark mode is first-class, not inverted. Glass looks best in dark mode, so make dark mode great.

Tenant branding: TenantBrandingProvider.tsx lets tenants override brand color. The new token system must still accept a tenant accent and derive hover, pale and ring tones from it, keeping contrast AA.

Icons: the app uses lucide-react@0.294 (about 287 files) plus @phosphor-icons/react in one file (components/marketplace/categoryIcons.ts). Choose one icon system: upgrade lucide, move to Phosphor (it has duotone and fill weights, which suit glass), or use another serious set. Apply it consistently with a single stroke width and size scale. Remove the unused library.

**Motion**

Motion should convey state, not flair: 150–250ms, springs for sheets, popovers and the command palette, and staggered entrances only where they help orientation (use the choreograph skill). Honor prefers-reduced-motion, which is already wired up. You may add motion (Framer Motion) if CSS isn't enough. Lazy-load it so it doesn't land in the eager bundle.

### 3. Scope and order of work

Work on a new branch off dev, for example feat/ui-glass-redesign. Never commit to main or prod. Commit in small, reviewable steps, one per phase.

Foundations. Update PRODUCT.md, write DESIGN.md, then rebuild the tokens in apps/web/src/index.css (about 2000 lines; consolidate and delete dead rules) and apps/web/tailwind.config.js. Add the glass material utilities and the ambient canvas.

Primitives in apps/web/src/components/ui/ (button, card, dialog, sheet, popover, select, tabs, tooltip, badge, status-badge, kpi-card, data-table-shell, page-header, page-shell, empty-state, error-state, skeleton, sonner, command and the rest). Redesign each once, here, so the pages inherit the change. Keep their public props stable, or update every call site.

App shell: Layout.tsx, Sidebar.tsx, Header.tsx, components/sidebar/_, components/search/CommandPalette.tsx, the mobile navs, and components/admin/shell/_. This is where the glass lives. Make the command palette the showpiece.

Key screens, in this order: dashboard (components/dashboard/\*, DashboardPage, SupplierCommandCenterPage), orders list and order detail, fulfillment and dispatch, products and inventory, invoices, marketplace and suppliers, and reports (use recharts with a consistent chart palette, styled tooltips and no default rainbow colors). Then sweep the remaining roughly 79 pages so nothing looks like the old system.

Auth and public pages: login and register entry (components/auth/entry.css, setup.css), the public reservation portal, the consumer storefront, and the legal pages. If you change the look of the Keycloak login theme, bump the ?v= cache-buster in theme.properties, because browsers cache theme CSS for 30 days.

Empty, loading and error states across the app: designed skeletons, useful empty states with a clear next action, and no generic spinners.

Out of scope: apps/web/demo/, the API, DB migrations, and feature behavior. This is a visual and interaction redesign. Don't change data flow, permissions, routes or API calls.

### 4. Packages

You may add packages for fonts, icons, motion, color tooling, a drawer (vaul), Radix primitives you need, and so on. Rules: justify each addition in the commit message and in the final report. Run pnpm --filter @supplify/web analyze (rollup visualizer) before and after. The eager JS bundle must not grow by more than about 15 KB gzip overall. Lazy-load heavy things such as motion, charts and maps. Earlier performance passes cut the eager bundle by 41%, so don't undo that. Remove what you replace, such as the unused icon library and dead CSS.

### 5. Constraints you must respect

RTL: the app is i18n'd and has RTL support (:dir(rtl) rules exist). Use logical properties (inset-inline, padding-inline, ms-/me-) and check one Arabic-locale screenshot per phase.

Responsive: the layout must work from 375px phones to wide desktop. Use the single shared content width (--content-max) and keep the "one width everywhere" principle.

Accessibility: WCAG 2.1 AA contrast in both themes, visible focus rings on every interactive element, full keyboard navigation, and correct Radix ARIA.

Tests: existing tests query by role, text and labels. Don't break them by changing accessible names. If a test asserts an old class or markup, update the test deliberately, never by deleting it.

### 6. Verification

pnpm typecheck; pnpm --filter @supplify/web lint; pnpm test:web (one-shot vitest run, not watch mode); pnpm --filter @supplify/web build. Then run the app and use Playwright to take before and after screenshots of: dashboard, orders list, order detail, fulfillment, products, invoices, reports, the command palette open, a dialog open, login, and one empty state. Capture each in light and dark at 1440px and 390px, plus one RTL capture. Save them under tests/qa/docs/qa/ui-redesign-2026-12/ and reference them in the report. Finish with a web-design-guidelines review pass and fix what it finds.

### 7. Docs (required by AGENTS.md)

Add a dated entry to docs/mobile/MOBILE_FEATURE_PARITY.md: this is a web-only visual redesign with no API, auth, RBAC or type contract change, so mobile is skipped. Note that DESIGN.md tokens can later inform the mobile design system. Update any docs/ pages that describe UI conventions or components you changed.

### 8. Final report

Give a short summary covering: the direction you chose and why, the token system, the skills and packages added (each with a reason), the bundle size before and after, the screenshot index, anything you deliberately left out, and follow-ups.
