# Supplify web glass redesign verification

The redesign on `feat/ui-glass-redesign` uses translucent navigation and overlays over solid forms and data surfaces. Geist, Geist Mono and Noto Sans Arabic establish the type hierarchy. Semantic OKLCH tokens keep actions and statuses legible in both themes. The design contract is [DESIGN.md](../../../../../DESIGN.md).

## Baseline

- Eager JavaScript was 428.5 KB gzip and eager CSS was 28.4 KB gzip. The JavaScript ceiling is 443.5 KB gzip.
- The [before captures](before/index.json) and [after captures](after/index.json) cover 12 primary screens in Chromium at 1440 px and 390 px, with five variants per screen. Nine additional Arabic baseline views were captured from `47e0a7ea` with the original Lucide version and added to the 51 original captures.
- The foundation packages are `@fontsource-variable/geist` for interface text, `@fontsource-variable/geist-mono` for IDs and amounts, and `@fontsource-variable/noto-sans-arabic` for Arabic. The `lucide-react` upgrade replaced Phosphor so the web UI uses one icon family. Overlay motion uses CSS, including reduced-motion handling.

## Phase evidence

These runs use the isolated loopback web and API fixture. Scratch paths are relative to the repository root.

The after index contains 60 captures. The 22 supplemental route groups contributed 110 successful captures. Five additional screenshots cover the Keycloak entry page.

| Plan phase                           | Evidence                                                                                                                                                                                                                                                                                                               |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1–2. Foundations and design contract | Foundation commits `47e0a7ea`, `0bc8b02d`, `0b25f713` and design contract `f115013c`. Web lint passed. The baseline uses the original screenshot harness.                                                                                                                                                              |
| 3. Actions, form controls and badges | 9 focused tests passed. Dashboard and quick-list dialog captures are in `tmp/ui-redesign/task-3`. All five Products variants rendered on retest in `tmp/ui-redesign/task-3-products-retest` after rebuilding the Vite dependency prebundle. The harness now rejects route-error pages and verifies document direction. |
| 4. Surfaces, layout and data display | 18 focused tests passed. Reviewed 20 dashboard, orders, invoices and reports captures in `tmp/ui-redesign/task-4`, including Arabic. Root typecheck and web lint passed.                                                                                                                                               |
| 5. Overlays                          | 18 focused tests passed. Reviewed 10 quick-list dialog and command palette captures in `tmp/ui-redesign/task-5`.                                                                                                                                                                                                       |
| 6. Empty, loading and error states   | 27 focused tests passed. Reviewed five disputes empty-state captures in `tmp/ui-redesign/task-6`. The existing Open dispute action is above the empty list.                                                                                                                                                            |

The workspace shell and theme phase passed 10 focused tests. Dashboard, orders and account menu captures are in `tmp/ui-redesign/task-7`. The account menu switched, followed the OS theme, persisted across reload and returned focus after Escape. The Arabic restaurant navigation fit at 375 px with 69 px-high targets. The dark Upgrade action measured 5.85:1.

The command palette phase passed six focused header and dialog tests and produced five captures in `tmp/ui-redesign/task-8`. Results are filtered locally from the available navigation entries, so the interface has no remote loading state.

The admin shell phase passed 14 focused tests. The signed-out admin gate was captured in `tmp/ui-redesign/routes/admin-signed-out`, including Arabic. The fixture has no authenticated platform-admin user. Admin shell, dashboard and panel behavior was exercised in component tests and the layouts were reviewed in code.

| Plan phases                             | Final browser evidence                                                                                                                                                                                                                                                                                                       |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 10–11. Dashboards and orders            | The after index contains both dashboards, the supplier orders list and a seeded order detail. The supplier command center is in `tmp/ui-redesign/routes/command-center`. The desktop and 375 px Arabic stress check used a long customer name, a seven-digit amount and 35 order lines.                                      |
| 12. Fulfillment and dispatch            | The after index includes fulfillment. The run sheet and signed-in driver workspace are in `tmp/ui-redesign/routes/run-sheet` and `tmp/ui-redesign/routes/driver-deliveries`. The driver fixture has real assignments on the isolated API. The final dark mobile run checked the GPS warning and the sticky delivery actions. |
| 13–14. Inventory and billing            | The after index includes products and invoices. Both inventory routes are in `tmp/ui-redesign/routes/`, and `tmp/ui-redesign/stress/` includes the unbroken product name, long SKU and multiple tags at desktop width and 375 px.                                                                                            |
| 15–16. Marketplace and reports          | The restaurants list, suppliers list and seeded supplier detail are in `tmp/ui-redesign/routes/`. The after index includes reports. All three Recharts consumers share the chart theme and numeric tooltip.                                                                                                                  |
| 17. Restaurant operations               | Cart, receiving, quick lists, reservations and recipes are in `tmp/ui-redesign/routes/` with light, dark, mobile and Arabic variants.                                                                                                                                                                                        |
| 18. Supplier, organization and settings | Supplier settings, restaurant settings and onboarding, promotions, disputes and the organization overview are in `tmp/ui-redesign/routes/` with the same variants.                                                                                                                                                           |
| 19. Admin panels                        | Signed-out browser coverage and authenticated component coverage as described above.                                                                                                                                                                                                                                         |
| 20. Web and Keycloak entry              | The after index includes web sign-in. The seeded public reservation portal and storefront are in `tmp/ui-redesign/routes/`. A disposable local Keycloak realm served the versioned stylesheet and rendered sign-in in five Chromium variants in `tmp/ui-redesign/keycloak/`.                                                 |
| 21. Documentation                       | The setup guide, developer handbook, responsive list guide and authentication docs describe the browser theme, shared components and hosted sign-in. The dated parity entry covers both native apps.                                                                                                                         |

## Accessibility and interaction

- Browser checks covered keyboard navigation and focus return in the command palette and account menu, persisted theme preference, the OS theme switch, and unobstructed Arabic navigation at 375 px.
- Sampled text contrast measured 16.95:1 light and 16.30:1 dark on thin glass, 5.95:1 and 5.98:1 for muted text on regular glass, and 5.95:1 and 5.86:1 for muted text on thick glass. Field borders measured 3.52:1 and 3.45:1. The primary brand action measured 5.85:1 in both themes. Chromium emulation verified the solid fallbacks for reduced transparency and increased contrast. The verification scripts and captures are in `tmp/ui-redesign/`.
- A desktop Chromium check scrolled a stress fixture with 200 order rows by 3,000 px. The median and 95th-percentile frame intervals were both 16.7 ms in one idle run, with two intervals over 32 ms. Concurrent build and test activity raised the median to 33.4 ms. This is a local headless sample.
- The stylesheet sweep keeps user-selected floor plan and brand colors and the signature canvas ink. The floor plan uses a functional grid. Driver location and tracking states retain their existing meaning. The final review used the Web Interface Guidelines to check keyboard access, focus, contrast and narrow layouts. [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)

## Bundle and test gates

- Eager JavaScript fell from 428.5 KB to 388.3 KB gzip, 55.2 KB below the 443.5 KB ceiling. Eager CSS rose from 28.4 KB to 32.1 KB gzip. [Baseline eager assets](bundle/before.json) and [final eager assets](bundle/after-eager.json) list sizes per entry asset. [Baseline analyzer](bundle/before-bundle-stats.html) and [final analyzer](bundle/after-bundle-stats.html) contain the bundle graphs.
- Web lint, root typecheck, the production build and the bundle analyzer passed. The full web suite passed 718 tests across 193 files. Browser QA used local fixtures. Native app UI work and deployment are outside this plan.

Mobile parity is recorded for both apps in the [parity log](../../../../../docs/mobile/MOBILE_FEATURE_PARITY.md).
