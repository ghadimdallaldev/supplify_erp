# API Auth

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-OPS-001 — Parse scripts/run-local.ps1 in Windows PowerShell 5.1 and start full Docker stack

**module:** Auth

**submodule:** Executed critical scenarios

**feature:** Local Windows Docker stack launcher

**application platform:** API

**user role:** Developer / QA operator

**required subscription:** N/A

**preconditions:** [   "Docker Desktop running on Windows" ]

**test data:** {   "os": "Windows 11 / PowerShell 5.1" }

**expected result:** All services reach healthy state on isolated local ports

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Smoke

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes

**regression status:** NOT RUN

**requirement id:** REQ-QA-OPS-001

**source reference:** scripts/run-local.ps1

**requirements review:** Executable assertions — inspect source and recorded fixture scope

1. Run powershell -NoProfile -ExecutionPolicy Bypass -File scripts/run-local.ps1 help
   Expected: Exits 0 without Windows-1252 UTF-8 parser errors

2. Boot full Docker Compose profile (postgres, redis, clamav, mailpit, minio, keycloak, migrate, api, web, nginx)
   Expected: All services reach healthy state on isolated local ports
