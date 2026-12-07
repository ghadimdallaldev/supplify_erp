# Defensive security QA

The browser tests cover signed-out deep links, safe return targets and a role-restricted route with deterministic HTTP fixtures. A separate suite runs signed synthetic sessions against real API middleware using a loopback JWKS issuer. The isolated PostgreSQL marketplace suites include tenant-separated tests for visibility, order relationships, chat, cache and supplier-scoped audit data. The full role-by-action runtime matrix remains open. [Browser outcomes](evidence/web/playwright-results.json) · [PostgreSQL initial run](evidence/backend/marketplace-baseline.json)

All 12 signed assertions passed. The unrelated restaurant could select its own account. The same user was denied access to the exact outside order, invoice and ordering account, and the denied switch set no account cookie. Admin audit and supplier driver lists also enforced their role boundaries. [Signed checks](evidence/backend/signed-access-checks.json)

Growth audit writes silently dropped events for invitations, approved and declined connections, and sponsorship offers. The services now use the tenant audit writer's required fields and the focused retest passes all four original scenarios. The risk was missing accountability records for affected supplier operations. [Before](evidence/backend/growth-audit-before.json) · [After](evidence/backend/growth-audit-after.json) · [Independent retest](evidence/backend/growth-audit-independent.json)

The real local Keycloak browser test verified invalid-password rejection, login redirect and session refresh. Logout removed access in the browser. This does not cover revocation of separate sessions, hosted provider configuration, or cookie behavior behind the deployed reverse proxy. [OAuth checks](evidence/web/keycloak-auth-outcomes.json)

The production dependency advisory command failed with registry `EACCES`. Advisory status remains blocked. Coordinated upload validation and storage, deployed rate limits, webhook configuration, outbound integration restrictions and broader defense coverage remain open. [Registry error](evidence/backend/dependency-audit-local-temp.json)
