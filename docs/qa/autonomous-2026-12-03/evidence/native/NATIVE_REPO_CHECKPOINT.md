# Native QA checkpoint — 2026-12-03

The autonomous QA initiative remains open. Detailed execution, defects and outstanding gates are tracked in [the ERP native QA report](../../supplify_erp/docs/qa/autonomous-2026-12-03/NATIVE_EXECUTION.md).

Android source basis: `a42b61f132f34a6b48190c8c9288a4f7d303366a`. iOS source basis: `9db9e6ebece573cf87d2202c069556fc6bcf391b` plus the recorded working-tree fix. Both repositories started clean. iOS now includes Android's existing session preservation on transport/auth-service failures, a retry surface, bounded refresh, GPS upload concurrency/reconnect handling and chat reconnect safeguards. The same three regression files were ported. App slugs and EAS project IDs retain their separate platform identity.

Both platforms pass 77 Jest suites / 313 tests and their typechecks. Five newly ported iOS regressions failed before the source fix; the focused retest passes 42 tests and the full iOS retest passes 313. Final iOS Jest execution was 2026-12-03 14:08:49–14:11:11 UTC. Android baseline execution was 13:59:16–14:03:53 UTC. Source parity covers 387 files; the deterministic path/hash content-set SHA-256 is `95e95004a043963a95fde3d494f3d3c61124f4bb9e190368d56359e4cd4d18f6`.

Android current-source Expo Go 56 execution on an Android 15/API 35 emulator exercised English and Arabic/RTL welcome surfaces, invalid invitation validation and Back navigation. Business fixture execution and bundle rebuild evidence are recorded in the ERP report. OAuth login exchange is untested because the isolated issuer provides discovery/JWKS only. iOS simulator/device execution is blocked on this Windows host; unit tests and an export do not establish iOS runtime acceptance. No production deployment or production data mutation is part of this QA batch.
