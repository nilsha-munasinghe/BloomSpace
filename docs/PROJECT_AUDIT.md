# BloomSpace Project Audit

Last reviewed: 2026-12-14

## Current application

- UI structure update (2026-12-14): bottom navigation has been extracted from `mobile/App.js` into `mobile/src/components/BottomNavigation.js`; navigation labels and icons live in `mobile/src/navigation/navigationItems.js`; shared visual tokens live in `mobile/src/theme/tokens.js`. Existing destinations and cart access are preserved.

- Expo / React Native customer application is in `mobile/`.
- Neon Managed Auth email/password sign-up, sign-in, session restoration, and sign-out are wired in `mobile/src/lib/auth-client.js` and `mobile/App.js`.
- On launch, the app restores the saved Neon Auth session before showing the sign-in modal; protected data requests use the shared helper in `mobile/src/lib/api-client.js`.
- Flower catalogue, categories, search, flower details, favourites, camera/gallery selection, weather guidance, and local care reminders are present.
- API rate limiting: migration `0004_api_rate_limits.sql` creates the `api_rate_limits` table used by the flower-identification endpoint. It was tested on a temporary Neon branch, applied to production on 2026-12-14 with user approval, and verified through `information_schema`.
- The rate-limit key is now generated with Cloudflare Web Crypto SHA-256 rather than relying on PostgreSQL's `digest()` extension; Worker deployment run `49277425133` succeeded, including health and database-readiness smoke tests.
- Flower identification calls `POST /api/identify`. The Worker now verifies the Neon Auth session before processing a photo; the mobile app sends the session cookie. It still requires a private Pl@ntNet API key configured on the Worker.
- Flower identification history and plant-care reminders are stored locally with AsyncStorage. On native devices, care reminders request notification permission and schedule local daily or weekly notifications; web saves the reminder in-app but does not send device notifications.
- Weather lookup uses Open-Meteo geocoding and forecast endpoints directly from the mobile app. Refreshing a forecast clears the previous result first so a failed lookup cannot display stale weather as if it belonged to the newly entered city.
- Cart and checkout screens submit order requests to `POST /api/orders`. The app does not process online payments.
- Customer order history is loaded from `GET /api/orders`.
- Floral-service request screens submit and list bookings through the Worker API.
- An admin area exists in `mobile/src/screens/AdminScreen.js` and is rendered by `mobile/App.js`; the Worker checks the signed-in email against the server-side `BLOOMSPACE_ADMIN_EMAILS` allowlist before returning admin data or accepting admin changes.
- Admin features include flower catalogue management, order management, and service-booking status management.
- The app supports a persistent light/dark botanical theme. Light mode is the first-install default; the user's selection is saved in AsyncStorage and restored on launch.


- Reusable modal components (2026-12-14): flower photo selection/identification UI is in `mobile/src/components/IdentifyFlowerModal.js`, and plant-care guidance is in `mobile/src/components/FlowerCareGuideModal.js`, and care reminder setup is in `mobile/src/components/CareReminderModal.js`. App-level state, image-picker actions, identification request handling, and care-guide visibility remain owned by `mobile/App.js`.

## Backend and database

- The Cloudflare Worker is in `cloudflare-worker/src/index.js` and is deployed by GitHub Actions.
- The Worker uses Neon Managed Auth session verification for the mobile app and connects to Neon PostgreSQL through the `HYPERDRIVE` binding.
- The repository still contains legacy JWT register/login/me handlers and a separate legacy Express API in `backend/`. The mobile app uses Neon Managed Auth; do not remove legacy code until its external dependencies have been checked.
- The following tables were verified in the configured Neon database on 2026-12-14:
  - `bloomspace_flowers` — 8 seeded flowers.
  - `bloomspace_orders` — order requests.
  - `bloomspace_order_items` — order line items.
  - `bloomspace_service_bookings` — floral-service booking requests.
- Current table counts at the time of verification: 8 flower records; 0 customer orders; 0 order items; 0 service bookings. Empty order/booking tables are expected before real customers submit requests.

## Deployment verification

- GitHub Actions run `49196991123` completed successfully on 2026-12-14.
- Wrangler reported that `bloomspace-api` was uploaded and deployed.
- Deployed Worker version reported by Wrangler: `533685d1-e00f-4271-a513-b5bf19cdb16c`.
- The Worker is configured with the Neon Hyperdrive binding `HYPERDRIVE`.
- GitHub Actions run `49275316075` completed successfully on 2026-12-14. Its post-deployment smoke test checked `GET /api/health` and `GET /api/ready`; both returned the expected success markers, including a connected database readiness response. This verifies Worker health and the Hyperdrive database connection, but not every authenticated business route.

## Automated validation (2026-12-14)

- Mobile validation run `49293175387` completed successfully after the form-validation unit tests were added. The workflow ran `npm test`, checked Expo dependency compatibility, validated the Expo configuration, and exported the Android JavaScript bundle.
- Android EAS build preparation: `mobile/eas.json` defines an internal APK `preview` profile and a production Android App Bundle profile. An earlier preview APK build completed successfully under `@nilsha/bloomspace` and EAS created the Android signing keystore. The attempt to install it on the local emulator failed because ADB was not configured; this was not a build failure. The APK predates the latest code changes, so a fresh build and physical-device test are still required.

- Mobile validation run `49283010175` completed successfully after the screen-component refactor. Dependency compatibility, Expo configuration, and Android JavaScript bundle export all passed.
- Mobile validation run `49291636973` (run #75) completed successfully after the weather refresh fix. Dependency installation, Expo dependency compatibility, Expo public configuration, and Android JavaScript bundle export all passed. This is a build/configuration check, not a substitute for device-based end-to-end testing.

- Mobile validation run `49275253207` completed successfully.
- Mobile validation run `49275758902` completed successfully; dependency compatibility, Expo configuration, and Android bundle export all passed.
- Mobile validation run `49276797747` completed successfully after the Neon-session change to flower identification; dependency compatibility, Expo configuration, and Android bundle export all passed.
- Worker deployment run `49276791157` completed successfully after flower-identification authentication was added; Worker syntax validation, deployment, and health/database readiness smoke tests all passed. The live Neon Auth URL is confirmed as `https://ep-autumn-term-big1jbqm.neonauth.c-5.ap-southeast-1.aws.neon.tech/neondb/auth` and must remain identical in the mobile client configuration.
- CI installed the mobile dependencies, passed `npx expo install --check`, validated the Expo public configuration, and successfully exported the Android JavaScript bundle.
- Worker deployment run `49275316075` completed successfully, including JavaScript syntax validation and deployed health/database readiness smoke tests.
- These automated checks do not replace end-to-end sign-in, customer-flow, and device testing.

## Known limitations and release blockers

1. End-to-end mobile sign-up/sign-in and protected API requests still need device/emulator testing. The latest CI verifies the Android JavaScript bundle builds, not a live device session.
2. Authenticated business routes and full customer/admin flows still need end-to-end tests; the health and database readiness endpoints now pass in CI.
3. Flower identification needs a valid private `PLANTNET_API_KEY` in Cloudflare Worker secrets.
4. Checkout records an order request only. It does not charge a card or process an online payment; the business confirms final price and payment details.
5. Floral-service forms create booking requests, not automatic confirmations or quotations.
6. A previous EAS preview APK was built successfully, but it predates the latest code changes. A fresh EAS build and physical-device installation/test are still required. The local emulator remains optional and was previously blocked by missing ADB setup.
7. Full testing of customer orders, admin authorization, flower editing, service booking, notifications, and error states remains outstanding.

## Security and configuration rules

- Never commit `.env`, database connection strings, API tokens, JWT secrets, or Pl@ntNet API keys.
- The Expo app may contain public service URLs only. Database credentials and private provider keys must remain server-side.
- Admin authorization must be enforced by the Worker, not merely by hiding admin UI controls in the app.
- Treat a feature as complete only after its end-to-end flow has been tested; a visible screen or successful deployment alone is not proof that the full feature works.

## UI architecture progress
- Extracted the primary Home and Explore experiences into `mobile/src/screens/HomeScreen.js` and `ExploreScreen.js`. The Home screen retains occasion shortcuts, flower discovery, weather/care information, and service links; Explore retains catalogue filtering, search, favourites, and flower-detail navigation.
- Extracted the customer cart and checkout interfaces into `mobile/src/screens/CartScreen.js` and `CheckoutScreen.js`. Cart item state, quantity updates, delivery/payment preferences, and order submission remain in the app root.
- Extracted the customer order-history, flower-identification, profile, and admin-management screens into `mobile/src/screens/OrdersScreen.js`, `CameraScreen.js`, `ProfileScreen.js`, and `AdminScreen.js`. Their API calls, state, authentication, and navigation remain connected through explicit props or the existing shared API client.
- Extracted flower identification UI into `mobile/src/screens/CameraScreen.js` and the customer account/profile UI into `mobile/src/screens/ProfileScreen.js`. Camera selection, identification actions/results, account state, sign-in, sign-out, and navigation remain controlled by the app root.
- Extracted customer order history and order-progress presentation into `mobile/src/screens/OrdersScreen.js`. Order loading state, saved order data, and navigation remain in the app root and are passed into the screen.
- Extracted the saved-flower collection UI into `mobile/src/screens/FavoritesScreen.js`. Favourite records, flower detail navigation, remove-favourite action, and tab navigation remain owned by the app root and are passed into the screen.

- Extracted the floral-services booking UI into `mobile/src/screens/ServicesScreen.js`. The app root still owns booking state, authentication callbacks, submission logic, and loaded booking data; the screen receives these through explicit props, preserving the existing API flow.

- Extracted the animated floral background into `mobile/src/components/FloatingFlowerBackground.js`.
- The root app now composes the reusable background component instead of keeping its animation logic and positioning styles inside `App.js`.
- Animation cleanup remains in the component effect so the looping animations stop when the component unmounts.
- Existing flower image URLs, positions, and animation timing were preserved during this refactor.
- The floating background extraction preserved the existing animation and cleanup behavior.

- Extracted the Explore catalogue tile into `mobile/src/components/FlowerCard.js`; the card receives flower data, favourite state, and callbacks as props.
- The reusable card preserves flower detail navigation and favourite toggling, and adds accessible labels for both actions.
- The Explore screen now maps catalogue items through the shared component rather than maintaining its own card markup and styles.

- Flower detail modal extraction (2026-12-14): the flower image, botanical details, care guidance, favourite action, quantity selector, basket action, and care-reminder entry point now live in `mobile/src/components/FlowerDetailsModal.js`. `App.js` continues to own the selected flower and related application state.

- Mobile validation run `49284418290` completed successfully on 2026-12-14 after the flower detail modal extraction. Dependency compatibility, Expo configuration, and Android JavaScript bundle export all passed.

- Authentication UI extraction (2026-12-14): the Neon Auth sign-in/sign-up modal now lives in `mobile/src/components/AuthModal.js`; `App.js` retains authentication state, form submission, and session behavior.

- Mobile validation run `49284993992` completed successfully on 2026-12-14 after the Neon Auth modal extraction. Dependency installation, Expo compatibility, Expo configuration, and Android JavaScript bundle export passed.

- Dark botanical theme implementation (2026-12-14): the Profile switch now changes the app theme instead of showing a placeholder alert. The preference is persisted in AsyncStorage and restored on launch; shared stylesheet colours, Profile, Services, Orders, Admin, status bar, and bottom navigation respond to the selected mode. Light mode remains the first-install default.
- Added `mobile/src/theme/createThemedStyles.js` to apply shared dark palette transformations and support inline styles in screens with custom layouts.

- Mobile validation run `49288278711` (run #65) completed successfully after the dark-theme integration: dependency installation, Expo compatibility, Expo configuration, and Android JavaScript bundle export all passed. Follow-up changes refined dark text contrast and border colours.


## Latest full-project validation (2026-12-15)

- Worker hardening: JSON request bodies are now limited by their actual UTF-8 byte length, including requests without a Content-Length header. This closes a size-limit bypass in the previous request parser.
- Worker unit tests now cover 15 cases: health and routing, CORS allow/deny behavior, Neon session verification, missing authentication, admin allowlist denial, malformed and oversized JSON, unsupported order payment preferences, and invalid service dates.
- Worker deployment run [49427110902](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49427110902) completed successfully. All 15 Worker tests passed, syntax validation passed, Wrangler deployment passed, and live health/database readiness smoke tests passed.
- Mobile validation run [49426612332](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49426612332) completed successfully. All 5 mobile validation tests passed, Expo dependency compatibility passed, Expo configuration validation passed, and the Android JavaScript bundle exported successfully.
- These checks confirm source/build and Worker readiness. They do not yet prove a real customer can sign in on a physical device and complete an order or booking, nor that a production APK has been built and installed.


## Customer-flow guardrails (2026-12-15)

- The checkout action now opens the sign-in modal when a customer is not authenticated, instead of sending an unauthenticated order request and displaying a backend error.
- The mobile basket now enforces the backend's maximum of 99 units per flower, and the service-booking form validates guest counts from 1 to 10,000 before submission.
- Mobile validation run [49427466630](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49427466630) completed successfully after these changes. All 6 mobile unit tests passed, Expo dependency compatibility passed, Expo configuration validation passed, and Android JavaScript bundle export passed.
- The release checklist is maintained in `docs/RELEASE_CHECKLIST.md` and distinguishes automated validation from real-account, provider-key, payment-provider, and physical-device requirements.


## Order history and account privacy follow-up (2026-12-15)

- Fixed a customer-flow gap: the Orders tab now loads the signed-in user's saved orders from `GET /api/orders` when opened, rather than showing only orders submitted during the current app session.
- On sign-out, the app clears in-memory order, booking, admin, basket, checkout-address, contact, and booking-form data so personal details are not left on a shared device for the next account.
- Mobile validation run [49428078199](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49428078199) completed successfully after the order-history and sign-out changes. All 6 mobile unit tests, Expo compatibility/configuration checks, and Android JavaScript bundle export passed.
- Worker deployment run [49428196609](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49428196609) completed successfully. All 16 Worker tests passed, syntax validation passed, deployment passed, and live Worker/database readiness smoke tests passed. The added test verifies that the admin email allowlist is case-insensitive.


## Live Neon configuration and data check (2026-12-15)

- Confirmed the `bloomspace-db` Neon project and `neondb` production branch are present; PostgreSQL 18 in Singapore.
- Neon Auth is enabled with email/password sign-up and sign-in enabled. Email verification is currently not required, and the shared Neon email sender is configured. The production Cloudflare Worker HTTPS origin is now in the Neon Auth trusted-domain allowlist; native sign-up/sign-in still needs a real account/device test.
- Read-only aggregate query confirmed the production schema tables are present: 8 seeded flower records, 0 orders, 0 order items, 0 service bookings, and 0 rate-limit rows at the time of this check. Empty transaction tables are expected before customer test submissions.


## Order catalogue integrity and duplicate-fetch cleanup (2026-12-15)

- Removed a duplicate Orders-tab data-loading effect. The existing loader now also clears customer and admin data when no user is signed in.
- The Worker now checks every submitted flower ID against the active database catalogue before creating an order. It stores the canonical flower name, scientific name, and image URL from Neon rather than trusting client-supplied product details; unavailable and duplicate flower IDs are rejected.
- Mobile validation after the duplicate-fetch cleanup: [GitHub Actions run 49428960974](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49428960974) — success.
- Latest Worker deployment: [GitHub Actions run 49429227453](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49429227453) — success, 19/19 tests, deployment, health, and database readiness passed.


## Native Neon Auth proxy integration (2026-12-15)

- Added a Cloudflare Worker proxy for Better Auth mobile routes. The Worker forwards `/api/auth/*` to the configured Neon Auth base URL, supplies the trusted HTTPS Worker origin, forwards session cookies, and disables response caching. Existing `/api/auth/session` remains the backend's protected-session verification endpoint; legacy register/login/me routes remain separate.
- Updated the Expo auth client to use the Worker `/api/auth` path and removed the direct Neon Auth URL from the mobile environment example. The production Worker URL was added to the Neon Auth trusted-domain allowlist.
- Worker deployment [run 49429668962](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49429668962) completed successfully: 21/21 tests, syntax check, deployment, live health, and database readiness passed.
- Mobile validation [run 49429637224](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49429637224) completed successfully: 6/6 unit tests, Expo dependency/configuration checks, and Android JS bundle export passed.
- **Still requires a real sign-up/sign-in/session/logout test on a device.** The automated proxy tests use mocked upstream responses; they do not prove a live Neon Auth account flow.


## Live Neon Auth proxy smoke test and Worker configuration (2026-12-15)

- The first live proxy smoke test exposed a missing `NEON_AUTH_BASE_URL` Worker variable (HTTP 503). Added the public Neon Auth base URL to `cloudflare-worker/wrangler.jsonc` under `vars`, so the normal GitHub deployment now provisions it consistently. No private credentials were added to the repository.
- Added a deployment smoke test that calls the real Worker `/api/auth/get-session` endpoint without a cookie and requires HTTP 200 from Neon Auth. This verifies the deployed Worker-to-Neon Auth route and trusted-origin configuration, without creating a customer account.
- Latest deployment [run 49430166844](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430166844) passed: 21/21 Worker tests, deploy, Worker health, Neon database readiness, and live unauthenticated Neon Auth proxy smoke test.
- Latest mobile bundle validation [run 49430019886](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430019886) passed, including Android JS bundle export.
- Still outstanding: a real user's email/password sign-up, sign-in, secure session restore, sign-out, and protected order/booking flows on an Android device.

- Expo app configuration now explicitly declares the existing account owner `nilsha`. The existing EAS project UUID is not present in the tracked app config; a fresh cloud build still requires the existing `@nilsha/bloomspace` project link in the build environment. Mobile CI after this config change passed: [run 49430383430](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430383430).

## Browser build validation (2026-12-15)

- Added a web bundle export to mobile CI so the shared Expo app's browser build (including the admin view for allowlisted users) is checked alongside Android. Latest run [49430616658](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430616658) passed Android and web exports, unit tests, Expo dependency compatibility, and Expo configuration validation.


## Neon Auth POST sign-in proxy coverage (2026-12-15)

- Added a test for POST `/api/auth/sign-in/email` verifying JSON body forwarding, trusted Worker origin, and session `Set-Cookie` passthrough. The test caught a streaming RequestInit issue; the Worker proxy now sets `duplex: "half"` for body-bearing methods.
- Latest Worker deployment [run 49430963528](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430963528) succeeded: 22/22 Worker tests, syntax, deploy, health, database readiness, and live Neon Auth proxy smoke test all passed.


## Session restoration UX fix (2026-12-15)

- Fixed the startup authentication flash: the sign-in modal no longer appears immediately while the app is checking a saved Neon Auth session.
- The app now waits for session restoration; a returning signed-in user proceeds without briefly seeing the sign-in modal, while a user without a session is shown the sign-in screen after the check.
- Mobile validation run [49432358216](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49432358216) completed successfully. Unit tests, Expo dependency compatibility, Expo configuration validation, Android bundle export, and web bundle export all passed.
- This is a startup UX fix validated by CI; real Neon Auth account/session behavior still requires physical-device testing.


## Flower identification readiness checks (2026-12-15)

- Added Worker tests confirming photo identification requires a valid Neon Auth session and returns a clear HTTP 503 response when `PLANTNET_API_KEY` is not configured.
- Worker deployment run [30](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49435089967) completed successfully. Unit tests, JavaScript syntax validation, deployment, and live health/database/Neon Auth smoke checks passed.
- Added a setup guide for the Pl@ntNet Free plan and private Cloudflare Worker secret. The provider currently advertises 500 identifications/day without a credit card; confirm current terms before production use.
- Actual photo recognition remains pending until the private API key is added and tested with a real signed-in device.


## Neon Auth configuration re-check (2026-12-15)

- Read the live Neon Auth configuration for the `bloomspace-db` production branch.
- Email/password sign-up and sign-in are enabled; sign-up is allowed; email verification is not required by the current configuration.
- The production Cloudflare Worker origin `https://bloomspace-api.nilshamunasinghe.workers.dev` is present in the Neon Auth trusted-origin list.
- This confirms provider-side configuration only. It does not prove that a real mobile registration, login, session restoration, sign-out, order, or booking has been completed on a physical device.
