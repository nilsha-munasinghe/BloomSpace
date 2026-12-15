// BloomSpace API Worker entry point.
import { Client } from "pg";
import { SignJWT, jwtVerify } from "jose";

const encoder = new TextEncoder();
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...headers,
    },
  });
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = (env.CORS_ALLOWED_ORIGINS || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!origin) return {};
  if (allowed.length > 0 && !allowed.includes(origin)) {
    return { "Vary": "Origin" };
  }

  return {
    "Access-Control-Allow-Origin": allowed.length > 0 ? origin : "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type, Cookie, expo-origin",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function respond(request, env, data, status = 200) {
  const headers = corsHeaders(request, env);
  if (request.headers.get("Origin") && !headers["Access-Control-Allow-Origin"]) {
    return json({ message: "This origin is not allowed by the BloomSpace API." }, 403, headers);
  }
  return json(data, status, headers);
}

async function withDatabase(env, callback) {
  if (!env.HYPERDRIVE?.connectionString) {
    throw new Error("DATABASE_NOT_CONFIGURED");
  }

  const client = new Client({
    connectionString: env.HYPERDRIVE.connectionString,
    connectionTimeoutMillis: 5000,
  });

  try {
    await client.connect();
    return await callback(client);
  } finally {
    await client.end().catch(() => {});
  }
}

async function isRateLimited(db, request, action, limit) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(`${action}:${ip}`));
  const keyHash = Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  const result = await db.query(
    `INSERT INTO api_rate_limits (key_hash, window_started_at, request_count)
     VALUES ($1, NOW(), 1)
     ON CONFLICT (key_hash) DO UPDATE SET
       window_started_at = CASE
         WHEN api_rate_limits.window_started_at <= NOW() - INTERVAL '15 minutes' THEN NOW()
         ELSE api_rate_limits.window_started_at
       END,
       request_count = CASE
         WHEN api_rate_limits.window_started_at <= NOW() - INTERVAL '15 minutes' THEN 1
         ELSE api_rate_limits.request_count + 1
       END
     RETURNING request_count`,
    [keyHash],
  );
  return Number(result.rows[0].request_count) > limit;
}

function publicUser(row) {
  return {
    id: String(row.id),
    fullName: row.full_name,
    email: row.email,
    createdAt: row.created_at,
  };
}

function validateAuthConfiguration(env) {
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 32) {
    throw new Error("AUTH_NOT_CONFIGURED");
  }
}

async function issueToken(userId, env) {
  const secret = encoder.encode(env.JWT_SECRET);
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime("7d")
    .setIssuer("bloomspace-api")
    .setAudience("bloomspace-mobile")
    .sign(secret);
}

async function authenticatedUser(request, env) {
  validateAuthConfiguration(env);
  const header = request.headers.get("Authorization") || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) return null;

  try {
    const { payload } = await jwtVerify(token, encoder.encode(env.JWT_SECRET), {
      algorithms: ["HS256"],
      issuer: "bloomspace-api",
      audience: "bloomspace-mobile",
    });
    return payload.sub ? { id: String(payload.sub) } : null;
  } catch {
    return null;
  }
}

// Ask Neon Managed Auth to validate the mobile session cookie.
async function neonAuthenticatedUser(request, env) {
  const baseUrl = env.NEON_AUTH_BASE_URL;
  if (!baseUrl) throw new Error("NEON_AUTH_NOT_CONFIGURED");

  const cookie = request.headers.get("Cookie") || request.headers.get("cookie");
  if (!cookie) return null;

  const sessionResponse = await fetch(baseUrl.replace(/\/$/, "") + "/get-session", {
    method: "GET",
    headers: { Cookie: cookie, Accept: "application/json" },
  });
  if (!sessionResponse.ok) return null;

  const sessionData = await sessionResponse.json();
  const user = sessionData?.user || sessionData?.data?.user;
  if (!user?.id) return null;

  return {
    id: String(user.id),
    email: typeof user.email === "string" ? user.email : null,
    name: typeof user.name === "string" ? user.name : null,
  };
}

// Proxy mobile Better Auth requests through the Worker so native clients
// use a trusted HTTPS origin without exposing Neon Auth configuration in the app.
async function proxyNeonAuth(request, env, path) {
  const baseUrl = env.NEON_AUTH_BASE_URL;
  if (!baseUrl) {
    return json({ message: "Neon Auth verification is not configured on the server." }, 503);
  }

  const authPath = path.slice("/api/auth".length) || "/";
  const upstreamUrl = new URL(
    baseUrl.replace(/\/$/, "") + authPath + new URL(request.url).search,
  );
  const headers = new Headers(request.headers);
  headers.set("Origin", new URL(request.url).origin);
  headers.delete("expo-origin");
  headers.delete("host");

  const method = request.method.toUpperCase();
  const upstreamRequest = new Request(upstreamUrl, {
    method,
    headers,
    body: method === "GET" || method === "HEAD" ? undefined : request.body,
    duplex: method === "GET" || method === "HEAD" ? undefined : "half",
    redirect: "manual",
  });
  const upstreamResponse = await fetch(upstreamRequest);
  const responseHeaders = new Headers(upstreamResponse.headers);
  const cors = corsHeaders(request, env);
  for (const [name, value] of Object.entries(cors)) {
    responseHeaders.set(name, value);
  }
  responseHeaders.set("Cache-Control", "no-store");

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers: responseHeaders,
  });
}

async function handleNeonSession(request, env) {
  const user = await neonAuthenticatedUser(request, env);
  if (!user) {
    return { data: { message: "A valid Neon Auth session is required." }, status: 401 };
  }
  return { data: { authenticated: true, user }, status: 200 };
}

export function canonicalizeOrderItems(items, flowers) {
  const catalogue = new Map(flowers.map((flower) => [flower.id, flower]));
  const seen = new Set();
  const canonicalItems = [];

  for (const item of items) {
    if (seen.has(item.id)) return null;
    seen.add(item.id);
    const flower = catalogue.get(item.id);
    if (!flower) return null;
    canonicalItems.push({
      id: flower.id,
      name: flower.name,
      scientificName: flower.scientific_name || "",
      image: flower.image_url || "",
      quantity: item.quantity,
    });
  }

  return canonicalItems;
}

const SERVICE_TYPES = ["Custom bouquet", "Birthday", "Graduation", "Wedding", "Wreath", "Flower package", "Party backdrop", "Hotel flowers", "Other event"];
const SERVICE_STATUSES = ["Request received", "Contacting customer", "Quote sent", "Confirmed", "Preparing", "Completed", "Cancelled"];

async function handleCreateServiceBooking(request, env) {
  const user = await neonAuthenticatedUser(request, env);
  if (!user) return { data: { message: "Please sign in before sending a booking request." }, status: 401 };

  const body = await readJson(request);
  const serviceType = typeof body.serviceType === "string" ? body.serviceType.trim() : "";
  const eventDate = typeof body.eventDate === "string" ? body.eventDate.trim() : "";
  const venue = typeof body.venue === "string" ? body.venue.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const colourTheme = typeof body.colourTheme === "string" ? body.colourTheme.trim().slice(0, 120) : "";
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 1500) : "";
  const guestCount = Number(body.guestCount || 1);
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(eventDate) ? new Date(eventDate + "T00:00:00Z") : null;

  if (!SERVICE_TYPES.includes(serviceType)) return { data: { message: "Please choose a valid floral service." }, status: 400 };
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== eventDate ||
      eventDate < new Date().toISOString().slice(0, 10)) {
    return { data: { message: "Please choose a valid future event date in YYYY-MM-DD format." }, status: 400 };
  }
  if (venue.length < 3 || venue.length > 1000) return { data: { message: "Please enter the event venue or delivery location." }, status: 400 };
  if (phone.length < 7 || phone.length > 40) return { data: { message: "Please enter a valid contact number." }, status: 400 };
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10000) return { data: { message: "Please enter a valid guest count." }, status: 400 };

  return withDatabase(env, async (db) => {
    const bookingNumber = "BF-" + Date.now().toString(36).toUpperCase() + "-" + crypto.randomUUID().slice(0, 6).toUpperCase();
    const result = await db.query(
      `INSERT INTO bloomspace_service_bookings
        (booking_number, user_id, service_type, event_date, venue, contact_phone, guest_count, colour_theme, customer_note)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING booking_number, service_type, event_date, venue, contact_phone, guest_count, colour_theme, customer_note, status, created_at`,
      [bookingNumber, user.id, serviceType, eventDate, venue, phone, guestCount, colourTheme, note],
    );
    return { data: { booking: serviceBookingFromRow(result.rows[0]) }, status: 201 };
  });
}

function serviceBookingFromRow(row) {
  return {
    id: row.booking_number,
    serviceType: row.service_type,
    eventDate: row.event_date,
    venue: row.venue,
    phone: row.contact_phone,
    guestCount: row.guest_count,
    colourTheme: row.colour_theme,
    note: row.customer_note,
    status: row.status,
    createdAt: row.created_at,
  };
}

async function handleListServiceBookings(request, env, admin = false) {
  const user = admin ? await getAdminUser(request, env) : { user: await neonAuthenticatedUser(request, env), status: 401, message: "Please sign in to view your bookings." };
  if (!user.user) return { data: { message: user.message || "Please sign in to continue." }, status: user.status };
  return withDatabase(env, async (db) => {
    const result = admin
      ? await db.query(`SELECT booking_number, service_type, event_date, venue, contact_phone, guest_count, colour_theme, customer_note, status, created_at FROM bloomspace_service_bookings ORDER BY created_at DESC LIMIT 200`)
      : await db.query(`SELECT booking_number, service_type, event_date, venue, contact_phone, guest_count, colour_theme, customer_note, status, created_at FROM bloomspace_service_bookings WHERE user_id=$1 ORDER BY created_at DESC LIMIT 100`, [user.user.id]);
    return { data: { bookings: result.rows.map(serviceBookingFromRow) }, status: 200 };
  });
}

async function handleAdminUpdateServiceBooking(request, env) {
  const access = await getAdminUser(request, env);
  if (!access.user) return { data: { message: access.message }, status: access.status };
  const body = await readJson(request);
  const bookingNumber = typeof body.bookingNumber === "string" ? body.bookingNumber.trim() : "";
  const status = typeof body.status === "string" ? body.status.trim() : "";
  if (!/^BF-[A-Z0-9-]{5,35}$/i.test(bookingNumber) || !SERVICE_STATUSES.includes(status)) {
    return { data: { message: "Please provide a valid booking number and status." }, status: 400 };
  }
  return withDatabase(env, async (db) => {
    const result = await db.query(
      "UPDATE bloomspace_service_bookings SET status=$1 WHERE booking_number=$2 RETURNING booking_number, status",
      [status, bookingNumber],
    );
    if (!result.rowCount) return { data: { message: "Booking not found." }, status: 404 };
    return { data: { booking: { id: result.rows[0].booking_number, status: result.rows[0].status } }, status: 200 };
  });
}

async function handleCreateOrder(request, env) {
  const user = await neonAuthenticatedUser(request, env);
  if (!user) {
    return { data: { message: "Please sign in before sending an order request." }, status: 401 };
  }

  const body = await readJson(request);
  const address = typeof body.address === "string" ? body.address.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 1000) : "";
  const paymentMethod = body.paymentMethod;
  const deliveryMethod = body.deliveryMethod;
  const items = body.items;

  if (address.length < 5 || address.length > 1000) {
    return { data: { message: "Please enter a valid delivery address." }, status: 400 };
  }
  if (phone.length < 7 || phone.length > 40) {
    return { data: { message: "Please enter a valid contact number." }, status: 400 };
  }
  if (!["Cash on delivery", "Bank transfer"].includes(paymentMethod)) {
    return { data: { message: "Please choose a supported payment preference." }, status: 400 };
  }
  if (!["Home delivery", "Arrange collection"].includes(deliveryMethod)) {
    return { data: { message: "Please choose a supported delivery method." }, status: 400 };
  }
  if (!Array.isArray(items) || items.length < 1 || items.length > 30) {
    return { data: { message: "Your basket must contain between 1 and 30 flower items." }, status: 400 };
  }

  const cleanItems = [];
  for (const item of items) {
    const id = typeof item.id === "string" ? item.id.trim() : "";
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const scientificName = typeof item.scientificName === "string" ? item.scientificName.trim() : "";
    const image = typeof item.image === "string" ? item.image.trim() : "";
    const quantity = Number(item.quantity);
    if (!/^[a-z0-9_-]{1,80}$/i.test(id) || !name || name.length > 160 ||
        scientificName.length > 160 || image.length > 2000 ||
        !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return { data: { message: "One of the flower items in your basket is invalid." }, status: 400 };
    }
    cleanItems.push({ id: id.toLowerCase(), name, scientificName, image, quantity });
  }

  return withDatabase(env, async (db) => {
    const catalogueResult = await db.query(
      `SELECT id, name, scientific_name, image_url
       FROM bloomspace_flowers
       WHERE is_active = TRUE AND id = ANY($1::text[])`,
      [cleanItems.map((item) => item.id)],
    );
    const canonicalItems = canonicalizeOrderItems(cleanItems, catalogueResult.rows);
    if (!canonicalItems) {
      return { data: { message: "Your basket contains a flower that is no longer available. Refresh the catalogue and try again." }, status: 400 };
    }

    await db.query("BEGIN");
    try {
      const orderNumber = "BS-" + Date.now().toString(36).toUpperCase() +
        "-" + crypto.randomUUID().slice(0, 6).toUpperCase();
      const inserted = await db.query(
        `INSERT INTO bloomspace_orders
          (order_number, user_id, delivery_address, contact_phone, customer_note, payment_preference, delivery_method)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id, order_number, status, created_at`,
        [orderNumber, user.id, address, phone, note, paymentMethod, deliveryMethod],
      );
      const order = inserted.rows[0];

      for (const item of canonicalItems) {
        await db.query(
          `INSERT INTO bloomspace_order_items
            (order_id, flower_id, flower_name, scientific_name, image_url, quantity)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [order.id, item.id, item.name, item.scientificName, item.image, item.quantity],
        );
      }
      await db.query("COMMIT");
      return {
        data: {
          order: {
            id: order.order_number,
            items: canonicalItems.map((item) => ({
              id: item.id, name: item.name, scientificName: item.scientificName,
              image: item.image, quantity: item.quantity,
            })),
            address, phone, note, paymentMethod, deliveryMethod,
            status: order.status, createdAt: order.created_at,
          },
        },
        status: 201,
      };
    } catch (error) {
      await db.query("ROLLBACK").catch(() => {});
      throw error;
    }
  });
}

async function handleListOrders(request, env) {
  const user = await neonAuthenticatedUser(request, env);
  if (!user) {
    return { data: { message: "Please sign in to view your orders." }, status: 401 };
  }

  return withDatabase(env, async (db) => {
    const ordersResult = await db.query(
      `SELECT id, order_number, delivery_address, contact_phone, customer_note,
              payment_preference, delivery_method, status, created_at
       FROM bloomspace_orders
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 100`,
      [user.id],
    );
    const orders = [];
    for (const row of ordersResult.rows) {
      const itemsResult = await db.query(
        `SELECT flower_id, flower_name, scientific_name, image_url, quantity
         FROM bloomspace_order_items WHERE order_id = $1 ORDER BY id ASC`,
        [row.id],
      );
      orders.push({
        id: row.order_number,
        items: itemsResult.rows.map((item) => ({
          id: item.flower_id, name: item.flower_name,
          scientificName: item.scientific_name, image: item.image_url,
          quantity: item.quantity,
        })),
        address: row.delivery_address,
        phone: row.contact_phone,
        note: row.customer_note,
        paymentMethod: row.payment_preference,
        deliveryMethod: row.delivery_method,
        status: row.status,
        createdAt: row.created_at,
      });
    }
    return { data: { orders }, status: 200 };
  });
}

const ADMIN_ORDER_STATUSES = [
  "Request received",
  "Confirmed",
  "Preparing",
  "Ready for collection",
  "Out for delivery",
  "Completed",
  "Cancelled",
];

async function getAdminUser(request, env) {
  const user = await neonAuthenticatedUser(request, env);
  if (!user) return { user: null, status: 401, message: "Please sign in to continue." };

  const allowedEmails = (env.BLOOMSPACE_ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  if (!user.email || !allowedEmails.includes(user.email.toLowerCase())) {
    return { user: null, status: 403, message: "Admin access is not enabled for this account." };
  }
  return { user, status: 200, message: "" };
}

function flowerFromRow(row) {
  return {
    id: row.id,
    name: row.name,
    subtitle: row.subtitle,
    category: row.category,
    scientificName: row.scientific_name,
    description: row.description,
    sunlight: row.sunlight,
    watering: row.watering,
    care: row.care,
    image: row.image_url,
    active: row.is_active,
  };
}

function validateFlowerInput(body) {
  const fields = {
    id: typeof body.id === "string" ? body.id.trim().toLowerCase() : "",
    name: typeof body.name === "string" ? body.name.trim() : "",
    subtitle: typeof body.subtitle === "string" ? body.subtitle.trim() : "",
    category: typeof body.category === "string" ? body.category.trim() : "",
    scientificName: typeof body.scientificName === "string" ? body.scientificName.trim() : "",
    description: typeof body.description === "string" ? body.description.trim() : "",
    sunlight: typeof body.sunlight === "string" ? body.sunlight.trim() : "",
    watering: typeof body.watering === "string" ? body.watering.trim() : "",
    care: typeof body.care === "string" ? body.care.trim() : "",
    image: typeof body.image === "string" ? body.image.trim() : "",
  };
  if (!/^[a-z0-9_-]{1,80}$/.test(fields.id) ||
      !fields.name || fields.name.length > 160 ||
      !["Indoor", "Outdoor", "Tropical"].includes(fields.category) ||
      fields.scientificName.length > 160 ||
      fields.subtitle.length > 180 ||
      fields.description.length > 3000 ||
      fields.sunlight.length > 500 ||
      fields.watering.length > 1000 ||
      fields.care.length > 1000 ||
      fields.image.length > 2000 ||
      (fields.image && !/^https:\/\//i.test(fields.image))) {
    return null;
  }
  return fields;
}

async function handleListFlowers(request, env) {
  const user = await neonAuthenticatedUser(request, env);
  if (!user) return { data: { message: "Please sign in to view the flower catalogue." }, status: 401 };
  return withDatabase(env, async (db) => {
    const result = await db.query(
      `SELECT id, name, subtitle, category, scientific_name, description,
              sunlight, watering, care, image_url, is_active
       FROM bloomspace_flowers WHERE is_active = TRUE ORDER BY name ASC`,
    );
    return { data: { flowers: result.rows.map(flowerFromRow) }, status: 200 };
  });
}

async function handleAdminListFlowers(request, env) {
  const access = await getAdminUser(request, env);
  if (!access.user) return { data: { message: access.message }, status: access.status };
  return withDatabase(env, async (db) => {
    const result = await db.query(
      `SELECT id, name, subtitle, category, scientific_name, description,
              sunlight, watering, care, image_url, is_active
       FROM bloomspace_flowers ORDER BY name ASC`,
    );
    return { data: { flowers: result.rows.map(flowerFromRow) }, status: 200 };
  });
}

async function handleAdminSaveFlower(request, env, flowerId = null) {
  const access = await getAdminUser(request, env);
  if (!access.user) return { data: { message: access.message }, status: access.status };
  const body = await readJson(request);
  const flower = validateFlowerInput({ ...body, id: flowerId || body.id });
  if (!flower) {
    return { data: { message: "Please check the flower details. Use a valid ID, name, category and HTTPS image URL." }, status: 400 };
  }
  return withDatabase(env, async (db) => {
    if (flowerId) {
      const result = await db.query(
        `UPDATE bloomspace_flowers SET name=$2, subtitle=$3, category=$4,
          scientific_name=$5, description=$6, sunlight=$7, watering=$8,
          care=$9, image_url=$10, is_active=TRUE, updated_at=NOW()
         WHERE id=$1 RETURNING id, name, subtitle, category, scientific_name,
          description, sunlight, watering, care, image_url, is_active`,
        [flowerId, flower.name, flower.subtitle, flower.category, flower.scientificName,
         flower.description, flower.sunlight, flower.watering, flower.care, flower.image],
      );
      if (!result.rowCount) return { data: { message: "Flower not found." }, status: 404 };
      return { data: { flower: flowerFromRow(result.rows[0]) }, status: 200 };
    }
    try {
      const result = await db.query(
        `INSERT INTO bloomspace_flowers
          (id, name, subtitle, category, scientific_name, description, sunlight, watering, care, image_url)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         RETURNING id, name, subtitle, category, scientific_name, description,
          sunlight, watering, care, image_url, is_active`,
        [flower.id, flower.name, flower.subtitle, flower.category, flower.scientificName,
         flower.description, flower.sunlight, flower.watering, flower.care, flower.image],
      );
      return { data: { flower: flowerFromRow(result.rows[0]) }, status: 201 };
    } catch (error) {
      if (error.code === "23505") return { data: { message: "A flower with this ID already exists." }, status: 409 };
      throw error;
    }
  });
}

async function handleAdminRemoveFlower(request, env, flowerId) {
  const access = await getAdminUser(request, env);
  if (!access.user) return { data: { message: access.message }, status: access.status };
  if (!/^[a-z0-9_-]{1,80}$/i.test(flowerId)) {
    return { data: { message: "Invalid flower ID." }, status: 400 };
  }
  return withDatabase(env, async (db) => {
    const result = await db.query(
      "UPDATE bloomspace_flowers SET is_active=FALSE, updated_at=NOW() WHERE id=$1 AND is_active=TRUE RETURNING id",
      [flowerId],
    );
    if (!result.rowCount) return { data: { message: "Active flower not found." }, status: 404 };
    return { data: { removed: true, id: flowerId }, status: 200 };
  });
}

async function handleAdminAccess(request, env) {
  const result = await getAdminUser(request, env);
  if (!result.user) return { data: { isAdmin: false, message: result.message }, status: result.status };
  return { data: { isAdmin: true }, status: 200 };
}

async function handleAdminListOrders(request, env) {
  const access = await getAdminUser(request, env);
  if (!access.user) return { data: { message: access.message }, status: access.status };

  return withDatabase(env, async (db) => {
    const result = await db.query(
      `SELECT id, order_number, user_id, delivery_address, contact_phone,
              customer_note, payment_preference, delivery_method, status, created_at
       FROM bloomspace_orders
       ORDER BY created_at DESC
       LIMIT 200`,
    );
    const orders = [];
    for (const row of result.rows) {
      const items = await db.query(
        `SELECT flower_id, flower_name, scientific_name, image_url, quantity
         FROM bloomspace_order_items WHERE order_id = $1 ORDER BY id ASC`,
        [row.id],
      );
      orders.push({
        id: row.order_number,
        customerId: row.user_id,
        items: items.rows.map((item) => ({
          id: item.flower_id, name: item.flower_name,
          scientificName: item.scientific_name, image: item.image_url,
          quantity: item.quantity,
        })),
        address: row.delivery_address,
        phone: row.contact_phone,
        note: row.customer_note,
        paymentMethod: row.payment_preference,
        deliveryMethod: row.delivery_method,
        status: row.status,
        createdAt: row.created_at,
      });
    }
    return { data: { orders }, status: 200 };
  });
}

async function handleAdminUpdateOrderStatus(request, env) {
  const access = await getAdminUser(request, env);
  if (!access.user) return { data: { message: access.message }, status: access.status };

  const body = await readJson(request);
  const orderNumber = typeof body.orderNumber === "string" ? body.orderNumber.trim() : "";
  const status = typeof body.status === "string" ? body.status.trim() : "";
  if (!/^BS-[A-Z0-9-]{5,30}$/i.test(orderNumber) || !ADMIN_ORDER_STATUSES.includes(status)) {
    return { data: { message: "Please provide a valid order number and status." }, status: 400 };
  }

  return withDatabase(env, async (db) => {
    const updated = await db.query(
      `UPDATE bloomspace_orders
       SET status = $1
       WHERE order_number = $2
       RETURNING order_number, status`,
      [status, orderNumber],
    );
    if (updated.rowCount === 0) {
      return { data: { message: "Order not found." }, status: 404 };
    }
    return { data: { order: { id: updated.rows[0].order_number, status: updated.rows[0].status } }, status: 200 };
  });
}

async function readJson(request) {
  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > 100 * 1024) {
    throw new Error("REQUEST_TOO_LARGE");
  }

  // Enforce the limit on the actual body, even when Content-Length is absent.
  const body = await request.text();
  if (encoder.encode(body).byteLength > 100 * 1024) {
    throw new Error("REQUEST_TOO_LARGE");
  }
  return JSON.parse(body);
}

async function handleRegister(request, env) {
  validateAuthConfiguration(env);
  const body = await readJson(request);
  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (fullName.length < 2 || fullName.length > 100) {
    return { data: { message: "Please enter a name between 2 and 100 characters." }, status: 400 };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
    return { data: { message: "Please enter a valid email address." }, status: 400 };
  }
  if (password.length < 8 || password.length > 72) {
    return { data: { message: "Password must be between 8 and 72 characters." }, status: 400 };
  }

  return withDatabase(env, async (db) => {
    if (await isRateLimited(db, request, "register", 10)) {
      return { data: { message: "Too many sign-up attempts. Please wait and try again." }, status: 429 };
    }
    try {
      const result = await db.query(
        "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, crypt($3, gen_salt('bf', 12))) RETURNING id, full_name, email, created_at",
        [fullName, email, password],
      );
      const user = result.rows[0];
      return {
        data: {
          message: "Your BloomSpace account has been created.",
          user: publicUser(user),
          token: await issueToken(user.id, env),
        },
        status: 201,
      };
    } catch (error) {
      if (error.code === "23505") {
        return {
          data: { message: "An account with this email already exists. Please log in instead." },
          status: 409,
        };
      }
      throw error;
    }
  });
}

async function handleLogin(request, env) {
  validateAuthConfiguration(env);
  const body = await readJson(request);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return { data: { message: "Enter your email address and password." }, status: 400 };
  }

  return withDatabase(env, async (db) => {
    if (await isRateLimited(db, request, "login", 10)) {
      return { data: { message: "Too many sign-in attempts. Please wait and try again." }, status: 429 };
    }
    const result = await db.query(
      "SELECT id, full_name, email, created_at FROM users WHERE email = $1 AND password_hash = crypt($2, password_hash) LIMIT 1",
      [email, password],
    );
    const user = result.rows[0];

    if (!user) {
      return { data: { message: "Email or password is incorrect." }, status: 401 };
    }

    return {
      data: {
        message: "You are now signed in.",
        user: publicUser(user),
        token: await issueToken(user.id, env),
      },
      status: 200,
    };
  });
}

async function handleMe(request, env) {
  const user = await authenticatedUser(request, env);
  if (!user) {
    return { data: { message: "Your session is invalid or has expired. Please sign in again." }, status: 401 };
  }

  return withDatabase(env, async (db) => {
    const result = await db.query(
      "SELECT id, full_name, email, created_at FROM users WHERE id = $1 LIMIT 1",
      [user.id],
    );
    if (!result.rows[0]) {
      return { data: { message: "This account could not be found." }, status: 404 };
    }
    return { data: { user: publicUser(result.rows[0]) }, status: 200 };
  });
}

async function handleIdentify(request, env) {
  const user = await neonAuthenticatedUser(request, env);
  if (!user) {
    return { data: { message: "Please sign in before identifying a flower." }, status: 401 };
  }

  if (!env.PLANTNET_API_KEY) {
    return {
      data: {
        message: "Flower identification is not configured yet. Add the Pl@ntNet API key to the backend environment.",
      },
      status: 503,
    };
  }

  const blocked = await withDatabase(env, (db) => isRateLimited(db, request, "identify", 20));
  if (blocked) {
    return { data: { message: "Too many identification requests. Please try again later." }, status: 429 };
  }

  const incoming = await request.formData();
  const image = incoming.get("image");
  if (!image || typeof image.arrayBuffer !== "function") {
    return { data: { message: "Please attach a flower photo using the image field." }, status: 400 };
  }
  if (!["image/jpeg", "image/png"].includes(image.type)) {
    return { data: { message: "Please upload a JPG or PNG flower photo." }, status: 400 };
  }
  if (image.size > MAX_IMAGE_BYTES) {
    return { data: { message: "The photo is too large. Please choose an image under 10 MB." }, status: 413 };
  }

  const form = new FormData();
  form.append("images", image, image.name || "flower-photo.jpg");
  form.append("organs", "flower");

  const apiUrl = new URL("https://my-api.plantnet.org/v2/identify/all");
  apiUrl.searchParams.set("api-key", env.PLANTNET_API_KEY);
  apiUrl.searchParams.set("lang", "en");
  apiUrl.searchParams.set("nb-results", "5");

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(30000),
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        data: {
          message: response.status === 429
            ? "The daily flower identification limit has been reached. Please try again tomorrow."
            : "The flower identification service could not process this photo.",
          providerStatus: response.status,
        },
        status: response.status === 429 ? 429 : 502,
      };
    }
    return { data: result, status: 200 };
  } catch (error) {
    const timedOut = error.name === "TimeoutError" || error.name === "AbortError";
    return {
      data: {
        message: timedOut
          ? "Flower identification took too long. Please try again."
          : "Could not connect to the flower identification service.",
      },
      status: timedOut ? 504 : 502,
    };
  }
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      const headers = corsHeaders(request, env);
      if (request.headers.get("Origin") && !headers["Access-Control-Allow-Origin"]) {
        return json({ message: "This origin is not allowed by the BloomSpace API." }, 403, headers);
      }
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    try {
      if (request.method === "GET" && path === "/api/health") {
        return respond(request, env, { status: "ok", service: "BloomSpace API" });
      }

      if (request.method === "GET" && path === "/api/ready") {
        await withDatabase(env, (db) => db.query("SELECT 1"));
        return respond(request, env, { status: "ready", database: "connected" });
      }

      if (request.method === "GET" && path === "/api/auth/session") {
        const result = await handleNeonSession(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (path.startsWith("/api/auth/") &&
          !["/api/auth/register", "/api/auth/login", "/api/auth/me"].includes(path) &&
          ["GET", "POST", "PUT", "PATCH", "DELETE"].includes(request.method)) {
        const headers = corsHeaders(request, env);
        if (request.headers.get("Origin") && !headers["Access-Control-Allow-Origin"]) {
          return json({ message: "This origin is not allowed by the BloomSpace API." }, 403, headers);
        }
        return proxyNeonAuth(request, env, path);
      }

      if (request.method === "POST" && path === "/api/auth/register") {
        const result = await handleRegister(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "POST" && path === "/api/auth/login") {
        const result = await handleLogin(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "GET" && path === "/api/auth/me") {
        const result = await handleMe(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "POST" && path === "/api/service-bookings") {
        const result = await handleCreateServiceBooking(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "GET" && path === "/api/service-bookings") {
        const result = await handleListServiceBookings(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "GET" && path === "/api/admin/service-bookings") {
        const result = await handleListServiceBookings(request, env, true);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "POST" && path === "/api/admin/service-bookings/status") {
        const result = await handleAdminUpdateServiceBooking(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "GET" && path === "/api/flowers") {
        const result = await handleListFlowers(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "GET" && path === "/api/admin/flowers") {
        const result = await handleAdminListFlowers(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "POST" && path === "/api/admin/flowers") {
        const result = await handleAdminSaveFlower(request, env);
        return respond(request, env, result.data, result.status);
      }

      const adminFlowerMatch = path.match(/^\/api\/admin\/flowers\/([a-z0-9_-]{1,80})$/i);
      if (adminFlowerMatch && request.method === "PUT") {
        const result = await handleAdminSaveFlower(request, env, adminFlowerMatch[1]);
        return respond(request, env, result.data, result.status);
      }
      if (adminFlowerMatch && request.method === "DELETE") {
        const result = await handleAdminRemoveFlower(request, env, adminFlowerMatch[1]);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "GET" && path === "/api/admin/access") {
        const result = await handleAdminAccess(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "GET" && path === "/api/admin/orders") {
        const result = await handleAdminListOrders(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "POST" && path === "/api/admin/orders/status") {
        const result = await handleAdminUpdateOrderStatus(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "GET" && path === "/api/orders") {
        const result = await handleListOrders(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "POST" && path === "/api/orders") {
        const result = await handleCreateOrder(request, env);
        return respond(request, env, result.data, result.status);
      }

      if (request.method === "POST" && path === "/api/identify") {
        const result = await handleIdentify(request, env);
        return respond(request, env, result.data, result.status);
      }

      return respond(request, env, { message: "BloomSpace API route not found." }, 404);
    } catch (error) {
      if (error instanceof SyntaxError) {
        return respond(request, env, { message: "Please send valid JSON." }, 400);
      }
      if (error.message === "REQUEST_TOO_LARGE") {
        return respond(request, env, { message: "The request is too large." }, 413);
      }
      if (error.message === "NEON_AUTH_NOT_CONFIGURED") {
        return respond(request, env, { message: "Neon Auth verification is not configured on the server." }, 503);
      }
      if (error.message === "AUTH_NOT_CONFIGURED") {
        return respond(request, env, { message: "Authentication is not configured on the server." }, 503);
      }
      if (error.message === "DATABASE_NOT_CONFIGURED") {
        return respond(request, env, { message: "Database connection is not configured yet." }, 503);
      }

      console.error("BloomSpace API error:", error.message);
      return respond(request, env, { message: "Something went wrong in the BloomSpace API." }, 500);
    }
  },
};
