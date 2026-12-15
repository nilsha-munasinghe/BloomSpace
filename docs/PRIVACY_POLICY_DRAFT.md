# BloomSpace Privacy Notice

**Draft for review before publication**

Last reviewed: 15 December 2026

**Business/contact details must be completed before this notice is published.**

- Business name: [Add the legal or trading name]
- Contact email: [Add a monitored support email]
- Business address: [Add the business address, if applicable]

## 1. Information BloomSpace handles

BloomSpace is a flower discovery, order-request, and floral-service enquiry application. Depending on the features you use, it may handle:

- **Account details:** name and email address used for registration and sign-in. Password handling is provided by Neon Auth; BloomSpace does not store a readable password.
- **Order details:** selected flower IDs and quantities, delivery or collection preference, delivery address, contact phone number, payment preference, customer note, and order status.
- **Service enquiries:** service type, event date, venue, contact phone number, guest count, colour theme, customer note, and booking status.
- **App preferences:** theme, favourites, flower-identification history, and care reminders stored locally on your device.
- **Weather lookup:** the city or town you enter to request weather information. The app does not request precise device location for this feature.
- **Flower photos:** if flower identification is enabled, the photo you choose is sent through the BloomSpace API to Pl@ntNet for identification. The BloomSpace API code does not save the photo in the BloomSpace database.

Please do not include sensitive personal information in optional notes or uploaded photos.

## 2. Why information is used

Information is used to:
- create and secure your account;
- display your flower catalogue and account-specific order history;
- receive and manage order requests;
- respond to floral-service enquiries and discuss availability or quotations;
- provide flower-identification results when that service is configured;
- remember your local app preferences and care reminders; and
- protect the service against misuse and troubleshoot technical problems.

## 3. Service providers

BloomSpace uses third-party services to operate its features:

- **Neon Auth and Neon PostgreSQL** for account authentication and application records.
- **Cloudflare Workers and Hyperdrive** to run the BloomSpace API and connect it to the database.
- **Open-Meteo** geocoding and weather services when you request a city weather check.
- **Pl@ntNet** for flower identification when the private provider key is configured.
- **Unsplash-hosted image URLs** for some flower catalogue imagery.

Those providers process information under their own terms and privacy notices. Review their notices before using the relevant features.

## 4. Payments and orders

BloomSpace currently records an order request and your selected payment preference (cash on delivery or bank transfer). The app does not currently collect card details or process online card payments. A payment preference is not proof that a payment has been made.

An order is subject to the business confirming availability, final pricing, delivery or collection arrangements, and the next steps.

## 5. Storage and security

Account and transaction records are stored in the BloomSpace Neon database. Authentication sessions are managed by Neon Auth. Some preferences and reminders are stored locally on your device.

The project uses server-side access checks for customer and administrator routes, request validation, origin restrictions, and rate limiting for flower identification. No internet service can promise absolute security, so keep your device and account credentials secure.

## 6. Sharing

BloomSpace does not sell personal information. Information is shared with the service providers above only as needed to operate the features you request, secure the service, or comply with applicable legal requirements. Administrator access is restricted by a server-side email allowlist.

## 7. Retention and account requests

Order and service-enquiry records may be retained for customer service, business records, dispute handling, and legal obligations. Local preferences remain on your device until cleared by you or the app is uninstalled. Authentication records are managed by Neon Auth.

To ask about access, correction, or deletion of account information, contact the business using the contact details that must be added above. Requests may be subject to identity checks and applicable legal record-keeping requirements.

## 8. Children

BloomSpace is not designed to knowingly collect personal information from children without appropriate permission. A parent or guardian who believes a child has provided information should contact the business using the published support details.

## 9. Changes

This notice may be updated when BloomSpace features, providers, or legal requirements change. The latest version and review date should be published with the app.

## 10. Contact

Before release, replace the contact placeholders at the top of this notice with real business details and publish a stable public URL for this notice.
