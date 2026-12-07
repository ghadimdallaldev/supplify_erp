# Master manual QA suite

Snapshot: 2026-12-03; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline plus explicit critical workflows; not a claim of exhaustive requirements decomposition or execution.

Cases: 4503. Status counts: `{"PASS": 21, "PASS AFTER FIX": 12, "NOT RUN": 4469, "BLOCKED": 1}`. Requirements: 2832.

Generated route/endpoint/screen checks are source-seeded baselines. Read the linked source and requirement before execution; split additional independent business rules into new cases. No source-only discovery is a PASS.

Each linked module contains the full case fields, step-by-step actions and expected results. Excel provides filtered sheets for the same application/module groups; JSON is the machine-readable source.

| Application / module                    | Cases | Full manual cases                                                                          |
| --------------------------------------- | ----: | ------------------------------------------------------------------------------------------ |
| API Admin                               |   168 | [API Admin](manual/api-admin.md)                                                           |
| API Assistant                           |    33 | [API Assistant](manual/api-assistant.md)                                                   |
| API Auth & Onboarding                   |    93 | [API Auth & Onboarding](manual/api-auth-onboarding.md)                                     |
| API Authorization                       |     1 | [API Authorization](manual/api-authorization.md)                                           |
| API Background Jobs                     |    19 | [API Background Jobs](manual/api-background-jobs.md)                                       |
| API Billing                             |     3 | [API Billing](manual/api-billing.md)                                                       |
| API Billing & Payments                  |     2 | [API Billing & Payments](manual/api-billing-payments.md)                                   |
| API Catalog & Suppliers                 |   309 | [API Catalog & Suppliers](manual/api-catalog-suppliers.md)                                 |
| API Consumer Storefront                 |    84 | [API Consumer Storefront](manual/api-consumer-storefront.md)                               |
| API Driver & Logistics                  |   149 | [API Driver & Logistics](manual/api-driver-logistics.md)                                   |
| API Finance & Billing                   |    56 | [API Finance & Billing](manual/api-finance-billing.md)                                     |
| API Finance & Rounding                  |     6 | [API Finance & Rounding](manual/api-finance-rounding.md)                                   |
| API Growth & Promotions                 |   207 | [API Growth & Promotions](manual/api-growth-promotions.md)                                 |
| API Marketplace performance             |     1 | [API Marketplace performance](manual/api-marketplace-performance.md)                       |
| API Notifications & Chat                |    76 | [API Notifications & Chat](manual/api-notifications-chat.md)                               |
| API Organizations & Branches            |   117 | [API Organizations & Branches](manual/api-organizations-branches.md)                       |
| API Platform & Shared                   |   117 | [API Platform & Shared](manual/api-platform-shared.md)                                     |
| API Recipe costing                      |     1 | [API Recipe costing](manual/api-recipe-costing.md)                                         |
| API Recipes & Costing                   |    38 | [API Recipes & Costing](manual/api-recipes-costing.md)                                     |
| API Reports & Settings                  |    45 | [API Reports & Settings](manual/api-reports-settings.md)                                   |
| API Reservations                        |     1 | [API Reservations](manual/api-reservations.md)                                             |
| API Reservations & Staff                |   166 | [API Reservations & Staff](manual/api-reservations-staff.md)                               |
| API Restaurant Purchasing               |    89 | [API Restaurant Purchasing](manual/api-restaurant-purchasing.md)                           |
| API Warehouse & Inventory               |   170 | [API Warehouse & Inventory](manual/api-warehouse-inventory.md)                             |
| Android Admin                           |     4 | [Android Admin](manual/android-admin.md)                                                   |
| Android Assistant                       |     5 | [Android Assistant](manual/android-assistant.md)                                           |
| Android Auth & Onboarding               |    26 | [Android Auth & Onboarding](manual/android-auth-onboarding.md)                             |
| Android Auth & navigation               |     1 | [Android Auth & navigation](manual/android-auth-navigation.md)                             |
| Android Catalog & Suppliers             |    60 | [Android Catalog & Suppliers](manual/android-catalog-suppliers.md)                         |
| Android Consumer Storefront             |    21 | [Android Consumer Storefront](manual/android-consumer-storefront.md)                       |
| Android Driver & Logistics              |    51 | [Android Driver & Logistics](manual/android-driver-logistics.md)                           |
| Android Finance & Billing               |    21 | [Android Finance & Billing](manual/android-finance-billing.md)                             |
| Android Growth & Promotions             |    59 | [Android Growth & Promotions](manual/android-growth-promotions.md)                         |
| Android Notifications & Chat            |    33 | [Android Notifications & Chat](manual/android-notifications-chat.md)                       |
| Android Organizations & Branches        |    12 | [Android Organizations & Branches](manual/android-organizations-branches.md)               |
| Android Platform & Shared               |    13 | [Android Platform & Shared](manual/android-platform-shared.md)                             |
| Android Procurement                     |     1 | [Android Procurement](manual/android-procurement.md)                                       |
| Android Recipes & Costing               |     9 | [Android Recipes & Costing](manual/android-recipes-costing.md)                             |
| Android Reports & Settings              |    44 | [Android Reports & Settings](manual/android-reports-settings.md)                           |
| Android Reservations & Staff            |    12 | [Android Reservations & Staff](manual/android-reservations-staff.md)                       |
| Android Restaurant Purchasing           |    60 | [Android Restaurant Purchasing](manual/android-restaurant-purchasing.md)                   |
| Android Warehouse & Inventory           |    30 | [Android Warehouse & Inventory](manual/android-warehouse-inventory.md)                     |
| Cross-platform Admin                    |     7 | [Cross-platform Admin](manual/cross-platform-admin.md)                                     |
| Cross-platform Assistant                |    32 | [Cross-platform Assistant](manual/cross-platform-assistant.md)                             |
| Cross-platform Auth & Onboarding        |    14 | [Cross-platform Auth & Onboarding](manual/cross-platform-auth-onboarding.md)               |
| Cross-platform Billing & Payments       |    18 | [Cross-platform Billing & Payments](manual/cross-platform-billing-payments.md)             |
| Cross-platform Catalog & Suppliers      |    15 | [Cross-platform Catalog & Suppliers](manual/cross-platform-catalog-suppliers.md)           |
| Cross-platform Consumer Storefront      |     6 | [Cross-platform Consumer Storefront](manual/cross-platform-consumer-storefront.md)         |
| Cross-platform Driver & Logistics       |    16 | [Cross-platform Driver & Logistics](manual/cross-platform-driver-logistics.md)             |
| Cross-platform Finance & Billing        |     5 | [Cross-platform Finance & Billing](manual/cross-platform-finance-billing.md)               |
| Cross-platform Finance & Rounding       |    11 | [Cross-platform Finance & Rounding](manual/cross-platform-finance-rounding.md)             |
| Cross-platform Growth & Promotions      |    25 | [Cross-platform Growth & Promotions](manual/cross-platform-growth-promotions.md)           |
| Cross-platform Notifications            |    18 | [Cross-platform Notifications](manual/cross-platform-notifications.md)                     |
| Cross-platform Notifications & Chat     |    10 | [Cross-platform Notifications & Chat](manual/cross-platform-notifications-chat.md)         |
| Cross-platform Organizations & Branches |     8 | [Cross-platform Organizations & Branches](manual/cross-platform-organizations-branches.md) |
| Cross-platform Platform & Shared        |    52 | [Cross-platform Platform & Shared](manual/cross-platform-platform-shared.md)               |
| Cross-platform Procurement              |     1 | [Cross-platform Procurement](manual/cross-platform-procurement.md)                         |
| Cross-platform Recipe costing           |     1 | [Cross-platform Recipe costing](manual/cross-platform-recipe-costing.md)                   |
| Cross-platform Recipes & Costing        |     3 | [Cross-platform Recipes & Costing](manual/cross-platform-recipes-costing.md)               |
| Cross-platform Reports & Settings       |     9 | [Cross-platform Reports & Settings](manual/cross-platform-reports-settings.md)             |
| Cross-platform Reservations             |    20 | [Cross-platform Reservations](manual/cross-platform-reservations.md)                       |
| Cross-platform Reservations & Staff     |     9 | [Cross-platform Reservations & Staff](manual/cross-platform-reservations-staff.md)         |
| Cross-platform Restaurant Purchasing    |    34 | [Cross-platform Restaurant Purchasing](manual/cross-platform-restaurant-purchasing.md)     |
| Cross-platform Roles & Permissions      |   816 | [Cross-platform Roles & Permissions](manual/cross-platform-roles-permissions.md)           |
| Cross-platform Staff & Payroll          |    18 | [Cross-platform Staff & Payroll](manual/cross-platform-staff-payroll.md)                   |
| Cross-platform Warehouse & Inventory    |    14 | [Cross-platform Warehouse & Inventory](manual/cross-platform-warehouse-inventory.md)       |
| Cross-platform Warehouse fulfillment    |     1 | [Cross-platform Warehouse fulfillment](manual/cross-platform-warehouse-fulfillment.md)     |
| Web Admin                               |    36 | [Web Admin](manual/web-admin.md)                                                           |
| Web Assistant                           |     5 | [Web Assistant](manual/web-assistant.md)                                                   |
| Web Auth & Onboarding                   |    37 | [Web Auth & Onboarding](manual/web-auth-onboarding.md)                                     |
| Web Auth & Public Flows                 |    14 | [Web Auth & Public Flows](manual/web-auth-public-flows.md)                                 |
| Web Authentication                      |     1 | [Web Authentication](manual/web-authentication.md)                                         |
| Web Billing                             |     1 | [Web Billing](manual/web-billing.md)                                                       |
| Web Catalog                             |     1 | [Web Catalog](manual/web-catalog.md)                                                       |
| Web Catalog & Suppliers                 |    41 | [Web Catalog & Suppliers](manual/web-catalog-suppliers.md)                                 |
| Web Consumer Storefront                 |    22 | [Web Consumer Storefront](manual/web-consumer-storefront.md)                               |
| Web Consumer storefront                 |     1 | [Web Consumer storefront](manual/web-consumer-storefront.md)                               |
| Web Driver & Logistics                  |    25 | [Web Driver & Logistics](manual/web-driver-logistics.md)                                   |
| Web Finance & Billing                   |     9 | [Web Finance & Billing](manual/web-finance-billing.md)                                     |
| Web Growth & Promotions                 |    44 | [Web Growth & Promotions](manual/web-growth-promotions.md)                                 |
| Web Notifications & Chat                |     5 | [Web Notifications & Chat](manual/web-notifications-chat.md)                               |
| Web Organizations & Branches            |    14 | [Web Organizations & Branches](manual/web-organizations-branches.md)                       |
| Web Platform & Shared                   |    52 | [Web Platform & Shared](manual/web-platform-shared.md)                                     |
| Web Procurement                         |     1 | [Web Procurement](manual/web-procurement.md)                                               |
| Web Recipes & Costing                   |    19 | [Web Recipes & Costing](manual/web-recipes-costing.md)                                     |
| Web Reports & Settings                  |    14 | [Web Reports & Settings](manual/web-reports-settings.md)                                   |
| Web Reservations                        |     3 | [Web Reservations](manual/web-reservations.md)                                             |
| Web Reservations & Staff                |    24 | [Web Reservations & Staff](manual/web-reservations-staff.md)                               |
| Web Restaurant Purchasing               |    71 | [Web Restaurant Purchasing](manual/web-restaurant-purchasing.md)                           |
| Web Staff portal                        |     1 | [Web Staff portal](manual/web-staff-portal.md)                                             |
| Web Warehouse & Inventory               |    25 | [Web Warehouse & Inventory](manual/web-warehouse-inventory.md)                             |
| iOS Admin                               |     4 | [iOS Admin](manual/ios-admin.md)                                                           |
| iOS Assistant                           |     5 | [iOS Assistant](manual/ios-assistant.md)                                                   |
| iOS Auth & Onboarding                   |    26 | [iOS Auth & Onboarding](manual/ios-auth-onboarding.md)                                     |
| iOS Authentication                      |     1 | [iOS Authentication](manual/ios-authentication.md)                                         |
| iOS Catalog & Suppliers                 |    60 | [iOS Catalog & Suppliers](manual/ios-catalog-suppliers.md)                                 |
| iOS Consumer Storefront                 |    21 | [iOS Consumer Storefront](manual/ios-consumer-storefront.md)                               |
| iOS Driver & Logistics                  |    51 | [iOS Driver & Logistics](manual/ios-driver-logistics.md)                                   |
| iOS Finance & Billing                   |    21 | [iOS Finance & Billing](manual/ios-finance-billing.md)                                     |
| iOS Growth & Promotions                 |    59 | [iOS Growth & Promotions](manual/ios-growth-promotions.md)                                 |
| iOS Notifications & Chat                |    33 | [iOS Notifications & Chat](manual/ios-notifications-chat.md)                               |
| iOS Organizations & Branches            |    12 | [iOS Organizations & Branches](manual/ios-organizations-branches.md)                       |
| iOS Platform & Shared                   |    13 | [iOS Platform & Shared](manual/ios-platform-shared.md)                                     |
| iOS Recipes & Costing                   |     9 | [iOS Recipes & Costing](manual/ios-recipes-costing.md)                                     |
| iOS Reports & Settings                  |    44 | [iOS Reports & Settings](manual/ios-reports-settings.md)                                   |
| iOS Reservations & Staff                |    12 | [iOS Reservations & Staff](manual/ios-reservations-staff.md)                               |
| iOS Restaurant Purchasing               |    60 | [iOS Restaurant Purchasing](manual/ios-restaurant-purchasing.md)                           |
| iOS Warehouse & Inventory               |    30 | [iOS Warehouse & Inventory](manual/ios-warehouse-inventory.md)                             |
