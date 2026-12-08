# API Admin

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 168; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-88F0C3C3FF0F — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin/category-requests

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

**requirement id:** REQ-API-90134CB41253

**source reference:** apps/api/src/routes/admin-catalog.routes.js:83

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-catalog.routes.js:83; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin/category-requests and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-168E2CB59D84 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin/category-requests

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

**requirement id:** REQ-API-90134CB41253

**source reference:** apps/api/src/routes/admin-catalog.routes.js:83

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin/category-requests, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-015BBF9F7A1E — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin/category-requests/:id/approve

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

**requirement id:** REQ-API-8FA682572CD7

**source reference:** apps/api/src/routes/admin-catalog.routes.js:94

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-catalog.routes.js:94; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin/category-requests/:id/approve and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-A160B987B119 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin/category-requests/:id/approve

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

**requirement id:** REQ-API-8FA682572CD7

**source reference:** apps/api/src/routes/admin-catalog.routes.js:94

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin/category-requests/:id/approve; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-E1A8A0E94922 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin/category-requests/:id/approve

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

**requirement id:** REQ-API-8FA682572CD7

**source reference:** apps/api/src/routes/admin-catalog.routes.js:94

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin/category-requests/:id/approve, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DEF78FB2727E — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin/category-requests/:id/merge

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

**requirement id:** REQ-API-13E81EF2C609

**source reference:** apps/api/src/routes/admin-catalog.routes.js:103

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-catalog.routes.js:103; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin/category-requests/:id/merge and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-686774AEDEF7 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin/category-requests/:id/merge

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

**requirement id:** REQ-API-13E81EF2C609

**source reference:** apps/api/src/routes/admin-catalog.routes.js:103

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin/category-requests/:id/merge; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-1127AFD8C3EC — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin/category-requests/:id/merge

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

**requirement id:** REQ-API-13E81EF2C609

**source reference:** apps/api/src/routes/admin-catalog.routes.js:103

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin/category-requests/:id/merge, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-7A4C4B3EEE5F — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin/category-requests/:id/reject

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

**requirement id:** REQ-API-C6772DCF77C5

**source reference:** apps/api/src/routes/admin-catalog.routes.js:112

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-catalog.routes.js:112; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin/category-requests/:id/reject and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-CADD86BEBC7E — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin/category-requests/:id/reject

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

**requirement id:** REQ-API-C6772DCF77C5

**source reference:** apps/api/src/routes/admin-catalog.routes.js:112

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin/category-requests/:id/reject; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-7743F0F55ABE — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin/category-requests/:id/reject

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

**requirement id:** REQ-API-C6772DCF77C5

**source reference:** apps/api/src/routes/admin-catalog.routes.js:112

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin/category-requests/:id/reject, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-7053DD1538BC — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin/categories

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

**requirement id:** REQ-API-147C3F370DFD

**source reference:** apps/api/src/routes/admin-catalog.routes.js:125

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-catalog.routes.js:125; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin/categories and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-F55C550C555A — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin/categories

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

**requirement id:** REQ-API-147C3F370DFD

**source reference:** apps/api/src/routes/admin-catalog.routes.js:125

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin/categories; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-B399E2746695 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin/categories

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

**requirement id:** REQ-API-147C3F370DFD

**source reference:** apps/api/src/routes/admin-catalog.routes.js:125

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin/categories, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-EA6C928CD910 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PUT /api/admin/categories/order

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

**requirement id:** REQ-API-C7FC4FE87BA4

**source reference:** apps/api/src/routes/admin-catalog.routes.js:133

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-catalog.routes.js:133; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PUT request to /api/admin/categories/order and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-8B456E92D073 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PUT /api/admin/categories/order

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

**requirement id:** REQ-API-C7FC4FE87BA4

**source reference:** apps/api/src/routes/admin-catalog.routes.js:133

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PUT /api/admin/categories/order; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-C3CBDF164D2C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PUT /api/admin/categories/order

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

**requirement id:** REQ-API-C7FC4FE87BA4

**source reference:** apps/api/src/routes/admin-catalog.routes.js:133

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PUT /api/admin/categories/order, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-443B5BA2723D — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PATCH /api/admin/categories/:id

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

**requirement id:** REQ-API-B6EFB0BF7215

**source reference:** apps/api/src/routes/admin-catalog.routes.js:142

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-catalog.routes.js:142; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/admin/categories/:id and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-FE03B1B21B38 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PATCH /api/admin/categories/:id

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

**requirement id:** REQ-API-B6EFB0BF7215

**source reference:** apps/api/src/routes/admin-catalog.routes.js:142

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/admin/categories/:id; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-9C8C1626342C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/admin/categories/:id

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

**requirement id:** REQ-API-B6EFB0BF7215

**source reference:** apps/api/src/routes/admin-catalog.routes.js:142

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/admin/categories/:id, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-E775B3476403 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/audit-logs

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

**requirement id:** REQ-API-BED9E6DD5424

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:86

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/audit.js:86; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/audit-logs and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-EEF9CF71FEDF — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/audit-logs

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

**requirement id:** REQ-API-BED9E6DD5424

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:86

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/audit-logs, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-B7F7C6C653FD — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/impersonate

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

**requirement id:** REQ-API-47793DA49087

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:187

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/audit.js:187; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/impersonate and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-1432E57905B0 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/impersonate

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

**requirement id:** REQ-API-47793DA49087

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:187

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/impersonate; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-DB8393704B8E — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/impersonate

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

**requirement id:** REQ-API-47793DA49087

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:187

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/impersonate, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-381F18DA6600 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/impersonate/stop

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

**requirement id:** REQ-API-2EAB23B154AF

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:320

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/audit.js:320; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/impersonate/stop and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-172417137475 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/impersonate/stop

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

**requirement id:** REQ-API-2EAB23B154AF

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:320

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/impersonate/stop; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-1E54DFD519C1 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/impersonate/stop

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

**requirement id:** REQ-API-2EAB23B154AF

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:320

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/impersonate/stop, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-CB832A9D38F9 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/impersonate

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

**requirement id:** REQ-API-982B2AE98A6D

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:360

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/audit.js:360; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/impersonate and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-1A2477D0F02C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/impersonate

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

**requirement id:** REQ-API-982B2AE98A6D

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:360

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/impersonate, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-7CD7C32E1D1E — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/users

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

**requirement id:** REQ-API-344772F87A64

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:417

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/audit.js:417; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/users and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-BE498D9A3FDE — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/users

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

**requirement id:** REQ-API-344772F87A64

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:417

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/users, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-8942D410333E — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/users/reset-password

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

**requirement id:** REQ-API-C6AD5B8C8214

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:455

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/audit.js:455; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/users/reset-password and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-2B73D0B596EF — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/users/reset-password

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

**requirement id:** REQ-API-C6AD5B8C8214

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:455

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/users/reset-password; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-BEED4A5E8705 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/users/reset-password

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

**requirement id:** REQ-API-C6AD5B8C8214

**source reference:** apps/api/src/routes/admin-dashboard/audit.js:455

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/users/reset-password, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-C3E1CDB8D236 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/feature-flags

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

**requirement id:** REQ-API-97403E724062

**source reference:** apps/api/src/routes/admin-dashboard/features.js:88

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/features.js:88; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/feature-flags and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7C31365BA07B — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/feature-flags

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

**requirement id:** REQ-API-97403E724062

**source reference:** apps/api/src/routes/admin-dashboard/features.js:88

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/feature-flags, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-79F179C54EE0 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PATCH /api/admin-dashboard/feature-flags/:featureKey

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

**requirement id:** REQ-API-03D18B5B2895

**source reference:** apps/api/src/routes/admin-dashboard/features.js:104

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/features.js:104; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/admin-dashboard/feature-flags/:featureKey and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-023273FDF523 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PATCH /api/admin-dashboard/feature-flags/:featureKey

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

**requirement id:** REQ-API-03D18B5B2895

**source reference:** apps/api/src/routes/admin-dashboard/features.js:104

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/admin-dashboard/feature-flags/:featureKey; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-1377BE790385 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/admin-dashboard/feature-flags/:featureKey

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

**requirement id:** REQ-API-03D18B5B2895

**source reference:** apps/api/src/routes/admin-dashboard/features.js:104

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/admin-dashboard/feature-flags/:featureKey, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-0B58BDDA2910 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides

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

**requirement id:** REQ-API-F97EE2D43A71

**source reference:** apps/api/src/routes/admin-dashboard/features.js:155

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/features.js:155; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-E9D0444F31D4 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides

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

**requirement id:** REQ-API-F97EE2D43A71

**source reference:** apps/api/src/routes/admin-dashboard/features.js:155

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-24982341A324 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PUT /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey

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

**requirement id:** REQ-API-5A82E637FBE3

**source reference:** apps/api/src/routes/admin-dashboard/features.js:188

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/features.js:188; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PUT request to /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-E91BD2577895 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PUT /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey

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

**requirement id:** REQ-API-5A82E637FBE3

**source reference:** apps/api/src/routes/admin-dashboard/features.js:188

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PUT /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-6C59C16411DA — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PUT /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey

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

**requirement id:** REQ-API-5A82E637FBE3

**source reference:** apps/api/src/routes/admin-dashboard/features.js:188

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PUT /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-160DDC795B6E — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** DELETE /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey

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

**requirement id:** REQ-API-070D12DFE030

**source reference:** apps/api/src/routes/admin-dashboard/features.js:252

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/features.js:252; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one DELETE request to /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-AD3B64DEEDCF — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** DELETE /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey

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

**requirement id:** REQ-API-070D12DFE030

**source reference:** apps/api/src/routes/admin-dashboard/features.js:252

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by DELETE /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-6EBD2F1F648A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** DELETE /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey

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

**requirement id:** REQ-API-070D12DFE030

**source reference:** apps/api/src/routes/admin-dashboard/features.js:252

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For DELETE /api/admin-dashboard/tenants/:tenantType/:id/feature-overrides/:featureKey, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-F9BE459482F9 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/financial-overview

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

**requirement id:** REQ-API-199374594963

**source reference:** apps/api/src/routes/admin-dashboard/finance.js:84

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/finance.js:84; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/financial-overview and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-5A1BF9CA58C9 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/financial-overview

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

**requirement id:** REQ-API-199374594963

**source reference:** apps/api/src/routes/admin-dashboard/finance.js:84

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/financial-overview, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-0C4BA1D8AAD7 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/operational-summary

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

**requirement id:** REQ-API-620EEE3AF887

**source reference:** apps/api/src/routes/admin-dashboard/health.js:84

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/health.js:84; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/operational-summary and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-F54933A70CE8 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/operational-summary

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

**requirement id:** REQ-API-620EEE3AF887

**source reference:** apps/api/src/routes/admin-dashboard/health.js:84

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/operational-summary, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-1EE59496D3C1 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/operational/email-logs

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

**requirement id:** REQ-API-5AB03B56C19E

**source reference:** apps/api/src/routes/admin-dashboard/health.js:104

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/health.js:104; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/operational/email-logs and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-CA5F0F37C099 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/operational/email-logs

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

**requirement id:** REQ-API-5AB03B56C19E

**source reference:** apps/api/src/routes/admin-dashboard/health.js:104

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/operational/email-logs, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DBE7CB95E73C — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/operational/fulfillment-issues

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

**requirement id:** REQ-API-F62BBBF00E12

**source reference:** apps/api/src/routes/admin-dashboard/health.js:124

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/health.js:124; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/operational/fulfillment-issues and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-BC66663894C4 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/operational/fulfillment-issues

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

**requirement id:** REQ-API-F62BBBF00E12

**source reference:** apps/api/src/routes/admin-dashboard/health.js:124

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/operational/fulfillment-issues, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-C1090A0DC38C — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/operational/active-deliveries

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

**requirement id:** REQ-API-7FCCE013AC1B

**source reference:** apps/api/src/routes/admin-dashboard/health.js:144

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/health.js:144; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/operational/active-deliveries and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7F5D92A291EE — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/operational/active-deliveries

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

**requirement id:** REQ-API-7FCCE013AC1B

**source reference:** apps/api/src/routes/admin-dashboard/health.js:144

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/operational/active-deliveries, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-8E9EDD3DF483 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/health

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

**requirement id:** REQ-API-2492A854F1D9

**source reference:** apps/api/src/routes/admin-dashboard/health.js:168

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/health.js:168; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/health and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-39631305B3ED — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/health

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

**requirement id:** REQ-API-2492A854F1D9

**source reference:** apps/api/src/routes/admin-dashboard/health.js:168

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/health, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-0D8C268248BD — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/tenants/:tenantType/:id/override-limit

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

**requirement id:** REQ-API-1B5736826AF5

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:93

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:93; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/tenants/:tenantType/:id/override-limit and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-A16D60B98DA5 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/tenants/:tenantType/:id/override-limit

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

**requirement id:** REQ-API-1B5736826AF5

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:93

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/tenants/:tenantType/:id/override-limit; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-D02E90F8E73F — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/tenants/:tenantType/:id/override-limit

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

**requirement id:** REQ-API-1B5736826AF5

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:93

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/tenants/:tenantType/:id/override-limit, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-2C4EF4726514 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** DELETE /api/admin-dashboard/tenants/:tenantType/:id/override-limit/:overrideId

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

**requirement id:** REQ-API-D135EE680C07

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:208

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:208; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one DELETE request to /api/admin-dashboard/tenants/:tenantType/:id/override-limit/:overrideId and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-BC69B8A056D5 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** DELETE /api/admin-dashboard/tenants/:tenantType/:id/override-limit/:overrideId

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

**requirement id:** REQ-API-D135EE680C07

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:208

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by DELETE /api/admin-dashboard/tenants/:tenantType/:id/override-limit/:overrideId; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-AA53A58A80B3 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** DELETE /api/admin-dashboard/tenants/:tenantType/:id/override-limit/:overrideId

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

**requirement id:** REQ-API-D135EE680C07

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:208

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For DELETE /api/admin-dashboard/tenants/:tenantType/:id/override-limit/:overrideId, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-A5687FA1A49F — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/operational-snapshot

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

**requirement id:** REQ-API-6F10CE9C6663

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:259

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:259; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/:tenantType/:id/operational-snapshot and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-33F3FF1C2A3B — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/operational-snapshot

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

**requirement id:** REQ-API-6F10CE9C6663

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:259

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/:tenantType/:id/operational-snapshot, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D816D4D45D6D — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/entitlements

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

**requirement id:** REQ-API-5851CBD7C9EB

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:289

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:289; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/:tenantType/:id/entitlements and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-5BF3B24CF6C8 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/entitlements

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

**requirement id:** REQ-API-5851CBD7C9EB

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:289

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/:tenantType/:id/entitlements, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-E26AA0721FA6 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/limit-keys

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

**requirement id:** REQ-API-6D82AF41A7D6

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:330

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:330; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/limit-keys and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-D34487F494A2 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/limit-keys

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

**requirement id:** REQ-API-6D82AF41A7D6

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:330

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/limit-keys, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-724CEEE20411 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/limit-overrides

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

**requirement id:** REQ-API-E9636DBEA079

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:357

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:357; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/limit-overrides and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-622A1178F06D — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/limit-overrides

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

**requirement id:** REQ-API-E9636DBEA079

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:357

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/limit-overrides, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-AF023C6DEB30 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/plans/:planId/override-limit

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

**requirement id:** REQ-API-8B520E65B4C2

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:439

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:439; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/plans/:planId/override-limit and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-15F85EFE23A1 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/plans/:planId/override-limit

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

**requirement id:** REQ-API-8B520E65B4C2

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:439

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/plans/:planId/override-limit; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-0C681A4413F0 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/plans/:planId/override-limit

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

**requirement id:** REQ-API-8B520E65B4C2

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:439

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/plans/:planId/override-limit, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-BF5CBFF4CB34 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PATCH /api/admin-dashboard/plan-overrides/:overrideId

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

**requirement id:** REQ-API-ADC39F5C2A11

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:552

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:552; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/admin-dashboard/plan-overrides/:overrideId and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-49548C3EC25E — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PATCH /api/admin-dashboard/plan-overrides/:overrideId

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

**requirement id:** REQ-API-ADC39F5C2A11

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:552

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/admin-dashboard/plan-overrides/:overrideId; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-DAC8046F28F4 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/admin-dashboard/plan-overrides/:overrideId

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

**requirement id:** REQ-API-ADC39F5C2A11

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:552

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/admin-dashboard/plan-overrides/:overrideId, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-4AF20967223B — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PATCH /api/admin-dashboard/tenant-overrides/:overrideId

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

**requirement id:** REQ-API-008E3616B945

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:637

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:637; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/admin-dashboard/tenant-overrides/:overrideId and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-E647DB8A7EB3 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PATCH /api/admin-dashboard/tenant-overrides/:overrideId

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

**requirement id:** REQ-API-008E3616B945

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:637

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/admin-dashboard/tenant-overrides/:overrideId; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-33FCEE1BDFF3 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/admin-dashboard/tenant-overrides/:overrideId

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

**requirement id:** REQ-API-008E3616B945

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:637

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/admin-dashboard/tenant-overrides/:overrideId, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-2D5FB9EC243D — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons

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

**requirement id:** REQ-API-D211B400E599

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:724

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:724; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-A0EB43CF7D76 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons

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

**requirement id:** REQ-API-D211B400E599

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:724

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-3C53233FC623 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PUT /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons/:addonKey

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

**requirement id:** REQ-API-B45E364ECA9B

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:778

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:778; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PUT request to /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons/:addonKey and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-E63CDE3B92E3 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PUT /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons/:addonKey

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

**requirement id:** REQ-API-B45E364ECA9B

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:778

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PUT /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons/:addonKey; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-9EB462A0A529 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PUT /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons/:addonKey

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

**requirement id:** REQ-API-B45E364ECA9B

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:778

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PUT /api/admin-dashboard/tenants/:tenantType/:id/subscription-addons/:addonKey, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-01054B0709FF — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/effective-limit/:limitKey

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

**requirement id:** REQ-API-506D2FA6E1ED

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:932

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:932; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/:tenantType/:id/effective-limit/:limitKey and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-DD284D762911 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/:tenantType/:id/effective-limit/:limitKey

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

**requirement id:** REQ-API-506D2FA6E1ED

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:932

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/:tenantType/:id/effective-limit/:limitKey, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-ED359917AD7A — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/suppliers/:id/usage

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

**requirement id:** REQ-API-D5324F018B04

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:986

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:986; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/suppliers/:id/usage and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-44B05F3B2BAD — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/suppliers/:id/usage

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

**requirement id:** REQ-API-D5324F018B04

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:986

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/suppliers/:id/usage, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-7CF5017DC0AC — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/restaurants/:id/usage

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

**requirement id:** REQ-API-A9C1683070B9

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:1017

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/limits.js:1017; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/restaurants/:id/usage and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-0DDC9C5BD168 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/restaurants/:id/usage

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

**requirement id:** REQ-API-A9C1683070B9

**source reference:** apps/api/src/routes/admin-dashboard/limits.js:1017

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/restaurants/:id/usage, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D3E15CE802C5 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/overview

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

**requirement id:** REQ-API-F28C88710EF4

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:93

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:93; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/overview and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-CD4873B821C9 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/overview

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

**requirement id:** REQ-API-F28C88710EF4

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:93

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/overview, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D2E3EC4E6616 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/conversion-stats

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

**requirement id:** REQ-API-3CA1F6BD6E11

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:128

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:128; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/conversion-stats and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-C01E0DC3A33C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/conversion-stats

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

**requirement id:** REQ-API-3CA1F6BD6E11

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:128

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/conversion-stats, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-617D1BC0EF3B — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/activity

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

**requirement id:** REQ-API-B4CD7A094367

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:258

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:258; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/activity and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-286C931D937C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/activity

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

**requirement id:** REQ-API-B4CD7A094367

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:258

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/activity, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-77A70C028DA2 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/platform-settings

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

**requirement id:** REQ-API-35F672CC7F65

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:298

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:298; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/platform-settings and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7DC2833E2B48 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/platform-settings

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

**requirement id:** REQ-API-35F672CC7F65

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:298

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/platform-settings, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-8BC2E31AABC6 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PATCH /api/admin-dashboard/platform-settings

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

**requirement id:** REQ-API-D38264DDD914

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:319

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:319; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/admin-dashboard/platform-settings and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-B3B7066D2AA3 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PATCH /api/admin-dashboard/platform-settings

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

**requirement id:** REQ-API-D38264DDD914

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:319

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/admin-dashboard/platform-settings; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-C952C42D2267 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/admin-dashboard/platform-settings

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

**requirement id:** REQ-API-D38264DDD914

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:319

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/admin-dashboard/platform-settings, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-C0C37953C571 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/growth-settings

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

**requirement id:** REQ-API-941A8096041F

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:352

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:352; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/growth-settings and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-8D94174DCD32 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/growth-settings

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

**requirement id:** REQ-API-941A8096041F

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:352

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/growth-settings, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-018EFB912975 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PATCH /api/admin-dashboard/growth-settings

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

**requirement id:** REQ-API-F3B097ACD516

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:368

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:368; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/admin-dashboard/growth-settings and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-6C44B6398F41 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PATCH /api/admin-dashboard/growth-settings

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

**requirement id:** REQ-API-F3B097ACD516

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:368

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/admin-dashboard/growth-settings; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-1A69F8EE44B7 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/admin-dashboard/growth-settings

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

**requirement id:** REQ-API-F3B097ACD516

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:368

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/admin-dashboard/growth-settings, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-E71DD2B2CCF5 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/sponsorships/:id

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

**requirement id:** REQ-API-1A3281029079

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:424

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:424; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/sponsorships/:id and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-679429FEE065 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/sponsorships/:id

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

**requirement id:** REQ-API-1A3281029079

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:424

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/sponsorships/:id, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D5401EC81770 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/sponsorships/:id/manual-pay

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

**requirement id:** REQ-API-6CEADA42A9BE

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:444

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:444; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/sponsorships/:id/manual-pay and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-368E2E739D7B — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/sponsorships/:id/manual-pay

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

**requirement id:** REQ-API-6CEADA42A9BE

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:444

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/sponsorships/:id/manual-pay; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-352BC718F03F — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/sponsorships/:id/manual-pay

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

**requirement id:** REQ-API-6CEADA42A9BE

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:444

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/sponsorships/:id/manual-pay, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-F6988B6A02F5 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/sponsorships/:id/refund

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

**requirement id:** REQ-API-8874EF0540CB

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:464

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:464; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/sponsorships/:id/refund and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-5E4FFCE859C9 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/sponsorships/:id/refund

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

**requirement id:** REQ-API-8874EF0540CB

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:464

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/sponsorships/:id/refund; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-AC56232EAD53 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/sponsorships/:id/refund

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

**requirement id:** REQ-API-8874EF0540CB

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:464

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/sponsorships/:id/refund, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-270502C2F2C7 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/sponsorships/:id/reconcile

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

**requirement id:** REQ-API-AC7003E11649

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:482

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/overview.js:482; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/sponsorships/:id/reconcile and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-4817C55E43E3 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/sponsorships/:id/reconcile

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

**requirement id:** REQ-API-AC7003E11649

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:482

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/sponsorships/:id/reconcile; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-3F079107E555 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/sponsorships/:id/reconcile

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

**requirement id:** REQ-API-AC7003E11649

**source reference:** apps/api/src/routes/admin-dashboard/overview.js:482

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/sponsorships/:id/reconcile, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-752E427807C7 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/plans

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

**requirement id:** REQ-API-B8970B5780AF

**source reference:** apps/api/src/routes/admin-dashboard/plans.js:86

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/plans.js:86; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/plans and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-3DBBEAABD87C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/plans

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

**requirement id:** REQ-API-B8970B5780AF

**source reference:** apps/api/src/routes/admin-dashboard/plans.js:86

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/plans, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-5EF9F8ABD0B0 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/plans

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

**requirement id:** REQ-API-F05E0E7283F8

**source reference:** apps/api/src/routes/admin-dashboard/plans.js:188

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/plans.js:188; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/plans and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-FD3431282D01 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/plans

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

**requirement id:** REQ-API-F05E0E7283F8

**source reference:** apps/api/src/routes/admin-dashboard/plans.js:188

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/plans; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-29939423981A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/plans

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

**requirement id:** REQ-API-F05E0E7283F8

**source reference:** apps/api/src/routes/admin-dashboard/plans.js:188

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/plans, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-A1E7A92CF1F5 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PATCH /api/admin-dashboard/plans/:id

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

**requirement id:** REQ-API-DE13EAEEF187

**source reference:** apps/api/src/routes/admin-dashboard/plans.js:320

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/plans.js:320; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/admin-dashboard/plans/:id and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-73F19137B8D1 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PATCH /api/admin-dashboard/plans/:id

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

**requirement id:** REQ-API-DE13EAEEF187

**source reference:** apps/api/src/routes/admin-dashboard/plans.js:320

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/admin-dashboard/plans/:id; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-68496F3AD838 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/admin-dashboard/plans/:id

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

**requirement id:** REQ-API-DE13EAEEF187

**source reference:** apps/api/src/routes/admin-dashboard/plans.js:320

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/admin-dashboard/plans/:id, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-3A01F15BAD74 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/subscriptions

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

**requirement id:** REQ-API-B74BA03E886C

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:94

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/subscriptions.js:94; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/subscriptions and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-176A035091DD — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/subscriptions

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

**requirement id:** REQ-API-B74BA03E886C

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:94

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/subscriptions, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-52B0F864CD3F — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/subscriptions/:id/preview-change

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

**requirement id:** REQ-API-6DEC59E45425

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:186

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/subscriptions.js:186; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/subscriptions/:id/preview-change and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-759FFE70ABDD — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/subscriptions/:id/preview-change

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

**requirement id:** REQ-API-6DEC59E45425

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:186

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/subscriptions/:id/preview-change; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-A0DCC10343F8 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/subscriptions/:id/preview-change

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

**requirement id:** REQ-API-6DEC59E45425

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:186

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/subscriptions/:id/preview-change, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-9AAEB0AD4320 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** PATCH /api/admin-dashboard/subscriptions/:id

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

**requirement id:** REQ-API-EBB4D17C3054

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:333

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/subscriptions.js:333; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one PATCH request to /api/admin-dashboard/subscriptions/:id and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-2AD6AF3362D7 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** PATCH /api/admin-dashboard/subscriptions/:id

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

**requirement id:** REQ-API-EBB4D17C3054

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:333

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by PATCH /api/admin-dashboard/subscriptions/:id; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-D10A4EE0C625 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** PATCH /api/admin-dashboard/subscriptions/:id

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

**requirement id:** REQ-API-EBB4D17C3054

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:333

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For PATCH /api/admin-dashboard/subscriptions/:id, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DB64BE37A5DE — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/subscriptions/:id/extend-free-trial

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

**requirement id:** REQ-API-F3775B6A4839

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:679

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/subscriptions.js:679; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/subscriptions/:id/extend-free-trial and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-4070553CF268 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/subscriptions/:id/extend-free-trial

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

**requirement id:** REQ-API-F3775B6A4839

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:679

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/subscriptions/:id/extend-free-trial; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-6B6597A186D1 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/subscriptions/:id/extend-free-trial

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

**requirement id:** REQ-API-F3775B6A4839

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:679

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/subscriptions/:id/extend-free-trial, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-9C61D1B66A64 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/admin-dashboard/subscriptions/:id/unlock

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

**requirement id:** REQ-API-A92788A85E81

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:798

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/subscriptions.js:798; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/admin-dashboard/subscriptions/:id/unlock and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-BFC226A27142 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/admin-dashboard/subscriptions/:id/unlock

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

**requirement id:** REQ-API-A92788A85E81

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:798

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/admin-dashboard/subscriptions/:id/unlock; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-F2C2D687581D — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/admin-dashboard/subscriptions/:id/unlock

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

**requirement id:** REQ-API-A92788A85E81

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:798

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/admin-dashboard/subscriptions/:id/unlock, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-ACF738F3A375 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/usage/:tenantId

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

**requirement id:** REQ-API-1AC168C1CD75

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:914

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/subscriptions.js:914; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/usage/:tenantId and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-6F2965EE1C0A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/usage/:tenantId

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

**requirement id:** REQ-API-1AC168C1CD75

**source reference:** apps/api/src/routes/admin-dashboard/subscriptions.js:914

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/usage/:tenantId, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-5AC41EC2B325 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/suppliers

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

**requirement id:** REQ-API-55F2A4E1D49E

**source reference:** apps/api/src/routes/admin-dashboard/tenants.js:145

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/tenants.js:145; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/suppliers and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-B741CF4BEA2A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/suppliers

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

**requirement id:** REQ-API-55F2A4E1D49E

**source reference:** apps/api/src/routes/admin-dashboard/tenants.js:145

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/suppliers, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-C3C657C94573 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/restaurants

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

**requirement id:** REQ-API-BF9CF0C36304

**source reference:** apps/api/src/routes/admin-dashboard/tenants.js:243

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/tenants.js:243; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/restaurants and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-0ED410BFA99F — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/restaurants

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

**requirement id:** REQ-API-BF9CF0C36304

**source reference:** apps/api/src/routes/admin-dashboard/tenants.js:243

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/restaurants, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-C4D758FF172F — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin-dashboard/tenants/search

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

**requirement id:** REQ-API-49F65C587C2D

**source reference:** apps/api/src/routes/admin-dashboard/tenants.js:404

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin-dashboard/tenants.js:404; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin-dashboard/tenants/search and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-548F52B405BF — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin-dashboard/tenants/search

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

**requirement id:** REQ-API-49F65C587C2D

**source reference:** apps/api/src/routes/admin-dashboard/tenants.js:404

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin-dashboard/tenants/search, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-26627A4EB0AD — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin/audit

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

**requirement id:** REQ-API-A2000B5B259B

**source reference:** apps/api/src/routes/admin.routes.js:48

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin.routes.js:48; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin/audit and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-26FD6AE84D43 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin/audit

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

**requirement id:** REQ-API-A2000B5B259B

**source reference:** apps/api/src/routes/admin.routes.js:48

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin/audit, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-F67774DC0853 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin/dashboard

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

**requirement id:** REQ-API-3EDB54CF041F

**source reference:** apps/api/src/routes/admin.routes.js:156

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin.routes.js:156; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin/dashboard and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-A737727A36EA — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin/dashboard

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

**requirement id:** REQ-API-3EDB54CF041F

**source reference:** apps/api/src/routes/admin.routes.js:156

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin/dashboard, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-5BA273888BC6 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/admin/dashboard/summary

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

**requirement id:** REQ-API-E3945F66EC81

**source reference:** apps/api/src/routes/admin.routes.js:348

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/admin.routes.js:348; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/admin/dashboard/summary and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-3BE83E03CC31 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/admin/dashboard/summary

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

**requirement id:** REQ-API-E3945F66EC81

**source reference:** apps/api/src/routes/admin.routes.js:348

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/admin/dashboard/summary, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D5AF1B90A311 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** GET /api/chat/admin/conversations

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

**requirement id:** REQ-API-81B871F78F43

**source reference:** apps/api/src/routes/chat/admin.js:35

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/admin.js:35; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/chat/admin/conversations and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-5B85F488AA04 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/chat/admin/conversations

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

**requirement id:** REQ-API-81B871F78F43

**source reference:** apps/api/src/routes/chat/admin.js:35

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/chat/admin/conversations, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DE40C9403D58 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/chat/conversations/:conversationId/admin-join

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

**requirement id:** REQ-API-4F7DD69E585A

**source reference:** apps/api/src/routes/chat/admin.js:43

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/admin.js:43; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/chat/conversations/:conversationId/admin-join and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-6E529BA14AEF — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/chat/conversations/:conversationId/admin-join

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

**requirement id:** REQ-API-4F7DD69E585A

**source reference:** apps/api/src/routes/chat/admin.js:43

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/chat/conversations/:conversationId/admin-join; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-DD39A40D64C2 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/chat/conversations/:conversationId/admin-join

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

**requirement id:** REQ-API-4F7DD69E585A

**source reference:** apps/api/src/routes/chat/admin.js:43

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/chat/conversations/:conversationId/admin-join, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DE68DA4F6433 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/chat/admin/start-conversation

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

**requirement id:** REQ-API-C76101936E8E

**source reference:** apps/api/src/routes/chat/admin.js:99

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/chat/admin.js:99; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/chat/admin/start-conversation and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-4727D06D81FC — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/chat/admin/start-conversation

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

**requirement id:** REQ-API-C76101936E8E

**source reference:** apps/api/src/routes/chat/admin.js:99

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/chat/admin/start-conversation; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-9570702A0762 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/chat/admin/start-conversation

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

**requirement id:** REQ-API-C76101936E8E

**source reference:** apps/api/src/routes/chat/admin.js:99

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/chat/admin/start-conversation, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-598D3A3FABD4 — Execute valid documented contract and verify persisted result

**module:** Admin

**submodule:** Endpoint contract

**feature:** POST /api/suppliers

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

**requirement id:** REQ-API-1234EAEE7B70

**source reference:** apps/api/src/routes/suppliers/admin.js:47

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/suppliers/admin.js:47; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/suppliers and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-27BB7F2A8BD7 — Submit invalid, missing and boundary inputs without partial state

**module:** Admin

**submodule:** Validation and rollback

**feature:** POST /api/suppliers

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

**requirement id:** REQ-API-1234EAEE7B70

**source reference:** apps/api/src/routes/suppliers/admin.js:47

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/suppliers; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-6E162E2724B3 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Admin

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/suppliers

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

**requirement id:** REQ-API-1234EAEE7B70

**source reference:** apps/api/src/routes/suppliers/admin.js:47

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/suppliers, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.
