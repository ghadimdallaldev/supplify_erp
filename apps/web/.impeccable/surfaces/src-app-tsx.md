---
version: 1
slug: 'src-app-tsx'
primary_target: 'src/App.tsx'
related_targets: ['src/components/Layout.tsx', 'src/pages/LoginPage.tsx']
---

# Supplify web app (apps/web)

Scope: every authenticated tenant and admin screen, plus auth/public entry pages. Mode: Operate.
Audience: restaurant operators, supplier/distributor staff, drivers, platform admins, all day, repeated tasks.
Job: place, fulfil and reconcile B2B food-supply orders; inventory, invoices, reports.
Constraints: no route, permission, API or data-flow changes; eager JS growth <= ~15 KB gzip; RTL (Arabic); 375px to wide desktop; WCAG 2.1 AA both themes.

## Direction contract

THESIS: Layered translucent chrome over a calm, legible canvas, so content stays the hero. Refuses the ERP default of opaque gray bars and same-weight stock cards, and the glass-demo default of frosted cards over color blobs.

OWN-WORLD: Frosted cooler-door glass over cool steel. Neutrals in OKLCH, hue ~285, chroma <= 0.012; one refined violet accent (oklch ~0.52 0.2 285 light / 0.74 0.14 285 dark) for primary action, selection and state only. Glass in three thicknesses (thin chrome, regular menus, thick dialogs) with a 1px inner top highlight. Geist for the interface, Geist Mono ticket stubs for order IDs, SKUs and amounts, tabular figures. Hairlines at ~8% ink. Static low-chroma mesh-and-grain canvas behind the shell.

STORY: An operator opens the app, reads what needs action now (pending orders, low stock, overdue invoices), acts in one or two moves, and jumps anywhere through the command palette without touching the mouse.

FIRST VIEWPORT: Glass sidebar (thin, 256px) on the start edge, glass top bar (56px) with breadcrumb, search trigger as a keycap field, notifications, account. Content column on solid surfaces at --content-max: page title (28px, weight 560) with the period, one action row, a compact four-figure stat strip, then the main chart at two-thirds width beside a ranked list.

FORM: Product shell (side rail + top bar), position 1 of 1. seed: none (pinned) — "Linear, Vercel, Raycast, Arc and visionOS. Layered translucent chrome over a calm, legible canvas, so the content stays the hero." Signature interaction: the command palette as a thick frosted pane that materializes (blur + scale spring) and filters pages with mono keycaps. Motion grammar: 150-250ms, critically damped CSS linear() springs for sheets/popovers/palette, one ease-out curve elsewhere, reduced motion cross-fades.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Keycloak login theme follows the entry page tokens; bump ?v= when its CSS changes.
