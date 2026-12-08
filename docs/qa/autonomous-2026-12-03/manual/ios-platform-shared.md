# iOS Platform & Shared

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 13; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-300152CD4596 — Render screen on this operating system and exercise navigation

**module:** Platform & Shared

**submodule:** Screen interaction

**feature:** DisputeDetailScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Native interactive

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — Maestro/device fixture required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-4E57DF8B6E37

**source reference:** ../supplify-mobile-ios/src/features/disputes/DisputeDetailScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach DisputeDetailScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-EE0BA3ED965F — Disconnect, background and kill/reopen during work

**module:** Platform & Shared

**submodule:** Native interruption

**feature:** DisputeDetailScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** One intended operation is reflected consistently; stale or failed actions remain recoverable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Exploratory / offline / interruption

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — device network/process control required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-4E57DF8B6E37

**source reference:** ../supplify-mobile-ios/src/features/disputes/DisputeDetailScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open DisputeDetailScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-73875DED3CFE — Check Arabic, large text, safe areas and keyboard

**module:** Platform & Shared

**submodule:** Native visual and accessibility

**feature:** DisputeDetailScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-4E57DF8B6E37

**source reference:** ../supplify-mobile-ios/src/features/disputes/DisputeDetailScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render DisputeDetailScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-90B98F114ECE — Render screen on this operating system and exercise navigation

**module:** Platform & Shared

**submodule:** Screen interaction

**feature:** RolePermissionsScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Native interactive

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — Maestro/device fixture required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-976CB9063748

**source reference:** ../supplify-mobile-ios/src/features/shared/screens/RolePermissionsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach RolePermissionsScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-F8380013D56A — Disconnect, background and kill/reopen during work

**module:** Platform & Shared

**submodule:** Native interruption

**feature:** RolePermissionsScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** One intended operation is reflected consistently; stale or failed actions remain recoverable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Exploratory / offline / interruption

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — device network/process control required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-976CB9063748

**source reference:** ../supplify-mobile-ios/src/features/shared/screens/RolePermissionsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open RolePermissionsScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-70B89E1567BA — Check Arabic, large text, safe areas and keyboard

**module:** Platform & Shared

**submodule:** Native visual and accessibility

**feature:** RolePermissionsScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-976CB9063748

**source reference:** ../supplify-mobile-ios/src/features/shared/screens/RolePermissionsScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render RolePermissionsScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-22C9D939B4F8 — Render screen on this operating system and exercise navigation

**module:** Platform & Shared

**submodule:** Screen interaction

**feature:** DeferredScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Native interactive

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — Maestro/device fixture required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-04AE81534A15

**source reference:** ../supplify-mobile-ios/src/screens/DeferredScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Install the recorded iOS build, sign in as the authorized fixture actor and reach DeferredScreen through its native navigation entry.
   Expected: The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded.

2. Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.
   Expected: Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission.

3. Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.
   Expected: Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.

## QA-DD787FF2453F — Disconnect, background and kill/reopen during work

**module:** Platform & Shared

**submodule:** Native interruption

**feature:** DeferredScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** One intended operation is reflected consistently; stale or failed actions remain recoverable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P1

**risk level:** HIGH

**test category:** Exploratory / offline / interruption

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — device network/process control required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-04AE81534A15

**source reference:** ../supplify-mobile-ios/src/screens/DeferredScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Open DeferredScreen; start a safe fixture operation, disable connectivity and observe retry/error behavior.
   Expected: The user can distinguish pending work from confirmed success; no phantom saved state appears.

2. Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.
   Expected: Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect.

3. Compare backend state and app state, then retry once using the normal UI.
   Expected: One intended operation is reflected consistently; stale or failed actions remain recoverable.

## QA-6A53B2801660 — Check Arabic, large text, safe areas and keyboard

**module:** Platform & Shared

**submodule:** Native visual and accessibility

**feature:** DeferredScreen

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Visual / accessibility / localization

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-IOS-04AE81534A15

**source reference:** ../supplify-mobile-ios/src/screens/DeferredScreen.tsx

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Render DeferredScreen in English and Arabic with long names, empty data and large data on the actual iOS runtime.
   Expected: RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action.

2. Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.
   Expected: Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas.

3. Capture screenshots and screen recording of scrolling, overlays and loading/error states.
   Expected: Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.

## QA-F0C3B359C887 — Open all supported states; validate, dismiss and restore focus

**module:** Platform & Shared

**submodule:** Overlay

**feature:** Sheet in ../supplify-mobile-ios/src/components/ui/DateField.tsx:84

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-3C5D600BD494

**source reference:** ../supplify-mobile-ios/src/components/ui/DateField.tsx:84

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/components/ui/DateField.tsx:84; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-6731BABDDD5C — Open all supported states; validate, dismiss and restore focus

**module:** Platform & Shared

**submodule:** Overlay

**feature:** Modal in ../supplify-mobile-ios/src/components/ui/FullScreenForm.tsx:35

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-4A70A208235D

**source reference:** ../supplify-mobile-ios/src/components/ui/FullScreenForm.tsx:35

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/components/ui/FullScreenForm.tsx:35; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-487691F393EC — Open all supported states; validate, dismiss and restore focus

**module:** Platform & Shared

**submodule:** Overlay

**feature:** Modal in ../supplify-mobile-ios/src/components/ui/SheetSurface.tsx:104

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-615A0BCC6A29

**source reference:** ../supplify-mobile-ios/src/components/ui/SheetSurface.tsx:104

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/components/ui/SheetSurface.tsx:104; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

## QA-D3A206C365ED — Open all supported states; validate, dismiss and restore focus

**module:** Platform & Shared

**submodule:** Overlay

**feature:** Sheet in ../supplify-mobile-ios/src/components/ui/TimeField.tsx:54

**application platform:** iOS

**user role:** Authorized fixture role

**required subscription:** Fixture entitlement explicitly recorded; repeat denied plan separately

**preconditions:** [   "Isolated local/nonproduction fixture; no real communications or external charges",   "Record application build, actor, tenant, branch, plan, locale and fixture IDs",   "Capture starting persisted state and relevant documented requirement before execution" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.

**actual result:** Not executed in this initiative snapshot.

**priority:** P2

**risk level:** MEDIUM

**test category:** Interactive / form / overlay

**execution status:** NOT RUN

**evidence:** []

**related bug id:** 

**automation eligibility:** Yes — deterministic fixture required

**regression status:** NOT RUN

**requirement id:** REQ-UI-FEC6513D934C

**source reference:** ../supplify-mobile-ios/src/components/ui/TimeField.tsx:54

**requirements review:** SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution

1. Find the owning route for ../supplify-mobile-ios/src/components/ui/TimeField.tsx:54; trigger this overlay with empty, existing and long synthetic data as applicable.
   Expected: The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data.

2. Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.
   Expected: Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements.

3. Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.
   Expected: Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.
