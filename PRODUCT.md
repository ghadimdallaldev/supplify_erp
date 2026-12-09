# Product

## Register

product

## Users

Restaurant operators, suppliers/distributors, their staff, drivers, and platform
admins. They work inside Supplify all day to run a food-supply B2B operation:
placing and fulfilling orders, managing inventory and deliveries, handling
billing/subscriptions, reservations, staff, and disputes. Context is task-heavy
and repeated — speed, density, and trustworthiness matter more than novelty.

## Product Purpose

Supplify is a multi-tenant ERP + B2B marketplace for the restaurant supply chain
(orders, fulfillment/delivery, inventory, billing, suppliers, staff, reservations,
admin). Success is operators trusting it for daily work: every screen legible at a
glance, consistent, and fast.

## Brand Personality

Confident, crisp, modern. Three words: **precise, calm, premium.** It should feel
like a best-in-class product tool (Linear, Vercel, Raycast, Arc, visionOS) — not
enterprise software. Voice is direct and plain; the UI disappears into the task.

## Anti-references

- Generic enterprise ERP dashboards (SAP/NetSuite/Odoo): dense gray chrome, tiny
  fonts, inconsistent page widths, weak hierarchy, everything the same visual weight.
- "Bootstrap admin template" look: stock cards everywhere, timid typography.
- Over-decoration: gradient text, decorative motion, loud color on inactive states.
- Dribbble glass demos: frosted cards over purple-to-pink blobs, neon glows, animated
  aurora behind data, text set over blur.

## Design Principles

1. **One width, everywhere.** Page content sits in a single shared container so the
   layout never jumps between screens.
2. **Confident hierarchy.** Page titles and top-of-page summaries read large and
   clear; secondary text stays legible (WCAG AA), never decorative gray.
3. **Earned familiarity.** Standard SaaS patterns (top bar + side nav, tables,
   tabs), consistent component vocabulary screen to screen.
4. **Restrained color.** Calm neutrals; the violet brand accent is reserved for
   primary actions, current selection, and state — not decoration.
5. **Motion conveys state, not flair.** 150–250ms, reduced-motion honored.
6. **Materials & depth.** Translucent glass is a material for floating and chrome
   layers only: top bar, sidebar (subtle), command palette, popovers, menus, sheets,
   dialogs, toasts, sticky table headers and floating action bars. Data surfaces —
   tables, forms, KPI values, long text — stay solid; nobody reads order rows over
   blur. Glass comes in three thicknesses (thin chrome, regular menus, thick
   dialogs), is never stacked inside another blur, and always ships a solid
   fallback for browsers without `backdrop-filter`, `prefers-reduced-transparency`
   and `prefers-contrast: more`. It sits over a quiet, static, low-chroma canvas so
   there is something to refract — no gradient blobs, neon glows or animated
   backgrounds. Text on glass meets WCAG AA in both themes.

## Accessibility & Inclusion

WCAG 2.1 AA: body text ≥4.5:1, large text ≥3:1. Honor `prefers-reduced-motion`
(already wired). Keyboard focus states on all interactive elements.
