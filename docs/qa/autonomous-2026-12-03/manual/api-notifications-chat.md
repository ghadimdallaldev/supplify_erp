# API Notifications & Chat

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 76; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-3CCA3A301C3B — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/chat/attachments/:attachmentId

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

**requirement id:** REQ-API-61FD1EE9E959

**source reference:** apps/api/src/routes/chat/attachments.js:35

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/attachments.js:35; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/chat/attachments/:attachmentId and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-5399D5A30F8A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/chat/attachments/:attachmentId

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

**requirement id:** REQ-API-61FD1EE9E959

**source reference:** apps/api/src/routes/chat/attachments.js:35

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/chat/attachments/:attachmentId, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-8D65662C23B2 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/chat/conversations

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

**requirement id:** REQ-API-27F84C0D12D9

**source reference:** apps/api/src/routes/chat/conversations.js:59

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:59; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/chat/conversations and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-98DE761FB42F — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/chat/conversations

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

**requirement id:** REQ-API-27F84C0D12D9

**source reference:** apps/api/src/routes/chat/conversations.js:59

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/chat/conversations, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-B157CB01A3F8 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** DELETE /api/chat/conversations/:conversationId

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

**requirement id:** REQ-API-E2BFDCC2C756

**source reference:** apps/api/src/routes/chat/conversations.js:210

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:210; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one DELETE request to /api/chat/conversations/:conversationId and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-F29B07A11000 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** DELETE /api/chat/conversations/:conversationId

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

**requirement id:** REQ-API-E2BFDCC2C756

**source reference:** apps/api/src/routes/chat/conversations.js:210

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by DELETE /api/chat/conversations/:conversationId; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-ECB46C189C17 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** DELETE /api/chat/conversations/:conversationId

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

**requirement id:** REQ-API-E2BFDCC2C756

**source reference:** apps/api/src/routes/chat/conversations.js:210

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For DELETE /api/chat/conversations/:conversationId, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-9D6902779A40 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/chat/conversations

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

**requirement id:** REQ-API-EDADC46B6174

**source reference:** apps/api/src/routes/chat/conversations.js:308

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:308; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/chat/conversations and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-D323E30B6391 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/chat/conversations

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

**requirement id:** REQ-API-EDADC46B6174

**source reference:** apps/api/src/routes/chat/conversations.js:308

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/chat/conversations; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-5FDA27107596 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/chat/conversations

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

**requirement id:** REQ-API-EDADC46B6174

**source reference:** apps/api/src/routes/chat/conversations.js:308

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/chat/conversations, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DE6C74148596 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/chat/conversations/:conversationId/messages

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

**requirement id:** REQ-API-7F36B6E36F2D

**source reference:** apps/api/src/routes/chat/conversations.js:445

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:445; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/chat/conversations/:conversationId/messages and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7E8122A797ED — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/chat/conversations/:conversationId/messages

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

**requirement id:** REQ-API-7F36B6E36F2D

**source reference:** apps/api/src/routes/chat/conversations.js:445

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/chat/conversations/:conversationId/messages, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-03DA4B2FCAE1 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/chat/conversations/:conversationId/messages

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

**requirement id:** REQ-API-F697F3129EBF

**source reference:** apps/api/src/routes/chat/conversations.js:555

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:555; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/chat/conversations/:conversationId/messages and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7B7ABD026062 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/chat/conversations/:conversationId/messages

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

**requirement id:** REQ-API-F697F3129EBF

**source reference:** apps/api/src/routes/chat/conversations.js:555

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/chat/conversations/:conversationId/messages; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-DE349C3E8A68 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/chat/conversations/:conversationId/messages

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

**requirement id:** REQ-API-F697F3129EBF

**source reference:** apps/api/src/routes/chat/conversations.js:555

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/chat/conversations/:conversationId/messages, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-46A57B300900 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** PATCH /api/chat/conversations/:conversationId/read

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

**requirement id:** REQ-API-81DCE12C6B54

**source reference:** apps/api/src/routes/chat/conversations.js:887

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:887; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/chat/conversations/:conversationId/read and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-2C308A640A66 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** PATCH /api/chat/conversations/:conversationId/read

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

**requirement id:** REQ-API-81DCE12C6B54

**source reference:** apps/api/src/routes/chat/conversations.js:887

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/chat/conversations/:conversationId/read; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-ADB3CD6B4A11 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/chat/conversations/:conversationId/read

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

**requirement id:** REQ-API-81DCE12C6B54

**source reference:** apps/api/src/routes/chat/conversations.js:887

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/chat/conversations/:conversationId/read, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DA8D4305E435 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** PATCH /api/chat/messages/:messageId/read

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

**requirement id:** REQ-API-47C6CACF2B37

**source reference:** apps/api/src/routes/chat/conversations.js:968

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:968; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/chat/messages/:messageId/read and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7ED09D6F2FED — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** PATCH /api/chat/messages/:messageId/read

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

**requirement id:** REQ-API-47C6CACF2B37

**source reference:** apps/api/src/routes/chat/conversations.js:968

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/chat/messages/:messageId/read; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-02C52B97718A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/chat/messages/:messageId/read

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

**requirement id:** REQ-API-47C6CACF2B37

**source reference:** apps/api/src/routes/chat/conversations.js:968

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/chat/messages/:messageId/read, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-ED05FB7A3FB2 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/chat/quick-replies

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

**requirement id:** REQ-API-F5D1C8671745

**source reference:** apps/api/src/routes/chat/conversations.js:1080

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:1080; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/chat/quick-replies and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-D805B237A04E — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/chat/quick-replies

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

**requirement id:** REQ-API-F5D1C8671745

**source reference:** apps/api/src/routes/chat/conversations.js:1080

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/chat/quick-replies, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-8C756A0057CE — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/chat/quick-replies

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

**requirement id:** REQ-API-61213E278F59

**source reference:** apps/api/src/routes/chat/conversations.js:1123

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/conversations.js:1123; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/chat/quick-replies and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-455213D7B8BD — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/chat/quick-replies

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

**requirement id:** REQ-API-61213E278F59

**source reference:** apps/api/src/routes/chat/conversations.js:1123

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/chat/quick-replies; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-E60DFAD9BDF6 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/chat/quick-replies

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

**requirement id:** REQ-API-61213E278F59

**source reference:** apps/api/src/routes/chat/conversations.js:1123

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/chat/quick-replies, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D3439FD75D09 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/chat/support/start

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

**requirement id:** REQ-API-FEF8F921C3B3

**source reference:** apps/api/src/routes/chat/support.js:51

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/support.js:51; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/chat/support/start and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7C8693C2F25F — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/chat/support/start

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

**requirement id:** REQ-API-FEF8F921C3B3

**source reference:** apps/api/src/routes/chat/support.js:51

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/chat/support/start; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-83B7BEEEB954 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/chat/support/start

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

**requirement id:** REQ-API-FEF8F921C3B3

**source reference:** apps/api/src/routes/chat/support.js:51

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/chat/support/start, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-93C12B316CC0 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/chat/support/conversations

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

**requirement id:** REQ-API-58DD298B6B76

**source reference:** apps/api/src/routes/chat/support.js:86

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/support.js:86; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/chat/support/conversations and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-A5148F903B11 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/chat/support/conversations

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

**requirement id:** REQ-API-58DD298B6B76

**source reference:** apps/api/src/routes/chat/support.js:86

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/chat/support/conversations, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-B8A5AF6FCE12 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/notifications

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

**requirement id:** REQ-API-93FCE80B6F32

**source reference:** apps/api/src/routes/notifications.routes.js:70

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:70; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/notifications and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-A8EBBF4609AF — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/notifications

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

**requirement id:** REQ-API-93FCE80B6F32

**source reference:** apps/api/src/routes/notifications.routes.js:70

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/notifications, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-E2C86199D828 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/notifications/unread-count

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

**requirement id:** REQ-API-9ADF2A86AB17

**source reference:** apps/api/src/routes/notifications.routes.js:113

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:113; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/notifications/unread-count and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-B207D3E00FB8 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/notifications/unread-count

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

**requirement id:** REQ-API-9ADF2A86AB17

**source reference:** apps/api/src/routes/notifications.routes.js:113

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/notifications/unread-count, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-FEC6C8E82E02 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/notifications/preferences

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

**requirement id:** REQ-API-56829E93AFDD

**source reference:** apps/api/src/routes/notifications.routes.js:148

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:148; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/notifications/preferences and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-14F6DC36D6FD — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/notifications/preferences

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

**requirement id:** REQ-API-56829E93AFDD

**source reference:** apps/api/src/routes/notifications.routes.js:148

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/notifications/preferences, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D9023A8EB2CB — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** PATCH /api/notifications/preferences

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

**requirement id:** REQ-API-D7B42126AF44

**source reference:** apps/api/src/routes/notifications.routes.js:181

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:181; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/notifications/preferences and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7359D419D481 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** PATCH /api/notifications/preferences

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

**requirement id:** REQ-API-D7B42126AF44

**source reference:** apps/api/src/routes/notifications.routes.js:181

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/notifications/preferences; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-A73F82A636AB — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/notifications/preferences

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

**requirement id:** REQ-API-D7B42126AF44

**source reference:** apps/api/src/routes/notifications.routes.js:181

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/notifications/preferences, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-1F9C12889F62 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/notifications/webhook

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

**requirement id:** REQ-API-45221917F2FE

**source reference:** apps/api/src/routes/notifications.routes.js:301

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:301; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/notifications/webhook and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-99D04F88E394 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/notifications/webhook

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

**requirement id:** REQ-API-45221917F2FE

**source reference:** apps/api/src/routes/notifications.routes.js:301

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/notifications/webhook, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-E35C8D8358EE — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** PUT /api/notifications/webhook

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

**requirement id:** REQ-API-0288E7C12FA7

**source reference:** apps/api/src/routes/notifications.routes.js:327

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:327; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PUT request to /api/notifications/webhook and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-6A8D5B62FB82 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** PUT /api/notifications/webhook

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

**requirement id:** REQ-API-0288E7C12FA7

**source reference:** apps/api/src/routes/notifications.routes.js:327

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PUT /api/notifications/webhook; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-8D63A8510AC8 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** PUT /api/notifications/webhook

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

**requirement id:** REQ-API-0288E7C12FA7

**source reference:** apps/api/src/routes/notifications.routes.js:327

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PUT /api/notifications/webhook, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-A7884C8C4C49 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/notifications/:id/read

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

**requirement id:** REQ-API-7415AE45C705

**source reference:** apps/api/src/routes/notifications.routes.js:360

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:360; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/notifications/:id/read and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-527A55F786C5 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/notifications/:id/read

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

**requirement id:** REQ-API-7415AE45C705

**source reference:** apps/api/src/routes/notifications.routes.js:360

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/notifications/:id/read; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-67417F725B68 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/notifications/:id/read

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

**requirement id:** REQ-API-7415AE45C705

**source reference:** apps/api/src/routes/notifications.routes.js:360

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/notifications/:id/read, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-63AF78E71551 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/notifications/read-all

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

**requirement id:** REQ-API-0E15C97FBD39

**source reference:** apps/api/src/routes/notifications.routes.js:428

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:428; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/notifications/read-all and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-E31149583DE3 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/notifications/read-all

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

**requirement id:** REQ-API-0E15C97FBD39

**source reference:** apps/api/src/routes/notifications.routes.js:428

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/notifications/read-all; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-3E94823193CA — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/notifications/read-all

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

**requirement id:** REQ-API-0E15C97FBD39

**source reference:** apps/api/src/routes/notifications.routes.js:428

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/notifications/read-all, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D5AC2DAF45C2 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/notifications/test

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

**requirement id:** REQ-API-6E5E42FF6816

**source reference:** apps/api/src/routes/notifications.routes.js:479

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/notifications.routes.js:479; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/notifications/test and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-17AEAB3FBB5B — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/notifications/test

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

**requirement id:** REQ-API-6E5E42FF6816

**source reference:** apps/api/src/routes/notifications.routes.js:479

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/notifications/test; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-1F8B7541E890 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/notifications/test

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

**requirement id:** REQ-API-6E5E42FF6816

**source reference:** apps/api/src/routes/notifications.routes.js:479

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/notifications/test, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-BE34492CF177 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /api/push/vapid-public-key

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

**requirement id:** REQ-API-7931A9653A24

**source reference:** apps/api/src/routes/push.routes.js:35

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/push.routes.js:35; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/push/vapid-public-key and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-AC0D79565086 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/push/vapid-public-key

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

**requirement id:** REQ-API-7931A9653A24

**source reference:** apps/api/src/routes/push.routes.js:35

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/push/vapid-public-key, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-2BC4FEF00ECA — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/push/subscribe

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

**requirement id:** REQ-API-B7F5290590C7

**source reference:** apps/api/src/routes/push.routes.js:59

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/push.routes.js:59; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/push/subscribe and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-FE6BD8966454 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/push/subscribe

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

**requirement id:** REQ-API-B7F5290590C7

**source reference:** apps/api/src/routes/push.routes.js:59

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/push/subscribe; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-D4E9C5267391 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/push/subscribe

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

**requirement id:** REQ-API-B7F5290590C7

**source reference:** apps/api/src/routes/push.routes.js:59

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/push/subscribe, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-0F21CABD2F77 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** DELETE /api/push/unsubscribe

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

**requirement id:** REQ-API-958850A5FF96

**source reference:** apps/api/src/routes/push.routes.js:82

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/push.routes.js:82; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one DELETE request to /api/push/unsubscribe and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-B4741AC343BD — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** DELETE /api/push/unsubscribe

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

**requirement id:** REQ-API-958850A5FF96

**source reference:** apps/api/src/routes/push.routes.js:82

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by DELETE /api/push/unsubscribe; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-1A3DBB89A93A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** DELETE /api/push/unsubscribe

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

**requirement id:** REQ-API-958850A5FF96

**source reference:** apps/api/src/routes/push.routes.js:82

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For DELETE /api/push/unsubscribe, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-B128784AE603 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /api/push/devices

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

**requirement id:** REQ-API-B4C62D1DEEED

**source reference:** apps/api/src/routes/push.routes.js:101

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/push.routes.js:101; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/push/devices and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-B7C7A7C7CA4F — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /api/push/devices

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

**requirement id:** REQ-API-B4C62D1DEEED

**source reference:** apps/api/src/routes/push.routes.js:101

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/push/devices; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-1C3A434E7AA8 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/push/devices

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

**requirement id:** REQ-API-B4C62D1DEEED

**source reference:** apps/api/src/routes/push.routes.js:101

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/push/devices, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-534A17847ABC — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** DELETE /api/push/devices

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

**requirement id:** REQ-API-E4C9F77C63DF

**source reference:** apps/api/src/routes/push.routes.js:120

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/push.routes.js:120; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one DELETE request to /api/push/devices and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-1D446EE1511B — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** DELETE /api/push/devices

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

**requirement id:** REQ-API-E4C9F77C63DF

**source reference:** apps/api/src/routes/push.routes.js:120

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by DELETE /api/push/devices; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-1E2FB416F1D8 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** DELETE /api/push/devices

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

**requirement id:** REQ-API-E4C9F77C63DF

**source reference:** apps/api/src/routes/push.routes.js:120

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For DELETE /api/push/devices, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-1C063818C309 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /webhooks/stripe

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

**requirement id:** REQ-API-4C8B8597D9E9

**source reference:** apps/api/src/routes/stripe-webhook.routes.js:18

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/stripe-webhook.routes.js:18; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /webhooks/stripe and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-DD3FEB03618E — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /webhooks/stripe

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

**requirement id:** REQ-API-4C8B8597D9E9

**source reference:** apps/api/src/routes/stripe-webhook.routes.js:18

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /webhooks/stripe; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-3FF96FB87E17 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /webhooks/stripe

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

**requirement id:** REQ-API-4C8B8597D9E9

**source reference:** apps/api/src/routes/stripe-webhook.routes.js:18

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /webhooks/stripe, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-0B5B780D9B86 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** GET /webhooks/whatsapp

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

**requirement id:** REQ-API-EF60F8642CA8

**source reference:** apps/api/src/routes/whatsapp-webhook.routes.js:19

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/whatsapp-webhook.routes.js:19; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /webhooks/whatsapp and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-9893A83F6021 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** GET /webhooks/whatsapp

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

**requirement id:** REQ-API-EF60F8642CA8

**source reference:** apps/api/src/routes/whatsapp-webhook.routes.js:19

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /webhooks/whatsapp, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DD7FFBE65DF4 — Execute valid documented contract and verify persisted result

**module:** Notifications & Chat

**submodule:** Endpoint contract

**feature:** POST /webhooks/whatsapp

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

**requirement id:** REQ-API-D0CD65C4836E

**source reference:** apps/api/src/routes/whatsapp-webhook.routes.js:38

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/whatsapp-webhook.routes.js:38; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /webhooks/whatsapp and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-341AE7924568 — Submit invalid, missing and boundary inputs without partial state

**module:** Notifications & Chat

**submodule:** Validation and rollback

**feature:** POST /webhooks/whatsapp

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

**requirement id:** REQ-API-D0CD65C4836E

**source reference:** apps/api/src/routes/whatsapp-webhook.routes.js:38

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /webhooks/whatsapp; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-3C5E2EA16632 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Notifications & Chat

**submodule:** Tenant isolation and RBAC

**feature:** POST /webhooks/whatsapp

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

**requirement id:** REQ-API-D0CD65C4836E

**source reference:** apps/api/src/routes/whatsapp-webhook.routes.js:38

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /webhooks/whatsapp, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.
