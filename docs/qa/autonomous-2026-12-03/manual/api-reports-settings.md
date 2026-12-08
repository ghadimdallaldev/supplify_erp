# API Reports & Settings

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 45; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-9F49BA692486 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/account/deletion-status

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

**requirement id:** REQ-API-AE6398BA1405

**source reference:** apps/api/src/routes/account.routes.js:24

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/account.routes.js:24; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/account/deletion-status and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-9F5E8F9F1F4E — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/account/deletion-status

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

**requirement id:** REQ-API-AE6398BA1405

**source reference:** apps/api/src/routes/account.routes.js:24

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/account/deletion-status, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-3013A9F2B749 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** POST /api/account/transfer-ownership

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

**requirement id:** REQ-API-06098CE9B803

**source reference:** apps/api/src/routes/account.routes.js:33

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/account.routes.js:33; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/account/transfer-ownership and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-408D392799AF — Submit invalid, missing and boundary inputs without partial state

**module:** Reports & Settings

**submodule:** Validation and rollback

**feature:** POST /api/account/transfer-ownership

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

**requirement id:** REQ-API-06098CE9B803

**source reference:** apps/api/src/routes/account.routes.js:33

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/account/transfer-ownership; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-FA7BE4F76C0A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/account/transfer-ownership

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

**requirement id:** REQ-API-06098CE9B803

**source reference:** apps/api/src/routes/account.routes.js:33

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/account/transfer-ownership, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-509F6C89200B — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** POST /api/account/close-organization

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

**requirement id:** REQ-API-B6F813055672

**source reference:** apps/api/src/routes/account.routes.js:52

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/account.routes.js:52; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one POST request to /api/account/close-organization and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-315C038C36B4 — Submit invalid, missing and boundary inputs without partial state

**module:** Reports & Settings

**submodule:** Validation and rollback

**feature:** POST /api/account/close-organization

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

**requirement id:** REQ-API-B6F813055672

**source reference:** apps/api/src/routes/account.routes.js:52

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by POST /api/account/close-organization; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-5EDBB1C3BD28 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** POST /api/account/close-organization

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

**requirement id:** REQ-API-B6F813055672

**source reference:** apps/api/src/routes/account.routes.js:52

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For POST /api/account/close-organization, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-10EE914EA6FF — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** DELETE /api/account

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

**requirement id:** REQ-API-1D30A66A7DBF

**source reference:** apps/api/src/routes/account.routes.js:75

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/account.routes.js:75; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one DELETE request to /api/account and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-B0E5E8A1C614 — Submit invalid, missing and boundary inputs without partial state

**module:** Reports & Settings

**submodule:** Validation and rollback

**feature:** DELETE /api/account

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

**requirement id:** REQ-API-1D30A66A7DBF

**source reference:** apps/api/src/routes/account.routes.js:75

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Snapshot records affected by DELETE /api/account; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.
   Expected: Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable.

2. Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.
   Expected: Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed.

3. Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.
   Expected: Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.

## QA-F629FECD8138 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** DELETE /api/account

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

**requirement id:** REQ-API-1D30A66A7DBF

**source reference:** apps/api/src/routes/account.routes.js:75

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For DELETE /api/account, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-68673B2CC427 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/restaurant/spend-by-supplier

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

**requirement id:** REQ-API-118EB4F877F8

**source reference:** apps/api/src/routes/reports.routes.js:74

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:74; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/restaurant/spend-by-supplier and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-9796A011BD6A — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/restaurant/spend-by-supplier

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

**requirement id:** REQ-API-118EB4F877F8

**source reference:** apps/api/src/routes/reports.routes.js:74

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/restaurant/spend-by-supplier, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-C1EA3553023F — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/restaurant/spend-by-category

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

**requirement id:** REQ-API-D1F7FA854A65

**source reference:** apps/api/src/routes/reports.routes.js:82

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:82; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/restaurant/spend-by-category and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-C2F5F01055A9 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/restaurant/spend-by-category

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

**requirement id:** REQ-API-D1F7FA854A65

**source reference:** apps/api/src/routes/reports.routes.js:82

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/restaurant/spend-by-category, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-31F54BE07ADD — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/restaurant/order-volume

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

**requirement id:** REQ-API-368AA3746C86

**source reference:** apps/api/src/routes/reports.routes.js:90

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:90; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/restaurant/order-volume and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-D0E0F30C4528 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/restaurant/order-volume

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

**requirement id:** REQ-API-368AA3746C86

**source reference:** apps/api/src/routes/reports.routes.js:90

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/restaurant/order-volume, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-73EA2063B4BF — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/restaurant/cogs-trend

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

**requirement id:** REQ-API-7AF4F0B63590

**source reference:** apps/api/src/routes/reports.routes.js:96

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:96; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/restaurant/cogs-trend and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-AE81D4492E5C — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/restaurant/cogs-trend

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

**requirement id:** REQ-API-7AF4F0B63590

**source reference:** apps/api/src/routes/reports.routes.js:96

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/restaurant/cogs-trend, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-E539CED06A28 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/restaurant/top-products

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

**requirement id:** REQ-API-97DEA26BB6D1

**source reference:** apps/api/src/routes/reports.routes.js:102

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:102; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/restaurant/top-products and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-FFDDB34BD879 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/restaurant/top-products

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

**requirement id:** REQ-API-97DEA26BB6D1

**source reference:** apps/api/src/routes/reports.routes.js:102

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/restaurant/top-products, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-43FEB468896A — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/restaurant/receiving-quality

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

**requirement id:** REQ-API-02B8E4BCDA9F

**source reference:** apps/api/src/routes/reports.routes.js:108

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:108; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/restaurant/receiving-quality and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-837004B69E91 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/restaurant/receiving-quality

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

**requirement id:** REQ-API-02B8E4BCDA9F

**source reference:** apps/api/src/routes/reports.routes.js:108

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/restaurant/receiving-quality, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-D5C54E3C2F58 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/restaurant/waste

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

**requirement id:** REQ-API-4D9B71F1F81B

**source reference:** apps/api/src/routes/reports.routes.js:117

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:117; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/restaurant/waste and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-95A6E52DB8F1 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/restaurant/waste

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

**requirement id:** REQ-API-4D9B71F1F81B

**source reference:** apps/api/src/routes/reports.routes.js:117

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/restaurant/waste, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-361B7F9BAB26 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/restaurant/invoice-aging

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

**requirement id:** REQ-API-D231E1F55CCC

**source reference:** apps/api/src/routes/reports.routes.js:124

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:124; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/restaurant/invoice-aging and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-40ACCF0385BC — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/restaurant/invoice-aging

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

**requirement id:** REQ-API-D231E1F55CCC

**source reference:** apps/api/src/routes/reports.routes.js:124

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/restaurant/invoice-aging, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-8D226328A273 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/supplier/revenue-trend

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

**requirement id:** REQ-API-BEFCE5D0E3D5

**source reference:** apps/api/src/routes/reports.routes.js:132

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:132; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/supplier/revenue-trend and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-A75791E82405 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/supplier/revenue-trend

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

**requirement id:** REQ-API-BEFCE5D0E3D5

**source reference:** apps/api/src/routes/reports.routes.js:132

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/supplier/revenue-trend, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-DFF90101DB19 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/supplier/top-restaurants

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

**requirement id:** REQ-API-12945DFF01CD

**source reference:** apps/api/src/routes/reports.routes.js:141

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:141; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/supplier/top-restaurants and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-2A9B56E3AC3B — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/supplier/top-restaurants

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

**requirement id:** REQ-API-12945DFF01CD

**source reference:** apps/api/src/routes/reports.routes.js:141

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/supplier/top-restaurants, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-B082EAB99E26 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/supplier/top-products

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

**requirement id:** REQ-API-EE31BEDF7AB0

**source reference:** apps/api/src/routes/reports.routes.js:150

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:150; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/supplier/top-products and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-CCFACBE18585 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/supplier/top-products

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

**requirement id:** REQ-API-EE31BEDF7AB0

**source reference:** apps/api/src/routes/reports.routes.js:150

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/supplier/top-products, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-6233E2B17453 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/supplier/fulfillment-performance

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

**requirement id:** REQ-API-A0786B1C8761

**source reference:** apps/api/src/routes/reports.routes.js:159

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:159; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/supplier/fulfillment-performance and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-731966BDB3C2 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/supplier/fulfillment-performance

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

**requirement id:** REQ-API-A0786B1C8761

**source reference:** apps/api/src/routes/reports.routes.js:159

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/supplier/fulfillment-performance, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-7DC487C6D532 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/supplier/order-volume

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

**requirement id:** REQ-API-64E7B0EF9D19

**source reference:** apps/api/src/routes/reports.routes.js:168

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:168; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/supplier/order-volume and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-E7A9015DC163 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/supplier/order-volume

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

**requirement id:** REQ-API-64E7B0EF9D19

**source reference:** apps/api/src/routes/reports.routes.js:168

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/supplier/order-volume, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-0B7F61C1650F — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/reports/supplier/invoice-collection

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

**requirement id:** REQ-API-39F37C4105EA

**source reference:** apps/api/src/routes/reports.routes.js:203

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/reports.routes.js:203; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/reports/supplier/invoice-collection and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-453519966C48 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/reports/supplier/invoice-collection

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

**requirement id:** REQ-API-39F37C4105EA

**source reference:** apps/api/src/routes/reports.routes.js:203

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/reports/supplier/invoice-collection, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-3F3CB64C867D — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/audit/logs/filters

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

**requirement id:** REQ-API-0A29E2F493B0

**source reference:** apps/api/src/routes/tenant-audit.routes.js:81

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/tenant-audit.routes.js:81; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/audit/logs/filters and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-7273CF5AB14E — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/audit/logs/filters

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

**requirement id:** REQ-API-0A29E2F493B0

**source reference:** apps/api/src/routes/tenant-audit.routes.js:81

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/audit/logs/filters, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-75B30ED11924 — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/audit/logs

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

**requirement id:** REQ-API-A2400D192A23

**source reference:** apps/api/src/routes/tenant-audit.routes.js:126

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/tenant-audit.routes.js:126; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/audit/logs and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-9433EA9300EC — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/audit/logs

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

**requirement id:** REQ-API-A2400D192A23

**source reference:** apps/api/src/routes/tenant-audit.routes.js:126

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/audit/logs, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.

## QA-E2612413273B — Execute valid documented contract and verify persisted result

**module:** Reports & Settings

**submodule:** Endpoint contract

**feature:** GET /api/audit/logs/export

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

**requirement id:** REQ-API-1DDE20530E8C

**source reference:** apps/api/src/routes/tenant-audit.routes.js:170

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Resolve literal mount and read validator/handler at apps/api/src/routes/tenant-audit.routes.js:170; prepare required headers, path/query values and valid body from documented fixture contract.
   Expected: Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed.

2. Send one GET request to /api/audit/logs/export and capture sanitized request/response.
   Expected: The documented success/status contract holds; response contains only intended tenant and branch records.

3. Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.
   Expected: Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.

## QA-5B04AC817D70 — Reject unauthenticated, unauthorized and foreign-tenant access

**module:** Reports & Settings

**submodule:** Tenant isolation and RBAC

**feature:** GET /api/audit/logs/export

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

**requirement id:** REQ-API-1DDE20530E8C

**source reference:** apps/api/src/routes/tenant-audit.routes.js:170

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. For GET /api/audit/logs/export, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.
   Expected: Separate fixture rows, membership, permissions and subscription gates are explicit.

2. Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.
   Expected: Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned.

3. Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.
   Expected: Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.
