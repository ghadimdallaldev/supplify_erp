# API Marketplace performance

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-PERF-001 — Run three 50-request rounds against 60,000 products

**module:** Marketplace performance

**submodule:** Executed critical scenarios

**feature:** Uncached category tree

**application platform:** API

**user role:** Restaurant owner

**required subscription:** Benchmark fixture

**preconditions:** [   "Disposable PostgreSQL 16, no concurrent reset on marketplace database" ]

**test data:** {   "products": 60000,   "orders": 50000 }

**expected result:** Best round p95 at most 50 ms

**actual result:** Uncached p95 fell from 138.26 to 28.02 ms against the 50 ms budget. Counts matched across four authorization scopes and 12 PostgreSQL category assertions passed.

**priority:** P1

**risk level:** HIGH

**test category:** Integration

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/backend/marketplace-targeted-and-bench.log",   "evidence/backend/category-performance-array.log",   "evidence/backend/category-count-alternative-plans.json",   "evidence/backend/category-pg-array.log" ]

**related bug id:** QA-PERF-BUG-001

**automation eligibility:** Yes with isolated fixtures

**regression status:** PASS AFTER FIX

**requirement id:** REQ-QA-PERF-001

**source reference:** tests/integrity/marketplace/bench.pg.test.js

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 9db9e6ebece573cf87d2202c069556fc6bcf391b + QA working tree

1. Seed large marketplace with both public and private suppliers
   Expected: Visible list contains fixture scope and preserves blocked exclusions

2. Measure uncached route over three rounds
   Expected: Best round p95 at most 50 ms
