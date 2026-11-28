# Restaurant V4 workflow tracker

The inventory follows the Restaurant navigator, drawer, Settings, and contextual
links. The paired `design/v4-restaurant-integration` worktrees build on Android
`5c1945a` and iOS `36a2f94`. The ERP reference is `9ee9b42e`.

The screen-by-screen table records the November 26 Android pass with the
Riviera Beirut Hotel owner session in Development. The November 28 integration
results below track the build and behavior after incorporating marketplace
visibility and platform categories.

The November 28 EAS demos were built from the Restaurant integration revisions
before the Driver work. The [Android APK](https://expo.dev/accounts/supplify-team/projects/supplify-mobile/builds/2b1586a1-75d5-43a8-ad37-679dc0c85454)
uses `90254c9`. The [iOS Simulator build](https://expo.dev/accounts/supplify-team/projects/supplify-mobile-ios/builds/94eae9c1-9dad-4ea4-844f-48c70ddc8723)
uses `0badb30`. An installable iPhone demo still requires a validated Apple
distribution certificate.

| Workflow                   | Native route and related controls                                                                                     | Implementation | Android visual    | Functional evidence and blockers                                                                                                                                                                                                                                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cart and checkout          | `Cart`, quantities, price locks, supplier subtotals, branch and delivery date, review and receipt                     | Implemented    | Visually Verified | Functionally Verified through review. Added a Coastline catalog item, increased from one to two cases, observed $34.20 become $68.40, and selected Tomorrow. Blocked for order placement, server receipt and uncertain-submit recovery without an isolated order fixture.                                                    |
| Receiving queue            | `ReceivingHub`, All, Ready and Waiting                                                                                | Implemented    | Visually Verified | Functionally Verified with seven eligible orders, the waiting empty state and navigation into a delivered order.                                                                                                                                                                                                             |
| Delivery verification      | `Receive`, quantities, quality, line notes, discrepancy review and saved state                                        | Implemented    | Visually Verified | Functionally Verified through review. Entered 0 of 6 for one line and marked another Damaged, then saw both discrepancies. Blocked for final submission, inventory write and audit history verification without a disposable delivered order.                                                                                |
| Invoices                   | `Invoices`, status filters, detail sheet and document handoff                                                         | Implemented    | Visually Verified | Functionally Verified for list, filter and details. The live list showed 93 documents and 31 outstanding. An invoice showed its due date, eight line items, a completed payment, and zero balance.                                                                                                                           |
| Supplier statements        | `InvoiceStatement`, searchable supplier picker, invoice-to-statement link, period controls and currency balances      | Implemented    | Visually Verified | Functionally Verified for selecting a supplier and changing dates. The initial marketplace entry for Cedar Fresh Produce returned an empty year-to-date statement despite invoices appearing under that name. The integration prioritizes billed supplier IDs and opens statements directly from invoice detail.             |
| Reservations               | `Reservations`, date and status controls, `CreateReservation`, existing booking status and table assignment           | Implemented    | Visually Verified | Functionally Verified for day navigation and opening the guest, party size, date and time form. The test dates had an empty board. Native reservation editing is limited to status and table operations.                                                                                                                     |
| Recipes                    | `Recipes`, ingredients sheet and authenticated edit handoff                                                           | Implemented    | Visually Verified | Opened the native list and observed its empty state. Blocked for ingredient detail without a recipe in this fixture.                                                                                                                                                                                                         |
| Recipe costing             | `RecipeCosting`, existing cost and margin detail by recipe                                                            | Implemented    | Visually Verified | Opened the costing summary and empty alerts state. Blocked for populated costs and margins without a costed recipe.                                                                                                                                                                                                          |
| Staff                      | `Staff`, searchable team and role detail, management and schedule handoffs                                            | Implemented    | Visually Verified | Opened the roster and observed its empty state. Blocked for staff detail without a staff record in the fixture.                                                                                                                                                                                                              |
| Quotes                     | `QuoteRequests`, `CreateQuoteRequest`, `QuoteRequestDetail`, suppliers and products, offer review and cart acceptance | Implemented    | Visually Verified | Opened the list and the create form's empty-cart state. Blocked for a populated response and acceptance without a quote fixture.                                                                                                                                                                                             |
| Disputes                   | `Disputes`, `CreateDispute`, `DisputeDetail`, order lines, comments, evidence and resolution status                   | Implemented    | Visually Verified | Functionally Verified for the list and detail. Opened a real quality dispute with its order link, $28.00 disputed amount and affected order line. Dispute creation and evidence upload remain unverified.                                                                                                                    |
| Contract prices            | `MyPrices`, contract filters, price detail and catalog comparison                                                     | Implemented    | Visually Verified | Functionally Verified for listing 55 contracts and opening the seven-supplier filter. Price details and comparison were not exercised.                                                                                                                                                                                       |
| Delivery locations         | `DeliveryLocation`, branch picker, location form, current coordinates and save                                        | Implemented    | Visually Verified | Loaded the main delivery pin, coordinates and driver notes. A branch switch, device geolocation and persisted edit remain unverified.                                                                                                                                                                                        |
| Workspace and organization | Workspace sheet from drawer and `Settings`, scoped switch, organization handoff                                       | Implemented    | Visually Verified | Functionally Verified for opening the picker and seeing the active Primary account. The session grants one account, which blocks switching verification.                                                                                                                                                                     |
| Branches, team and support | `Workspace`, `Team`, `RolePermissions`, `Support`                                                                     | Implemented    | Visually Verified | Functionally Verified from final Android Settings. Branches showed the active Primary account, Your team showed seven members, the Viewer role opened its permission list, and Help & support opened its guided destinations. Branch switching, permission writes, and support chat creation require separate test fixtures. |
| Guest menu                 | `ConsumerMenu`, Restaurant menu and add/edit item form                                                                | Implemented    | Visually Verified | Opened the empty menu and the Add-a-category sheet, then dismissed it. Item creation requires a category, which the fixture lacked.                                                                                                                                                                                          |
| Guest orders               | `ConsumerOrders`, status filters and existing fulfillment actions                                                     | Implemented    | Visually Verified | Loaded the empty order queue and status controls. A guest order ticket is needed to verify fulfillment.                                                                                                                                                                                                                      |
| Guest rewards              | `ConsumerLoyalty`, program settings and configuration                                                                 | Implemented    | Visually Verified | The workspace displayed Disabled and the program switch. Test coverage is blocked for enabled rates and program changes without a disposable storefront.                                                                                                                                                                     |
| Notification preferences   | `NotificationPreferences`, channels, categories and device registration                                               | Implemented    | Visually Verified | Loaded the channels and order activity settings. Android displayed a retry action after the QA build's FCM registration failed. Remote delivery remains blocked.                                                                                                                                                             |
| Subscription               | `Subscription`, current plan and entitlements, billing handoff                                                        | Implemented    | Visually Verified | Functionally Verified for the live Restaurant Scale plan and the returned mobile capabilities. Billing navigation and other plans remain unverified.                                                                                                                                                                         |
| Account deletion           | `DeleteAccount`, eligibility, retry and confirmation                                                                  | Implemented    | Visually Verified | Functionally Verified for the live owner eligibility check. The screen required transfer or closure of the organization and offered the existing web action. Final deletion requires a disposable eligible account.                                                                                                          |
| Restricted-role navigation | `Tabs/More` fallback and `MoreGroup`                                                                                  | Implemented    | Blocked           | The owner session opens the V4 drawer. A Restaurant session with only the More tab is needed to exercise the full-page menu.                                                                                                                                                                                                 |

## Existing browser workflows

- Settings opens the native Branches screen and, where the plan and permissions
  allow it, Your team and its role permission editor. Creating invitations and
  staff scheduling and payroll use the existing web workspaces. The Organization
  web workspace owns branch creation and organization administration.
- Recipe edits, secure dispute evidence upload, billing, and advanced guest
  management open their existing web destinations. Android/iOS preserve the
  existing session boundaries for those destinations.
- Both native clients continue to use the existing order, receiving, finance,
  reservation, and workspace APIs and permission gates. Dispute creation now
  uses the camel-case fields accepted by the current API.

## November 28 integration

- Checkout uses the development branch's follow-required supplier rows and
  confirmation route. A known unfollowed supplier blocks new checkout, and
  a server follow-required response brings the user back to the cart.
  Retrying an uncertain attempt retains the original idempotency key.
- Quote supplier selection retains followed-first server search and pagination.
  Any active non-blocked supplier can receive a request. Converting a response
  retains the follow requirement and quote price metadata.
- Invoice detail stays on the existing native route and adds line items,
  payments, and a direct statement link. The statement picker uses historical
  invoice suppliers alongside the marketplace directory.
- Receiving retains the current progress and expandable lines, delivery
  snapshot, locale-aware quantity parser, and saved receipt. The review sheet
  lists discrepancies before the existing write. Workspace switching uses the
  current shared tenant-session switch.
- Category discovery, supplier shelves, order and chat visibility, and
  Supplier-role presentation stay on their current development sources.
- Restaurant Settings links to the current Branches, Your team, and Help &
  support screens using the established row design. The team link follows the
  current entitlement and permission conditions.
- Compared all 376 normalized files under `src/` in both clients. Android
  and iOS matched. The x86_64 Android Gradle release build and iOS Expo export
  passed. ERP and both mobile typechecks passed. Android and iOS each passed
  73 Jest suites and 290 tests.
- Disposable PostgreSQL passed all 26 marketplace order, catalog visibility,
  and category-consumer checks. The chat suite passed all 8 checks on a retry
  after a setup timeout while the emulator was starting.
- The integrated Android APK signed in through Development Keycloak. It opened
  the Restaurant Home category rail, Orders, Messages, and the receiving queue.
  Receiving review displayed a delivery line with 0 of 6 received and the
  Damaged condition. An invoice opened the Cedar Fresh Produce statement using
  the billed supplier ID, showing the period invoices and a USD 4,505.17
  closing balance.
- The final APK opened the order detail, the Cedar Fresh Produce message
  thread, Home search, and the nine-item Weekly Produce Run quick list.
- The integrated cart incremented one Coastline case to two, with a subtotal
  of USD 68.40 and the branch and date visible in checkout review. The quote
  sheet retained the cart supplier and found Cedar Fresh Produce through the
  server search. Checkout and quote submissions were left unexercised in the
  shared demo workspace.
- The integrated Android compact pass used 335 dp and 135% font scaling. The
  receiving queue stayed readable, and the Arabic delivery location showed
  mirrored controls, visible system icons and the full wrapped location name.

## November 26 regression and verification

- Android navigation reached the Home shell, drawer, floating menu, Suppliers,
  supplier Catalog, Settings, Quick Lists, Notifications, Assistant, Inventory,
  Reports and Deals. A stale seeded list returned the existing unavailable-items
  response when adding its products to the cart.
- Previously redesigned screens are Home, Suppliers, Catalog, Orders, Chat,
  Notifications, Assistant, Inventory, Reports, Quick Lists, Settings and Deals.
  Their nested routes include `HomeSearch`, `OrderDetail`, `ChatThread` and
  `QuickListDetail`.
- The final implementation passed `pnpm typecheck` in ERP, Android, and iOS.
  The focused native test pass covered 21 tests per platform across cart state,
  quantity and currency, drawer gates, reservation board and localization.
  All 32 changed native files matched by SHA-256 in the two worktrees.
- Thirty-seven existing ERP receiving, invoice, payables and dispute tests passed.
  A further 26 checkout tests passed after applying 238 migrations to a
  disposable local PostgreSQL database. These exercised the checkout API and
  database, including existing price, quote and idempotency behavior.
- A clean Android x86_64 Gradle release build and an incremental final-source
  build passed from an isolated short-path checkout. Early captures used the
  existing debug-signed emulator APK with a fresh Expo production-mode bundle.
  Later captures used the Gradle APK. The iOS Expo export passed. Running the
  native iOS app requires a simulator or device unavailable on this Windows host.
- At 335 dp and 135% Android font scaling, the receiving summary, filters and
  wrapped supplier names remained readable. Switching the app to Arabic showed
  right-aligned labels and mirrored field order in the delivery form. The test
  exposed a clipped location name. The corrected field wrapped the full name
  across two lines. Accessible names were checked in Android's UI hierarchy.
  TalkBack remains untested.

## Android captures

The [before](../../design-audit/mobile/round-08-restaurant-workflows/before-contact-sheet.jpg)
and [after](../../design-audit/mobile/round-08-restaurant-workflows/after-contact-sheet.jpg)
contact sheets are local artifacts. The cart pair uses an empty baseline and
a real catalog product in the updated app. Receiving captures include the
waiting filter, the delivered order, the quality picker and discrepancy review.
The [November 28 integration captures](../../design-audit/mobile/round-08-restaurant-workflows/integrated-contact-sheet.jpg)
show the current Android APK.
