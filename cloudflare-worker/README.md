# BloomSpace Cloudflare API

This Worker is the free-tier deployment target for the BloomSpace mobile API. It keeps the existing mobile API routes:

- `GET /api/health`
- `GET /api/ready`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/session` (validates the current Neon Managed Auth session cookie)
- `GET /api/orders` (lists the signed-in customer's order requests)
- `POST /api/orders` (saves a signed-in customer's order request)
- `GET /api/admin/access` (checks whether the signed-in user is an admin)
- `GET /api/admin/orders` (lists customer orders for admins)
- `GET /api/flowers` (lists active flowers for signed-in customers)
- `GET /api/admin/flowers` (lists all flowers for admins)
- `POST /api/admin/flowers` (adds a flower)
- `PUT /api/admin/flowers/:id` (updates a flower)
- `DELETE /api/admin/flowers/:id` (hides a flower without deleting old order records)
- `POST /api/admin/orders/status` (updates an order status for admins)
- `GET /api/auth/me` (legacy JWT route; transitional only)
- `POST /api/identify`

It connects to the existing Neon PostgreSQL database through Cloudflare Hyperdrive. Password hashing and verification use PostgreSQL's `pgcrypto` extension so expensive password work does not consume the Worker's small Free-plan CPU allowance.

## 1. Prepare the Neon database

The `users` table has already been created in the Neon project. Open the Neon SQL Editor and run the following setup SQL. The order migration is also available at `cloudflare-worker/migrations/0001_bloomspace_orders.sql`; run that file's contents in the Neon SQL Editor to create the order and order-item tables:

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS api_rate_limits (
  key_hash TEXT PRIMARY KEY,
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  request_count INTEGER NOT NULL DEFAULT 1
);
```

Then run the SQL in `migrations/0001_bloomspace_orders.sql` in the same Neon database. The Worker cannot save or list orders until this migration has been applied. Run `migrations/0002_bloomspace_catalogue.sql` as well to create the flower catalogue and add the eight flowers already displayed in the mobile app.

Running these statements is safe if the objects already exist.

## 2. Create a Cloudflare account

1. Open https://dash.cloudflare.com/sign-up and create a free account.
2. Stay on the Workers Free plan. Do not choose Workers Paid or add a payment method.
3. Open **Workers & Pages**.

Cloudflare's published Free limits currently include 100,000 Worker requests per day, 10 ms CPU time per request, and 100,000 Hyperdrive database queries per day. Usage limits can change; check Cloudflare's pricing page before deployment.

## 3. Create a Hyperdrive connection to Neon

1. In Cloudflare, open **Workers & Pages** and find **Hyperdrive** (it may be under **Storage & databases**).
2. Choose **Create configuration**.
3. Name it `bloomspace-neon`.
4. Choose PostgreSQL and enter the Neon connection string.
5. In Neon, use the **direct / unpooled** connection string for Hyperdrive, not the pooled connection string. Keep the connection string private.
6. Create the configuration and copy the Hyperdrive ID.

Do not paste the database connection string into GitHub, this README, or a chat. Cloudflare stores it in the Hyperdrive configuration.

## 4. Add the Hyperdrive binding

The repository's `cloudflare-worker/wrangler.jsonc` already contains the `HYPERDRIVE` binding. Keep its ID matched to the `bloomspace-db` Hyperdrive configuration in Cloudflare. If you recreate that Hyperdrive configuration, update the ID in `wrangler.jsonc`.

```jsonc
"hyperdrive": [
  {
    "binding": "HYPERDRIVE",
    "id": "YOUR_HYPERDRIVE_ID"
  }
]
```

Keep the binding inside the top-level JSON object. The ID is not the database password, but should still be treated as configuration information.

## 5. Deploy from GitHub

1. In Cloudflare, go to **Workers & Pages** and choose **Create application**.
2. Choose **Workers** and connect to Git.
3. Select `nilsha-munasinghe/BloomSpace` and the `main` branch.
4. Set the project root directory to `cloudflare-worker`.
5. Use `npm install` as the build command and `npm run deploy` as the deploy command if Cloudflare asks for them.
6. Deploy the Worker.

If the Git integration screen uses different wording, keep the project root set to `cloudflare-worker` so it reads this folder's `wrangler.jsonc`.

## 6. Add Worker variables and secrets

In the deployed Worker, open **Settings → Variables and Secrets**.

Add this variable (it is the public Neon Auth base URL, not a password):

- `NEON_AUTH_BASE_URL`: `https://ep-autumn-term-big1jbqm.neonauth.c-5.ap-southeast-1.aws.neon.tech/neondb/auth`

To enable the Admin dashboard, add this Worker variable:

- `BLOOMSPACE_ADMIN_EMAILS`: the exact email address used by the admin's Neon Auth account. For multiple admins, separate email addresses with commas.

Only email addresses listed in this server-side variable receive admin access. Do not add an admin toggle or role flag in the mobile app. If this variable is empty, no account receives admin access. After changing Worker variables, redeploy or restart the Worker as required by the Cloudflare dashboard.

The Worker uses this URL to call Neon Auth's `get-session` endpoint and validate the session cookie on `GET /api/auth/session`. The Expo app sends its securely stored session cookie to the Worker; the Worker asks Neon Auth to validate it.

Add this secret when photo identification is ready:

- `PLANTNET_API_KEY`: private Pl@ntNet API key.

The old `JWT_SECRET` is only used by the transitional legacy `/api/auth/register`, `/api/auth/login`, and `/api/auth/me` endpoints. The mobile app should use Neon Managed Auth instead. Do not create new accounts through the legacy endpoints; they are scheduled for removal after the mobile app has been connected to Neon JWTs.

Never put database connection strings, private API keys, or JWT secrets in the mobile app or commit them to GitHub.

## 7. Check the API

After deployment, open these URLs using the Worker URL shown by Cloudflare:

- `https://YOUR-WORKER.workers.dev/api/health` should return `{"status":"ok","service":"BloomSpace API"}`.
- `https://YOUR-WORKER.workers.dev/api/ready` should return `{"status":"ready","database":"connected"}` after Hyperdrive is connected.

Then set the deployed base URL in `mobile/.env`:

```env
EXPO_PUBLIC_API_URL=https://YOUR-WORKER.workers.dev
```

Restart Expo after changing the environment file.

## Notes

- The Worker validates the Neon Managed Auth session cookie through Neon Auth's `get-session` endpoint at `GET /api/auth/session`.
- The old Worker JWT login routes are transitional and must not be used for new mobile authentication.
- Photo identification remains unavailable until a Pl@ntNet API key is configured.
- The Free plan has daily usage limits. If a limit is reached, the affected requests may stop working until the quota resets.
- Order request, admin order management, and admin flower catalogue routes/screens are committed. Apply migrations `0001_bloomspace_orders.sql` and `0002_bloomspace_catalogue.sql` in Neon, configure `NEON_AUTH_BASE_URL`, set `BLOOMSPACE_ADMIN_EMAILS` to the admin account email, and deploy the Worker before using these features. Runtime testing is still pending.
- Admin flower management currently accepts an HTTPS image URL. Direct image uploads will need a later Object Storage integration.


## Floral service bookings

Apply `migrations/0003_bloomspace_service_bookings.sql` to the Neon database before using floral service booking requests.

- `POST /api/service-bookings`: signed-in customer submits a custom bouquet, birthday, graduation, wedding, wreath, flower package, party backdrop, hotel flowers, or other event request.
- `GET /api/service-bookings`: signed-in customer lists their own requests.
- `GET /api/admin/service-bookings`: admin lists all requests.
- `POST /api/admin/service-bookings/status`: admin updates a request status.

Requests are enquiries only. The app does not take payment or confirm event availability automatically.

