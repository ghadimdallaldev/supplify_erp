# Performance evidence

The benchmark sent five warmups and 50 sequential authenticated requests per route to one local API process backed by PostgreSQL 16. The dataset contained a small synthetic catalog and a few orders. Other QA workers were active on the same Windows host. The first observed sample can include process and cache work. It is a separate measure from a controlled cold start.

| Route and actor              | First observed ms | p50 ms | p95 ms | Maximum ms |
| ---------------------------- | ----------------: | -----: | -----: | ---------: |
| Restaurant identity          |            139.17 |  23.62 |  37.75 |      44.77 |
| Restaurant catalog, limit 24 |            132.52 |  32.64 |  42.39 |      44.91 |
| Restaurant orders, limit 20  |             54.17 |  21.07 |  27.70 |      35.08 |
| Supplier orders, limit 20    |             65.01 |  24.46 |  30.90 |      31.06 |

Reproduce with `node scripts/qa/backend-http-benchmark.mjs` while the isolated fixture is active. [Per-request samples](evidence/backend/http-performance.json)

The isolated PostgreSQL marketplace benchmark seeded 300 supplier organizations, 600 branches, 2,000 restaurants, 60,000 products, 50,000 orders and 2,000 conversations. The uncached category tree initially measured **138.26 ms p95** against a 50 ms budget. The first query revision measured **51.12 ms**. The final revision measured **28.02 ms**, with all three rounds at or below 30 ms. It groups by raw category before resolving labels. An allowlist of visible supplier IDs uses the existing product index. Counts matched for restaurants, restaurants with a supplier block, suppliers and admins. The other seven operations met their budgets in the initial full benchmark. [Baseline](evidence/backend/marketplace-targeted-and-bench.log) · [Final category measurement](evidence/backend/category-performance-array.log) · [Query plans and equality checks](evidence/backend/category-count-alternative-plans.json)

Concurrent order placement under realistic load, controlled cold/warm startup, mobile frame pacing, background-job throughput and sustained memory remain open. These local measurements carry no production capacity verdict.
