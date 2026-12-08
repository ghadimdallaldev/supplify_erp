# Android Auth & navigation

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-AND-001 — Render English and Arabic welcome; exercise invalid invite and Back

**module:** Auth & navigation

**submodule:** Executed critical scenarios

**feature:** Public welcome and invitations

**application platform:** Android

**user role:** Signed-out guest

**required subscription:** None

**preconditions:** [   "Android Expo Go current-source runtime" ]

**test data:** {   "api_level": 35 }

**expected result:** Validation displayed and Back restores entry page

**actual result:** Android rendered English and Arabic RTL entry. The Maestro run opened the Expo app, validated an invalid invitation and returned to sign-in.

**priority:** P1

**risk level:** HIGH

**test category:** Native interaction

**execution status:** PASS

**evidence:** [   "evidence/native/android-login-en.png",   "evidence/native/android-login-ar-actual.png",   "evidence/native/android-invitation-invalid-window.xml",   "evidence/native/maestro-welcome-retest.xml" ]

**related bug id:** 

**automation eligibility:** Yes, with isolated fixture

**regression status:** PASS

**requirement id:** REQ-QA-AND-001

**source reference:** evidence/native/android-invitation-invalid-window.xml

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** a42b61f132f34a6b48190c8c9288a4f7d303366a, current-source Expo Go Android API 35

1. Launch current source in Android emulator and change language
   Expected: Arabic RTL renders

2. Open invite entry and submit invalid input then go back
   Expected: Validation displayed and Back restores entry page
