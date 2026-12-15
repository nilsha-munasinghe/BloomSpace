# BloomSpace

BloomSpace is a flower discovery, shopping-request, and floral-service booking app for ornamental flowers and decorations.

## Project structure

- `mobile/` — React Native application built with Expo.
  - `mobile/src/components/` — reusable interface components such as bottom navigation.
  - `mobile/src/navigation/` — central navigation item configuration.
  - `mobile/src/theme/` — shared design tokens (colour, spacing, and corner-radius values).
  - `mobile/src/lib/` — authentication and API client helpers.
- `cloudflare-worker/` — Cloudflare Worker API.
- `cloudflare-worker/migrations/` — PostgreSQL schema migrations for orders, flowers, floral-service bookings, and API rate limits.
- `docs/` — project notes and audit documentation.
- `backend/` — legacy Express API retained for reference; the mobile app is configured for the Cloudflare Worker API.

## Mobile app features

- Neon Managed Auth email/password sign-up, sign-in, session restore, and sign-out.
- Flower catalogue with categories, search, and care details.
- Favourites and recent flower-identification history stored on the device.
- Camera/gallery photo selection for flower identification.
- Weather lookup and weather-based plant-care guidance using Open-Meteo.
- Local plant-care reminders using Expo Notifications.
- Shopping basket and order-request submission.
- Floral-service booking requests for bouquets, birthdays, graduations, weddings, wreaths, flower packages, party backdrops, hotel flowers, and other events.
- Admin tools for managing flower catalogue entries, orders, and service bookings when the signed-in email is included in the server-side admin allowlist.

## Mobile architecture and design system

The mobile app keeps its existing flower-shop features while gradually moving shared UI and configuration into focused folders. The bottom navigation is a reusable component, and its labels/icons are defined centrally so navigation can be updated without editing the screen layout. Shared design tokens are provided for consistent colours, spacing, and rounded corners across future screens.

The visual direction uses a soft botanical palette with warm neutral surfaces, muted rose accents, readable screen headings, and consistent rounded cards. The TaskNova reference is used for interaction clarity and project organisation; BloomSpace retains its own floral identity and business workflows.

## Backend and database

The mobile app uses the Cloudflare Worker at:

`https://bloomspace-api.nilshamunasinghe.workers.dev`

The Worker connects to Neon PostgreSQL through the Cloudflare Hyperdrive binding.

Database tables expected by the current Worker are:

- `bloomspace_flowers`
- `bloomspace_orders`
- `bloomspace_order_items`
- `bloomspace_service_bookings`
- `api_rate_limits`

These tables have been verified in the configured Neon database. The flower catalogue currently contains eight seed entries.

### Cloudflare Worker configuration

The Worker requires the Hyperdrive binding `HYPERDRIVE`. Configure the following values in the Cloudflare Worker environment as applicable:

- `NEON_AUTH_BASE_URL` — Neon Managed Auth base URL used by the Worker to verify sessions.
- `BLOOMSPACE_ADMIN_EMAILS` — comma-separated allowlist of admin email addresses.
- `PLANTNET_API_KEY` — private Pl@ntNet key; without it, flower identification returns a not-configured response.

The Worker uses the `api_rate_limits` table to limit repeated flower-identification requests by client IP.

Keep private keys and database credentials in Cloudflare secrets or bindings. Never put them in the mobile app or commit them to GitHub.

### GitHub Actions deployment

The workflow at `.github/workflows/deploy-cloudflare-worker.yml` deploys the Worker when relevant files change on `main`. It requires these GitHub repository Actions secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

The workflow runs the Worker unit tests, checks JavaScript syntax, deploys with Wrangler, and smoke-tests the live API health and Neon database readiness endpoints.

### Automated validation

GitHub Actions runs the mobile validation workflow when files under `mobile/` change. It installs dependencies, runs the mobile validation tests, checks Expo dependency compatibility, validates the Expo configuration, and exports the Android JavaScript bundle.

The mobile validation tests cover phone numbers, event dates, email addresses, password length, display names, and floral-service guest counts. The Worker test suite covers health and routing, CORS restrictions, Neon session verification, authentication and admin allowlist requirements (including case-insensitive email matching), malformed/oversized JSON, order/booking validation, order-item verification against the active flower catalogue, and flower-identification authentication/configuration guardrails.

Run the tests locally from each project folder:

```bash
# Mobile tests
cd mobile
npm test

# Worker tests
cd ../cloudflare-worker
npm install
npm test
```

A successful Android JavaScript bundle export is a code/build validation check, not a substitute for an EAS APK build or real-device testing.

## Mobile app setup

1. Install Node.js LTS.
2. Clone this repository.
3. Open the `mobile/` folder in a terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start Expo:

   ```bash
   npx expo start
   ```

The public service URLs are set as safe defaults in the app. An optional `mobile/.env` can override them using the names in `mobile/.env.example`:

- `EXPO_PUBLIC_API_URL`

These are public client configuration values, not secrets.


### Mobile design system

- Main screens are separated under `mobile/src/screens/`, while shared UI components live under `mobile/src/components/`.
- Shared design tokens are in `mobile/src/theme/tokens.js`.
- The Profile screen includes a working light/dark botanical theme switch. The selected theme is saved locally with AsyncStorage and restored on the next app launch.
- Shared screen styles, Profile, Services, Orders, Admin, the status bar, and bottom navigation respond to the selected theme. Light mode remains the default for first-time installs.

### Android APK build with Expo EAS

The repository includes an internal Android APK profile named `preview`. A one-time Expo account login and EAS project link are required before the first cloud build.

From a terminal:

```bash
cd mobile
npm install
npx eas-cli login
npx eas-cli build:configure
npm run build:android:preview
```

- The `preview` profile produces an installable Android APK for testing.
- Use `npm run build:android:production` only when preparing the production Android App Bundle for store distribution.
- During `build:configure`, EAS may ask to create or link the Expo project and add its project ID to the app configuration. Keep that generated project ID in `mobile/app.json` under `expo.extra.eas.projectId`.
- Do not commit Expo access tokens or other credentials. If using CI later, store the Expo token as a protected GitHub Actions secret named `EXPO_TOKEN`.
- A successful JavaScript export in GitHub Actions is not an APK. The APK exists only after the EAS cloud build finishes successfully.

See [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md) for the implementation inventory and release requirements. Use [docs/DEVICE_TEST_GUIDE.md](docs/DEVICE_TEST_GUIDE.md) to run the real Android account, order, booking, admin, and device-feature checks.

## Known limitations before release

- Checkout currently submits an order request. It does not charge a card or process an online payment. Final pricing and payment are confirmed by the business.
- Floral-service forms submit booking requests; they do not automatically confirm availability or calculate quotations.
- Flower identification requires a valid private `PLANTNET_API_KEY` configured on the Worker. See [the Pl@ntNet setup guide](cloudflare-worker/README.md#configure-flower-photo-identification-free-plan); the provider currently lists a free no-card tier with 500 identifications per day.
- Android/iOS store builds still require the one-time Expo EAS project setup and a successful device build/test.
- Live login, order submission, booking submission, admin actions, and the mobile UI still need end-to-end testing on a device or emulator before release.
