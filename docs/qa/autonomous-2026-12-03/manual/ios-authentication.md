# iOS Authentication

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-IOS-001 — Exercise current signed-in iOS and recover from a controlled temporary auth failure

**module:** Authentication

**submodule:** Executed critical scenarios

**feature:** Native recoverable refresh

**application platform:** iOS

**user role:** Signed-in restaurant user

**required subscription:** Any supported plan

**preconditions:** [   "Current macOS simulator or connected iOS device and isolated issuer with refresh exchange" ]

**test data:** {   "failure": "temporary local service outage" }

**expected result:** Retry is available and session resumes without credential loss

**actual result:** Windows session has no iOS device/simulator and isolated issuer provides no refresh exchange. Native focused unit acceptance is separately recorded.

**priority:** P0

**risk level:** HIGH

**test category:** Native interaction

**execution status:** BLOCKED

**evidence:** [   "NATIVE_EXECUTION.md" ]

**related bug id:** QA-IOS-BUG-001

**automation eligibility:** Yes, with isolated fixture

**regression status:** BLOCKED

**requirement id:** REQ-QA-IOS-001

**source reference:** C:/myProjects/supplify-mobile-ios/src/features/auth/AuthContext.tsx

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** 29f7bdbd3366b6fadde53d35d6ba36ed648747bc + working-tree native parity port

1. Run current source on iOS simulator or device and establish test session
   Expected: Full app renders under a real native iOS runtime

2. Interrupt then restore refresh service and retry
   Expected: Retry is available and session resumes without credential loss
