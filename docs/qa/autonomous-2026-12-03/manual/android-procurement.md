# Android Procurement

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-AND-002 — Browse real supplier catalog and add item to cart from native app

**module:** Procurement

**submodule:** Executed critical scenarios

**feature:** Authenticated catalog and cart

**application platform:** Android

**user role:** Restaurant owner

**required subscription:** Scale

**preconditions:** [   "Signed local restaurant session stored in emulator" ]

**test data:** {   "product": "QA Fresh Tomatoes",   "quantity_kg": 1 }

**expected result:** Cart shows one item and USD 2.50 estimate

**actual result:** Current app rendered the real product and showed 1 kg at USD 2.50 in the cart.

**priority:** P0

**risk level:** HIGH

**test category:** Native interaction

**execution status:** PASS

**evidence:** [   "evidence/native/android-catalog-live.xml",   "evidence/native/android-cart-live.png" ]

**related bug id:** 

**automation eligibility:** Yes, with isolated fixture

**regression status:** PASS

**requirement id:** REQ-QA-AND-002

**source reference:** evidence/native/android-cart-live.png

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** a42b61f132f34a6b48190c8c9288a4f7d303366a, current-source Expo Go Android API 35

1. Open restaurant dashboard and browse followed supplier
   Expected: Real supplier and stocked product render

2. Add 1 kg of the product and open cart
   Expected: Cart shows one item and USD 2.50 estimate
