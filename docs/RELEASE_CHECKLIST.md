# BloomSpace Release Checklist

Last updated: 2026-12-15

This checklist separates automated checks from steps that require a real account, a private provider key, or a physical Android device.

## Implemented in the repository

- [x] Expo React Native customer app and botanical light/dark theme.
- [x] Neon Managed Auth email/password client, secure Expo session storage, session restoration, and sign-out flow; native auth requests are routed through a trusted-origin Cloudflare Worker proxy.
- [x] Cloudflare Worker API with Neon Auth session verification and Neon PostgreSQL through Hyperdrive.
- [x] Flower catalogue, categories, search, favourites, flower details, and care guidance.
- [x] Weather lookup and weather-aware care guidance.
- [x] Local care reminders using Expo Notifications.
- [x] Camera/gallery flower-photo selection and Pl@ntNet API integration code.
- [x] Basket, order-request submission, customer order history (loaded from the API when the Orders tab opens), and admin order status management.
- [x] Floral-service enquiries for bouquets, birthdays, graduations, weddings, wreaths, flower packages, party backdrops, hotel flowers, and other events.
- [x] Admin flower catalogue and service-booking management with server-side email allowlist authorization.
- [x] Server-side validation for order and booking requests, including active-catalogue verification and canonical order item details; CORS restrictions, rate limiting for flower identification, and bounded JSON request bodies.
- [x] GitHub Actions for mobile validation and Cloudflare Worker tests/deployment.
- [x] Sign-out clears in-memory customer order/booking data, admin data, basket, checkout contact/address, and booking form details. Orders use a single tab loader to avoid duplicate requests.

## Automated checks completed

- [x] Mobile unit tests: 6 tests passing (phone, dates, email, password, display name, guest count).
- [x] Expo dependency compatibility check.
- [x] Expo public configuration validation.
- [x] Android JavaScript bundle export.
- [x] Web application bundle export.
- [x] Startup session restoration UX fix validated in mobile CI (run [100](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49432358216)).
- [x] Web application bundle export (same Expo app can be used for the browser-based admin view).
- [x] Worker unit tests: 22 tests passing.
- [x] Worker JavaScript syntax check.
- [x] Cloudflare Worker deployment.
- [x] Live Worker health endpoint.
- [x] Live Neon/Hyperdrive database readiness endpoint.

A successful JavaScript bundle export is not an installable APK. A successful database readiness endpoint verifies connectivity, not every authenticated business workflow.

## Required before public release

Follow [DEVICE_TEST_GUIDE.md](DEVICE_TEST_GUIDE.md) when carrying out the real Android account, session, customer, admin, and device-feature checks below.

- [x] Confirm the deployed Worker can reach the live Neon Auth `/get-session` endpoint through the trusted-origin proxy without a session (HTTP 200 in deployment smoke test).
- [ ] Sign up a real test account through the new Worker-to-Neon Auth proxy and verify it appears in Neon Auth.
- [ ] Sign in, close/reopen the app, confirm session restoration, then sign out on a real device (automated source/build checks pass; real account/device flow still needs testing).
- [ ] Confirm a signed-in customer can load the flower catalogue.
- [ ] Submit a test order and confirm it appears in the customer's Orders screen after leaving/reopening the tab and in the admin Orders screen.
- [ ] Submit a test floral-service booking and confirm customer/admin views and status updates.
- [ ] Confirm a non-admin account receives no admin access; confirm the intended admin email is in the Cloudflare BLOOMSPACE_ADMIN_EMAILS variable.
- [ ] Add a valid private PLANTNET_API_KEY to Cloudflare Worker secrets and test identification with a real flower photo.
- [ ] Build a fresh Android preview APK with EAS and install it on a physical Android phone.
- [ ] Test camera/gallery permissions, notifications, weather lookup, navigation, theme persistence, and error/offline states on a device.
- [ ] Complete and publish the privacy notice draft in `docs/PRIVACY_POLICY_DRAFT.md` with the real business name, contact email, and address; review provider/data-handling details before publication.
- [ ] Complete `docs/TERMS_OF_USE_DRAFT.md` with real business details and add the final cancellation, refund, delivery, and complaint policies.
- [ ] Review app icon, splash screen, support contact, and store listing assets before distribution.

## Payment and service limitations

- Checkout currently creates an order request and stores a payment preference (Cash on delivery or Bank transfer). It does not charge a card, transfer funds, or verify a bank payment.
- Adding online card payments requires choosing a payment provider, completing merchant onboarding, and storing private provider credentials server-side. Do not add payment credentials to the mobile app or GitHub.
- Floral-service bookings are enquiries. Availability, quotations, and final confirmation are handled by the business.
- Flower catalogue images are currently HTTPS image URLs. Customer-uploaded image storage is not implemented; flower identification sends the selected image to Pl@ntNet through the Worker.

## Private configuration

Keep these values in the relevant service settings, not in committed source files:

- Cloudflare Worker: NEON_AUTH_BASE_URL, BLOOMSPACE_ADMIN_EMAILS, and PLANTNET_API_KEY when identification is enabled.
- GitHub Actions: CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID.
- Expo EAS: use the owner's Expo login/project connection for cloud builds. Do not commit Expo access tokens.

## Local commands

From the mobile/ directory:

```bash
npm install
npm test
npx expo install --check
npx expo config --type public
npx expo export --platform android
npm run build:android:preview
```

From the cloudflare-worker/ directory:

```bash
npm install
npm test
node --check src/index.js
```


## Latest verification links

- Mobile build/validation after order-history and sign-out privacy changes: [GitHub Actions run 49428078199](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49428078199) — success.
- Worker deployment after admin allowlist test addition: [GitHub Actions run 49428196609](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49428196609) — success, 16/16 tests, live health and database readiness passed.
- Live Neon row-count snapshot: 8 flowers; 0 orders; 0 order items; 0 service bookings; 0 rate-limit rows. This is a point-in-time snapshot, not a permanent expected count.


- Latest mobile validation after order-loader cleanup: [GitHub Actions run 49428960974](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49428960974) — success.
- Latest Worker deployment after catalogue-integrity checks: [GitHub Actions run 49429227453](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49429227453) — success, 19/19 tests, live health and database readiness passed.

- Privacy and terms drafts prepared for review: [`PRIVACY_POLICY_DRAFT.md`](PRIVACY_POLICY_DRAFT.md) and [`TERMS_OF_USE_DRAFT.md`](TERMS_OF_USE_DRAFT.md). They are not final legal documents until the business details and policies are confirmed.

- Native auth proxy deployment: [GitHub Actions run 49429668962](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49429668962) — success, 21/21 tests, health and DB readiness passed.
- Mobile auth-client bundle validation: [GitHub Actions run 49429637224](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49429637224) — success, Android JavaScript bundle exported.

- Latest Worker deployment with live Neon Auth proxy smoke test: [GitHub Actions run 49430166844](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430166844) — success, 21/21 tests; Worker health, Neon database readiness, and unauthenticated Neon Auth proxy check passed.
- Latest mobile bundle validation: [GitHub Actions run 49430019886](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430019886) — success.

- Expo account owner `nilsha` is now explicitly set in `mobile/app.json`; the existing project link must be present in the build environment before EAS can create a fresh APK.
- Latest mobile validation after the Expo owner configuration: [GitHub Actions run 49430383430](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430383430) — success, Android JS bundle export passed.

- Latest mobile validation including both Android and web bundle exports: [GitHub Actions run 49430616658](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430616658) — both exports passed.

- Latest Worker deployment with sign-in POST proxy coverage: [GitHub Actions run 49430963528](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430963528) — success, 22/22 tests, live Neon Auth proxy smoke test passed.


## Latest validation status (2026-12-15)

- Mobile CI run [100](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49432358216): **success** for commit `bf24b4c`; mobile tests, Expo dependency check, Expo config validation, Android bundle export, and web bundle export passed.
- Worker deployment run [29](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430963528): **success**; 22 Worker tests, syntax validation, deployment, live health check, database readiness, and unauthenticated Neon Auth proxy smoke test passed.
- Documentation-only audit update: commit `9e7aefb`.
- These automated checks do not replace real Neon Auth registration/login, authenticated order/booking workflows, Pl@ntNet key configuration, a fresh EAS APK build, or physical-device testing. Those remain release blockers and are intentionally not marked complete.


## Flower identification update (2026-12-15)

- [x] Worker tests cover authentication enforcement for `POST /api/identify`.
- [x] Worker test covers the clear missing-`PLANTNET_API_KEY` configuration response.
- [x] Worker deployment run [30](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49435089967) succeeded, including 22+ Worker tests and live smoke checks.
- [x] Added instructions for obtaining the Pl@ntNet private key and storing it as a Cloudflare Worker secret.
- [ ] Add the private `PLANTNET_API_KEY` to Cloudflare and verify a real photo identification request.
- [ ] Complete a fresh EAS Android APK build and physical-device end-to-end testing.

## Latest CI follow-up (2026-12-15)

- [x] Mobile validation run [100](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49432358216) passed after the Neon Auth client URL correction. Android and web bundle exports both passed.
- [x] Worker deployment run [31](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49435163106) passed after the Neon Auth proxy request-body test fix. Worker unit tests, syntax check, deployment, health, database readiness, and Neon Auth proxy smoke checks passed.
- [x] Earlier failures in Worker runs [25](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430049839) and [28](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49430848245), and mobile runs [93](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49429611905) and [94](https://github.com/nilsha-munasinghe/BloomSpace/actions/runs/49429617344), were followed by successful fixes and later passing runs. The historical failed runs remain visible in GitHub Actions; the latest successful runs are the release verification references.
- [ ] Real-device and account-based checks listed above are still required; CI success does not prove a real user can complete every workflow.

## Neon production configuration re-check (2026-12-15)

- [x] Confirmed the `bloomspace-db` Neon project and its `production` branch are present and ready (PostgreSQL 18, Singapore region).
- [x] Confirmed Neon Managed Better Auth is enabled on the production branch.
- [x] Confirmed email/password sign-up and sign-in are enabled.
- [x] Confirmed the Cloudflare Worker HTTPS origin is present in Neon Auth trusted origins.
- [x] Confirmed the expected BloomSpace public database tables exist: `bloomspace_flowers`, `bloomspace_orders`, `bloomspace_order_items`, `bloomspace_service_bookings`, and `api_rate_limits`.
- [ ] A successful configuration read is not a real user registration/login test. Complete the account/device checks above before release.
- [ ] Cloudflare private Worker secrets cannot be read back or safely provisioned through the available repository connection. Verify `NEON_AUTH_BASE_URL` and `PLANTNET_API_KEY` in Cloudflare Worker settings; never commit or paste their values into GitHub.
- [ ] A fresh EAS APK build still needs the Expo project link and an authenticated Expo build session. No Expo build connection is available in this workspace, so no new APK is claimed.
