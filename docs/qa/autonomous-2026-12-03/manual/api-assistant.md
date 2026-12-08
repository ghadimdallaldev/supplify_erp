# API Assistant

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 34; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-014F3833AB29 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/assistant/capabilities

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-F8ABA1784B60

**source reference:** apps/api/src/routes/assistant.routes.js:106

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/assistant.routes.js:106; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/assistant/capabilities and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-6E4E4E52803C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/assistant/capabilities

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-F8ABA1784B60

**source reference:** apps/api/src/routes/assistant.routes.js:106

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/assistant/capabilities, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-1D545BA05979 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/assistant/conversations

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-466A20C2B0C7

**source reference:** apps/api/src/routes/assistant.routes.js:115

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/assistant.routes.js:115; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/assistant/conversations and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-07AA8133A55E — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/assistant/conversations

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-466A20C2B0C7

**source reference:** apps/api/src/routes/assistant.routes.js:115

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/assistant/conversations, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-29162DA12A15 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** POST /api/assistant/conversations

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-87BFCB6625CB

**source reference:** apps/api/src/routes/assistant.routes.js:127

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/assistant.routes.js:127; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/assistant/conversations and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-4FE7AD43AD8A — Submit invalid, missing and boundary inputs without partial state

**module:** Assistant

**submodule:** Validation and rollback

**feature:** POST /api/assistant/conversations

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Negative / boundary / transaction

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-87BFCB6625CB

**source reference:** apps/api/src/routes/assistant.routes.js:127

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/assistant/conversations; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-36FD59441E26 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/assistant/conversations

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-87BFCB6625CB

**source reference:** apps/api/src/routes/assistant.routes.js:127

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/assistant/conversations, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-84BD83060B86 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/assistant/conversations/:conversationId/messages

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-D91A27EB13BB

**source reference:** apps/api/src/routes/assistant.routes.js:143

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/assistant.routes.js:143; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/assistant/conversations/:conversationId/messages and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-EAE7D84D5CE4 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/assistant/conversations/:conversationId/messages

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-D91A27EB13BB

**source reference:** apps/api/src/routes/assistant.routes.js:143

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/assistant/conversations/:conversationId/messages, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-12E1E2EF48E3 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** POST /api/assistant/messages

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-8A96A838E755

**source reference:** apps/api/src/routes/assistant.routes.js:170

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/assistant.routes.js:170; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/assistant/messages and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-787E697CDF24 — Submit invalid, missing and boundary inputs without partial state

**module:** Assistant

**submodule:** Validation and rollback

**feature:** POST /api/assistant/messages

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Negative / boundary / transaction

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-8A96A838E755

**source reference:** apps/api/src/routes/assistant.routes.js:170

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/assistant/messages; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-DB4804E213EC — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/assistant/messages

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-8A96A838E755

**source reference:** apps/api/src/routes/assistant.routes.js:170

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/assistant/messages, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-9607A6D6A282 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/price-history/:productId

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-712B278F250E

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:80

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:80; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/price-history/:productId and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-4E24DDBA82A5 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/price-history/:productId

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-712B278F250E

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:80

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/price-history/:productId, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-A80B13C64347 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/price-changes

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-34A5790A8671

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:99

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:99; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/price-changes and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-D097A629504E — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/price-changes

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-34A5790A8671

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:99

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/price-changes, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-8F4275BB9AB6 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/cheaper-buys

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-AEAB7EF2C93F

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:119

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:119; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/cheaper-buys and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-87691AF112FB — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/cheaper-buys

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-AEAB7EF2C93F

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:119

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/cheaper-buys, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-CF0C197B52E0 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/food-cost-warnings

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-72E2BC196A25

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:140

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:140; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/food-cost-warnings and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-D1E7940EE025 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/food-cost-warnings

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-72E2BC196A25

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:140

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/food-cost-warnings, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DEB90B5C3D05 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/menu-profitability

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-4945AFABBE99

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:158

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:158; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/menu-profitability and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-1B377D17D0D2 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/menu-profitability

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-4945AFABBE99

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:158

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/menu-profitability, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-5E129DF5BEF6 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/waste-intelligence

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-3567B0AD5C65

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:179

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:179; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/waste-intelligence and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-DA1AA344EB4C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/waste-intelligence

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-3567B0AD5C65

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:179

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/waste-intelligence, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-656999B3B666 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/supplier-reliability

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-3E5FE963E4A0

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:201

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:201; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/supplier-reliability and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-9715457597AF — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/supplier-reliability

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-3E5FE963E4A0

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:201

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/supplier-reliability, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-4409B8931FB9 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/over-ordering

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-0A650181081A

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:220

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:220; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/over-ordering and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-0810750F5389 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/over-ordering

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-0A650181081A

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:220

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/over-ordering, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D541754B1F6E — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/invoice-anomalies

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-0EE0B7DBDB25

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:241

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:241; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/invoice-anomalies and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-BC5EA0BE4B31 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/invoice-anomalies

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-0EE0B7DBDB25

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:241

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/invoice-anomalies, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-1BC5486A54F7 — Execute valid documented contract and verify persisted result

**module:** Assistant

**submodule:** Endpoint contract

**feature:** GET /api/restaurant-intelligence/weekly-summary

**application platform:** API

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** API integration

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-51AEB0B8238B

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:264

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/restaurant-intelligence.routes.js:264; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/restaurant-intelligence/weekly-summary and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-5EC92B012AC4 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Assistant

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/restaurant-intelligence/weekly-summary

**application platform:** API

**user role:** Guest; least-privileged A member; foreign B owner

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

**actual result:** Not executed in this initiative snapshot.

**priority:** P0

**risk level:** CRITICAL

**test category:** Security / tenant isolation / IDOR

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-API-51AEB0B8238B

**source reference:** apps/api/src/routes/restaurant-intelligence.routes.js:264

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/restaurant-intelligence/weekly-summary, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-ASSISTANT-001 — Downgrade to Free Trial

**module:** Assistant

**submodule:** Executed critical scenarios

**feature:** Plan changes preserve stale Assistant feature decisions

**application platform:** API

**user role:** Restaurant workspace owner

**required subscription:** Growth, switching to Scale and Free Trial

**preconditions:** [   "Signed local fixtures and disposable PostgreSQL 16" ]

**test data:** {   "payments": "stub",   "assistant_provider": "none" }

**expected result:** Assistant returns 403

**actual result:** Before the fix, the previous 403 survived the upgrade. The signed retest reached the Scale route immediately, refused model requests without a provider, verified isolation across two entitled tenants and re-applied the 403 after downgrade.

**priority:** P0

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/billing-assistant/live-assistant-stale-entitlement-before.json",   "evidence/billing-assistant/live-assistant-no-provider.json" ]

**related bug id:** QA-API-BUG-007

**automation eligibility:** Yes

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-ASSISTANT-001

**source reference:** docs/qa/autonomous-2026-12-03/evidence/billing-assistant/exercise.mjs

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Open Assistant as a Growth owner to establish a denied feature decision
   Expected: HTTP 403 on Growth

2. Activate Scale and read Assistant immediately
   Expected: Capabilities 200. No-provider message request 403 and zero usage debits

3. Create a conversation and check it as an unrelated Scale owner
   Expected: Only the creating owner can read it

4. Downgrade to Free Trial
   Expected: Assistant returns 403

## QA-REORDER-001 — Coalesce concurrent markReorderForecastDirty calls and concurrent order placement hooks

**module:** Assistant

**submodule:** Executed critical scenarios

**feature:** Atomic forecast dirty-marker invalidation under concurrency

**application platform:** API

**user role:** System / Restaurant ordering

**required subscription:** Any active restaurant plan

**preconditions:** [   "Isolated, disposable PostgreSQL 16 (rbac_audit and marketplace_audit)" ]

**test data:** {   "concurrent_dirty_writes": 12,   "concurrent_carts": 20 }

**expected result:** All assertions pass with zero uq_reorder_forecast_dirty_scope duplicate-key errors in server logs

**actual result:** Before the fix, concurrent dirty-marker calls raised PostgreSQL 23505 on uq_reorder_forecast_dirty_scope. HEAD retest: restaurant PG 22/22 and marketplace five-order concurrency 5/5 with zero 23505 in logs.

**priority:** P1

**risk level:** HIGH

**test category:** Concurrency

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/backend/reorder-dirty-before.json",   "evidence/backend/restaurant-pg-2026-12-07-head.json",   "evidence/backend/marketplace-orders-2026-12-07-head.log" ]

**related bug id:** QA-API-BUG-009

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-REORDER-001

**source reference:** tests/integrity/restaurant.pg.test.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** ERP 9b11da44

1. Invoke 12 concurrent markReorderForecastDirty calls for the same restaurant scope
   Expected: All 12 promises fulfill without 23505 duplicate-key errors and leave one coalesced marker

2. Write a product-scoped marker and another restaurant marker, then overwrite the restaurant-wide reason
   Expected: Three distinct rows remain with updated reason and dirty_at timestamp

3. Run 20 concurrent marketplace carts and 20 concurrent unfollows
   Expected: All assertions pass with zero uq_reorder_forecast_dirty_scope duplicate-key errors in server logs
