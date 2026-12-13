# BloomSpace Project Audit

Last reviewed: 2026-12-13

## Existing application

- Expo / React Native customer application in `mobile/`.
- Neon Managed Auth email/password client is configured in `mobile/src/lib/auth-client.js`.
- Sign-in and sign-up UI are in `mobile/App.js`; the sign-in modal is the initial screen.
- Flower catalogue, categories, search, flower details, favourites, camera/gallery selection, weather care guidance, and care reminders are present in the mobile app.
- Flower identification calls `POST /api/identify` and requires a configured Pl@ntNet API key on the server.
- Cart, checkout, and order-request screens are present. At this audit, cart and order data are held in React state and are not persisted to the backend.
- Payment choices are preferences only. The app does not collect or process payments.
- Admin dashboard is not implemented.
- Dark mode is not implemented.

## Backend and data findings

- `cloudflare-worker/` contains a Worker API with health/readiness, legacy JWT register/login/me, and flower-identification routes.
- The Worker expects a Hyperdrive binding and database schema for its legacy JWT account and rate-limit code.
- `backend/` contains a separate Express API and a second legacy JWT authentication implementation.
- The mobile app uses Neon Managed Auth, not either legacy JWT login route.
- Keeping both legacy authentication implementations alongside Neon Auth creates unnecessary duplication. The target design should use Neon Managed Auth for customer identity and one server-side API path for protected application data.
- The repository README describes `admin/` as planned, which matches the current tree: no admin application exists.

## Implementation plan

1. Stabilize the mobile app and Neon Auth session flow.
2. Choose and document one backend API path; remove or clearly retire duplicate legacy authentication only after dependencies are checked.
3. Design database tables for customer profiles, products, bouquets/services, orders, order items, and order status history. Link customer records to verified Neon Auth user IDs.
4. Implement authenticated order and catalogue APIs with server-side authorization and validation.
5. Connect mobile cart and orders to the API with loading, empty, success, and error states.
6. Build an admin dashboard with role-based access and order/product/service management.
7. Add payment integration only after a supported provider and merchant account are available. Until then, keep payment methods as non-payment preferences.
8. Complete testing, setup documentation, and deployment checks.

## Important configuration rules

- Never commit `.env`, database connection strings, JWT secrets, or Pl@ntNet API keys.
- The Expo app may contain only public client configuration. Database credentials and third-party private API keys must remain server-side.
- A feature is considered complete only after its end-to-end flow has been tested; a visible screen alone is not proof of a working backend feature.
