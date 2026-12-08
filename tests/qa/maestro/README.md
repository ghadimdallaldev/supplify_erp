# Supplify native flows

Use a signed-out test build for `welcome-invitation.yaml`. Use an installed Android or iOS build preconfigured for the isolated API and a session belonging to the named synthetic restaurant for the business flows. Start the purchase from the restaurant Home tab with an empty draft. The named fixture checks halt the flow before purchase if the expected account or catalog is absent.

After placing the order, use the supplier workflow to dispatch and deliver the exact order. Pass its displayed eight-character reference in uppercase as `QA_ORDER_REF` for the receiving flow. Start receiving from the tabs shown after selecting Back to orders.

```sh
maestro test -e QA_APP_ID=com.supplify.mobile tests/qa/maestro/welcome-invitation.yaml
maestro test -e QA_APP_ID=com.supplify.mobile tests/qa/maestro/restaurant-purchase.yaml
maestro test -e QA_APP_ID=com.supplify.mobile -e QA_ORDER_REF=AB12EF34 tests/qa/maestro/restaurant-receiving.yaml
```

The welcome flow passed with Maestro and the Android emulator. For a local Expo Go run, start Metro on loopback, set up ADB reverse for its port and add `-e QA_APP_ID=host.exp.exponent -e QA_EXPO_URL=exp://127.0.0.1:8097`. On Windows, start Metro with `NODE_OPTIONS=--dns-result-order=ipv4first`; otherwise it can bind only to `[::1]` and ADB reverse cannot reach it. The generated QA entry silences LogBox so development warnings do not cover flow targets. After changing the entry, restart Metro and force-stop Expo Go (`adb shell am force-stop host.exp.exponent`) so it loads the new bundle. The purchase and receiving journeys also have Android ADB evidence. See [the current native evidence](../../../docs/qa/autonomous-2026-12-03/NATIVE_EXECUTION.md) and the [Maestro Flow reference](https://docs.maestro.dev/maestro-flows).
