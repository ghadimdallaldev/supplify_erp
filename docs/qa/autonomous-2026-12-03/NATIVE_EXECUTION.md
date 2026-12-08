# Native execution

| Platform | Source basis                                                                 | Verified in this cycle                                                                                                                                                                                                                                                                                                      | Still open                                                                                 |
| -------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Android  | `a42b61f132f34a6b48190c8c9288a4f7d303366a`                                   | 77 Jest suites and 313 tests, typecheck, current-source Expo Go on Android 15/API 35. English welcome, Arabic RTL, invitation validation and Back. The Maestro welcome and invitation flow passed. Android placed and received a purchase through the real API, with supplier ERP dispatch and delivery between those steps | Signed build, physical hardware, native provider login, remote push, native driver GPS/POD |
| iOS      | `29f7bdbd3366b6fadde53d35d6ba36ed648747bc` plus the working-tree parity port | 77 suites and 313 tests, typecheck, Expo Hermes export. The ported tests initially reproduced five failures. An independent focused retest passed 42 tests                                                                                                                                                                  | iOS simulator and device UI, native permissions, release packaging and real auth exchange  |

Android used a local signed session saved through the existing SecureStore before mounting the app. The fixture script keeps the signed value in ignored workspace storage. The first fixture token expired and the issuer lacks a refresh exchange. A fresh token on the revised API restored the catalog. Expo Go shows the expected capability warning for remote push. Local Metro was available over loopback and ADB reverse. Automatic review rejected LAN mode because it could expose the development bundle to other devices.

Maestro 2.13.0 passed the welcome, invalid invitation and Back checks after the flow explicitly opened the loopback Expo development URL. The initial attempt launched Expo Go's home instead of the current application. [Initial run](evidence/native/maestro-welcome-smoke.xml) · [Passing emulator retest](evidence/native/maestro-welcome-retest.xml)

The iOS port matches Android's token persistence during recoverable refresh failures, retry surface, single-flight GPS upload and reconnect handling, and chat transport recovery. The shared source check covers 387 files and allows each platform's own EAS project identity. [Native reports](evidence/native/) · [Independent iOS retest](evidence/backend/independent-ios-auth-gps.json)

The Android confirmation, supplier order detail and Android receipt all referenced order `823D0D9A`. PostgreSQL found one delivered assignment, an accepted 1 kg receipt, a 1 kg stock movement and one USD 2.50 issued invoice. Supplier staff marked delivery from ERP for this run. [Order confirmation](evidence/native/android-order-live.png) · [Supplier handoff](evidence/web/android-handoff.log) · [Receipt](evidence/native/android-receipt-live.png) · [Reconciliation](evidence/native/android-order-database.json)

## 2026-12-07 Android retest

Android source `d5a50bc` ran in the isolated Expo Go runtime with Metro bound to 127.0.0.1:8097 (`NODE_OPTIONS=--dns-result-order=ipv4first`; Metro otherwise bound only to `[::1]`, which ADB reverse could not reach). The QA entry now calls `LogBox.ignoreAllLogs(true)` so development warnings no longer cover Maestro targets; warnings still reach the Metro log. Maestro purchase created order `EA94E803`, the supplier handed it off in the ERP browser, and Maestro receiving passed. PostgreSQL reconciliation agrees. [Reconciliation](evidence/native/android-order-database-2026-12-07-head.json)

iOS source `96ddb8d` was re-exported to a Hermes bundle for provenance (`tmp/native-qa-ios-export-2026-12-07`). iOS runtime remains BLOCKED: no authorized Mac, simulator or device is available. Native driver screens were not driven; the driver API journey passed separately.

## 2026-12-08 Android retest (iOS out of scope)

Android `d5a50bc` plus the working tree, in Expo Go on the Android 15/API 35 emulator, against the isolated fixture with `QA_FIXTURE_STORAGE=local` so photo uploads reach real storage code. The driver, restaurant and supplier runtimes were each built with `prepare-isolated-runtime.py <role> --retest`. Metro runs with `CI=1`, which disables file watching: restart Metro after changing the runtime, and kill the node process on 8097 if a stopped task leaves it behind. [Summary](evidence/native/android-2026-12-08-summary.json)

| Journey | Result |
| --- | --- |
| Driver: board, stop, on the way, location and camera permissions, photo POD | Found QA-AND-BUG-001: `fetch(file://)` returns 404 on Android, so every proof photo failed. Fixed; order `38108C54` delivered with a camera JPEG, recipient and GPS. [Screens](evidence/native/android-driver-2026-12-08/) |
| Restaurant: Maestro purchase, web supplier dispatch, Maestro receiving | Passed; PostgreSQL INVOICED, receipt ACCEPTED, invoice ISSUED 2.50 USD. [Purchase](evidence/native/maestro-purchase-2026-12-08/) · [Receiving](evidence/native/maestro-receiving-2026-12-08/) · [Reconciliation](evidence/native/maestro-business-postgres.json) |
| Restaurant: chat PDF attachment | Found QA-AND-BUG-002: the upload had no bearer and got 401. Fixed and sent on device. [Screens](evidence/native/android-restaurant-2026-12-08/) |
| Supplier: acknowledge, prepare, driver block, Dispatch assignment, ship, deliver | Found QA-AND-BUG-003 (no Mark Delivered) and QA-AND-BUG-004 (map copy). Fixed; order `0A0446F3` delivered on device. [Screens](evidence/native/android-supplier-2026-12-08/) |
| Unit and type | 80 suites, 323/323; `tsc --noEmit` clean |

The Maestro reconcile helper (`tmp/native-qa-android/maestro-business-reconcile.mjs`) now reuses an existing QA driver: the fixture supplier is at its 20-driver plan limit from earlier runs, and the API correctly refuses a 21st. iOS has identical copies of the four changed files; none of the fixes is ported to `supplify-mobile-ios` yet.
