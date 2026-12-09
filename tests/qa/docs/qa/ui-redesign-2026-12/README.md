# Supplify web glass redesign verification

The redesign is in progress on `feat/ui-glass-redesign`. The branch uses translucent chrome over solid data surfaces, with Geist, Geist Mono and Noto Sans Arabic, semantic OKLCH colors and Lucide icons. The design contract is [DESIGN.md](../../../../../DESIGN.md).

## Baseline

- Eager JavaScript was 428.5 KB gzip and eager CSS was 28.4 KB gzip. The JavaScript ceiling is 443.5 KB gzip.
- The [baseline capture index](before/index.json) identifies the committed before screenshots.
- The foundations added self-hosted fonts for the UI, data, and Arabic. The Lucide upgrade replaced Phosphor so the web UI uses one icon family. Overlay motion uses CSS.

## Phase evidence

These runs use the isolated loopback web and API fixture. Scratch paths are relative to the repository root.

| Plan phase                           | Evidence                                                                                                                                                                                                                                                                                                               |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1–2. Foundations and design contract | Foundation commits `47e0a7ea`, `0bc8b02d`, `0b25f713` and design contract `f115013c`. Web lint passed. The baseline uses the original screenshot harness.                                                                                                                                                              |
| 3. Actions, form controls and badges | 9 focused tests passed. Dashboard and quick-list dialog captures are in `tmp/ui-redesign/task-3`. All five Products variants rendered on retest in `tmp/ui-redesign/task-3-products-retest` after rebuilding the Vite dependency prebundle. The harness now rejects route-error pages and verifies document direction. |
| 4. Surfaces, layout and data display | 18 focused tests passed. Reviewed 20 dashboard, orders, invoices and reports captures in `tmp/ui-redesign/task-4`, including Arabic. Root typecheck and web lint passed.                                                                                                                                               |
| 5. Overlays                          | 18 focused tests passed. Reviewed 10 quick-list dialog and command palette captures in `tmp/ui-redesign/task-5`.                                                                                                                                                                                                       |
| 6. Empty, loading and error states   | 27 focused tests passed. Reviewed five disputes empty-state captures in `tmp/ui-redesign/task-6`. The existing Open dispute action is above the empty list.                                                                                                                                                            |

The workspace shell and theme phase passed 10 focused tests. Dashboard, orders and account menu captures are in `tmp/ui-redesign/task-7`. The account menu switched, followed the OS theme, persisted across reload and returned focus after Escape. The Arabic restaurant navigation fit at 375 px with 69 px-high targets. The dark Upgrade action measured 5.85:1.

The command palette phase passed six focused header and dialog tests and produced five captures in `tmp/ui-redesign/task-8`. Results are filtered locally from the available navigation entries, so the interface has no remote loading state.

The admin shell phase passed 14 focused tests. The isolated fixture has no authenticated platform-admin user. The public gate was captured in `tmp/ui-redesign/task-9`. That run reached sign-in for each variant and detected that the Arabic request rendered left-to-right. Authenticated admin layouts were reviewed in code and exercised in component tests.

Mobile parity is recorded for both apps in the [parity log](../../../../../docs/mobile/MOBILE_FEATURE_PARITY.md).
