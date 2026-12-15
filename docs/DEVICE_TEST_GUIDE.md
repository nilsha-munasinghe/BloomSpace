# BloomSpace Real-Device Test Guide

Use this guide after installing a fresh Android preview APK. These checks complement GitHub Actions: automated tests validate code paths, while this guide checks the real Neon Auth account, Android permissions, and customer/admin workflows.

## Before testing

- Install the latest preview APK built from the current `main` branch.
- Use a stable internet connection.
- Create a dedicated test customer account. Do not use a real customer's personal details.
- Confirm the Cloudflare Worker has its private `NEON_AUTH_BASE_URL` and the intended admin email is configured in `BLOOMSPACE_ADMIN_EMAILS`.
- Keep passwords, API keys, session cookies, and database credentials private. Never add them to screenshots or GitHub issues.
- If testing flower identification, configure the private `PLANTNET_API_KEY` Worker secret first.

## 1. Account and session

- [ ] Open BloomSpace and create a test account with a valid name, email, and password.
- [ ] Confirm the app displays the signed-in customer profile.
- [ ] Close the app completely and reopen it.
- [ ] Confirm the existing session is restored without signing in again.
- [ ] Sign out from Profile.
- [ ] Confirm the app returns to the sign-in screen and customer-specific order/booking data is cleared.
- [ ] Sign in again with the same test account.
- [ ] Try an incorrect password and confirm a helpful error appears without crashing.

Expected result: registration, sign-in, session restoration, and sign-out all work through the Worker-to-Neon Auth proxy.

## 2. Flower catalogue and favourites

- [ ] Open the flower catalogue and wait for the server catalogue to load.
- [ ] Search by a common name and a scientific name.
- [ ] Switch between Indoor, Outdoor, and Tropical categories.
- [ ] Open a flower detail and review its care information.
- [ ] Add a flower to favourites, leave the screen, and return.
- [ ] Confirm the favourite remains selected.

Expected result: catalogue data loads for a signed-in user, search and categories filter correctly, and local favourites persist.

## 3. Basket and order request

- [ ] Add one or more flowers to the basket.
- [ ] Increase and decrease quantities; confirm quantities cannot exceed the app limit.
- [ ] Open checkout and enter test delivery details.
- [ ] Choose one of the supported payment preferences: Cash on delivery or Bank transfer.
- [ ] Submit one clearly labelled test order.
- [ ] Open Orders and confirm the new order appears.
- [ ] Leave Orders and return; confirm the order is still present.

Expected result: the order is stored in Neon and shown in the customer's order history. Checkout is an order request only; it does not charge a card or verify a bank transfer.

## 4. Floral-service booking

- [ ] Submit a test request for a future date with a valid service type, venue, phone number, and guest count.
- [ ] Confirm the request appears in the customer's bookings.
- [ ] Try an impossible date and an invalid guest count; confirm validation blocks submission.
- [ ] Confirm the request status is shown as received/pending.

Expected result: the request is stored and visible. Availability, quotation, and final confirmation are handled manually by the business.

## 5. Admin access and actions

- [ ] Sign in using the intended admin account whose email is in the Cloudflare `BLOOMSPACE_ADMIN_EMAILS` allowlist.
- [ ] Open Admin and confirm the flower catalogue, orders, and service bookings load.
- [ ] Update a test order status and confirm the change is saved.
- [ ] Update a test booking status and confirm the change is saved.
- [ ] Sign out and sign in with a normal customer account.
- [ ] Confirm the normal customer account cannot open admin data or perform admin actions.

Expected result: admin authorization is enforced by the Worker, not just by hiding the Admin screen in the app.

## 6. Device features

- [ ] Change the app theme and restart the app; confirm the selected theme persists.
- [ ] Open the camera flow and confirm Android asks for camera permission.
- [ ] Open the gallery flow and confirm photo access works.
- [ ] Create a care reminder and confirm Android notification permission and scheduled reminder behaviour.
- [ ] Load weather information and verify the displayed city and conditions.
- [ ] Test navigation between Home, Explore, Services, Orders, Favorites, and Profile.
- [ ] Briefly test with the network disconnected; confirm the app shows a useful error and remains usable.

If identification is not configured, the app should show a clear service-not-configured error. Do not treat that as a successful identification test.

## 7. Cleanup after testing

- [ ] Remove or clearly label test orders and bookings using the admin workflow where appropriate.
- [ ] Sign out of the test account.
- [ ] Do not publish screenshots containing customer email addresses, phone numbers, delivery addresses, or session information.
- [ ] Record any reproducible issue with the screen name, steps, expected result, and actual result. Redact personal data and secrets.

## Release sign-off

Do not mark BloomSpace ready for public release until the real account/session flow, customer order and booking workflows, admin authorization, and physical-device checks have been completed successfully. Automated GitHub Actions success alone is not a substitute for these checks.
