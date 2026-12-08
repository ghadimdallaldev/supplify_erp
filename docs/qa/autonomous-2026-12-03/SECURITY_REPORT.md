# Defensive security QA

The browser tests cover signed-out deep links, safe return targets and a role-restricted route with deterministic HTTP fixtures. A separate suite runs signed synthetic sessions against real API middleware using a loopback JWKS issuer. The isolated PostgreSQL marketplace suites include tenant-separated tests for visibility, order relationships, chat, cache and supplier-scoped audit data. The full role-by-action runtime matrix remains open. [Browser outcomes](evidence/web/playwright-results.json) · [PostgreSQL initial run](evidence/backend/marketplace-baseline.json)

All 12 signed assertions passed. The unrelated restaurant could select its own account. The same user was denied access to the exact outside order, invoice and ordering account, and the denied switch set no account cookie. Admin audit and supplier driver lists also enforced their role boundaries. [Signed checks](evidence/backend/signed-access-checks.json)

Growth audit writes silently dropped events for invitations, approved and declined connections, and sponsorship offers. The services now use the tenant audit writer's required fields and the focused retest passes all four original scenarios. The risk was missing accountability records for affected supplier operations. [Before](evidence/backend/growth-audit-before.json) · [After](evidence/backend/growth-audit-after.json) · [Independent retest](evidence/backend/growth-audit-independent.json)

The real local Keycloak browser test verified invalid-password rejection, login redirect and session refresh. Logout removed access in the browser. This does not cover revocation of separate sessions, hosted provider configuration, or cookie behavior behind the deployed reverse proxy. [OAuth checks](evidence/web/keycloak-auth-outcomes.json)

The production dependency advisory command failed with registry `EACCES`. Advisory status remains blocked. Coordinated upload validation and storage, deployed rate limits, webhook configuration, outbound integration restrictions and broader defense coverage remain open. [Registry error](evidence/backend/dependency-audit-local-temp.json)

## 2026-12-07 role matrix

A signed runtime matrix now covers all nine supplier and seven restaurant system roles. Each non-owner role called 26 supplier or 18 restaurant GET endpoints guarded by a single permission, with the role definitions as the oracle and the Owner as baseline; all 419 cells passed. Warehouse-scoped supplier staff without locations are denied tenant-wide reads (fail closed), cannot grant themselves all-warehouse access, and pass the permission oracle once the Owner grants access through the API; the scope is then restored. Every role is denied the other tenant type's endpoints. [Evidence](evidence/backend/role-matrix-2026-12-07.json)

The matrix found QA-API-BUG-012: the restaurant `receiving_quality` plan gate blocked the supplier counterpart receiving view on every supplier plan. It is fixed and the endpoint now follows the permission oracle for every supplier role. Mutating actions, custom roles and restaurant organization reports are not in the matrix.

The driver journey verified that drivers cannot list orders, read another driver's delivery, set `picked_up`, or complete a delivery twice. [Evidence](evidence/backend/driver-journey-2026-12-07.json)

## 2026-12-07 dependency advisories

The registry was reachable this time. `pnpm audit --prod` over 655 production dependencies reported 1 critical, 24 high, 30 moderate and 3 low advisories (QA-DEP-BUG-001, FAIL). The critical `proxy-addr` advisory concerns IPv4-mapped IPv6 trust subnets; the API sets a numeric `trust proxy` hop count, so that path appears unreachable, but this was not verified by exploit. Highs include axios, follow-redirects, compression, sharp, engine.io, ws, body-parser, react-router and zod (patched only in zod 4). No upgrades were applied in this QA cycle. [Audit](evidence/security/pnpm-audit-prod-2026-12-07.json)

## 2026-12-08 dependency remediation

The dependency upgrades and the zod 4 migration took ERP production advisories to zero over 654 packages (QA-DEP-BUG-001, PASS AFTER FIX). Android keeps two accepted tooling advisories: zod 3.25.76 inside `@expo/cli` (Expo SDK 56 pins zod ^3.25.76) and glob 7.2.3 in the Jest coverage preset. Neither ships in the app bundle; both clear with an Expo SDK 58 upgrade. [ERP](evidence/security/pnpm-audit-prod-2026-12-08.json) · [Android](evidence/security/android-pnpm-audit-prod-2026-12-08.json)

## 2026-12-08 availability and error contract

An authenticated request with a JSON or empty body to `PUT /api/files/upload/:token` crashed the API process (QA-API-BUG-013, Critical). The handler passed the parsed object to `Buffer.from`, and Express 4 does not catch async rejections, so Node exited. The handler now refuses the body with 400, and a global wrapper sends every rejected handler to the error handler (QA-API-BUG-014). The 783-route sweep found 20 more routes answering 500 to bad input (QA-API-BUG-015); they now return 400 or 404, and 5xx messages stay generic. [Crash](evidence/backend/api-error-sweep-2026-12-08-before.json) · [Final sweep](evidence/backend/api-error-sweep-2026-12-08-empty-final.json)

## 2026-12-08 roles and proof of delivery

Mutating probes over all 16 system roles passed 390/390, including custom-role creation, assignment and revocation and refused escalation. A supplier Owner could not assign Viewer because the Viewer held restaurant-only view keys (QA-API-BUG-016, fixed). The photo and signature proof-of-delivery journey checked file type and size limits, the unassigned driver, token replay with different bytes, signature tampering and unrelated tenants; stored proof files are readable only through signed URLs. [Mutations](evidence/backend/role-mutation-2026-12-08-after.json) · [POD](evidence/backend/pod-upload-journey-2026-12-08.json)
