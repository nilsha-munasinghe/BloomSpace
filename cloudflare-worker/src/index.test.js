import test from "node:test";
import assert from "node:assert/strict";
import worker, { canonicalizeOrderItems } from "./index.js";

async function call(path, { method = "GET", headers = {}, body } = {}, env = {}) {
  return worker.fetch(new Request("https://bloomspace-api.test" + path, {
    method,
    headers,
    body,
  }), env);
}

test("health endpoint returns the service health marker", async () => {
  const response = await call("/api/health");
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok", service: "BloomSpace API" });
});

test("unknown routes return a JSON 404 response", async () => {
  const response = await call("/not-a-route");
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { message: "BloomSpace API route not found." });
});

test("OPTIONS requests return a preflight response", async () => {
  const response = await call("/api/orders", {
    method: "OPTIONS",
    headers: { Origin: "https://app.example.test" },
  }, { CORS_ALLOWED_ORIGINS: "https://app.example.test" });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "https://app.example.test");
  assert.match(response.headers.get("Access-Control-Allow-Headers") || "", /expo-origin/);
});

test("disallowed browser origins are rejected", async () => {
  const response = await call("/api/health", {
    headers: { Origin: "https://untrusted.example.test" },
  }, { CORS_ALLOWED_ORIGINS: "https://app.example.test" });
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { message: "This origin is not allowed by the BloomSpace API." });
});

test("disallowed browser preflight requests are rejected", async () => {
  const response = await call("/api/orders", {
    method: "OPTIONS",
    headers: { Origin: "https://untrusted.example.test" },
  }, { CORS_ALLOWED_ORIGINS: "https://app.example.test" });
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { message: "This origin is not allowed by the BloomSpace API." });
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), null);
});

test("Neon session endpoint reports missing server configuration", async () => {
  const response = await call("/api/auth/session");
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { message: "Neon Auth verification is not configured on the server." });
});

test("Neon session endpoint rejects requests without a session cookie", async () => {
  const response = await call("/api/auth/session", {}, {
    NEON_AUTH_BASE_URL: "https://auth.example.test",
  });
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { message: "A valid Neon Auth session is required." });
});

test("customer flower catalogue requires a Neon Auth session", async () => {
  const response = await call("/api/flowers", {}, {
    NEON_AUTH_BASE_URL: "https://auth.example.test",
  });
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { message: "Please sign in to view the flower catalogue." });
});

test("admin access is denied when no Neon Auth session is supplied", async () => {
  const response = await call("/api/admin/access", {}, {
    NEON_AUTH_BASE_URL: "https://auth.example.test",
    BLOOMSPACE_ADMIN_EMAILS: "admin@example.test",
  });
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), {
    isAdmin: false,
    message: "Please sign in to continue.",
  });
});

test("Neon session endpoint returns the verified user profile", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://auth.example.test/get-session");
    assert.equal(options.headers.Cookie, "bloomspace.session_token=valid-test-cookie");
    return new Response(JSON.stringify({
      user: { id: "user-123", email: "flower@example.test", name: "Flower Customer" },
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  };

  try {
    const response = await call("/api/auth/session", {
      headers: { Cookie: "bloomspace.session_token=valid-test-cookie" },
    }, { NEON_AUTH_BASE_URL: "https://auth.example.test" });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      authenticated: true,
      user: { id: "user-123", email: "flower@example.test", name: "Flower Customer" },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("malformed JSON is rejected with a client error", async () => {
  const response = await call("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{not-json",
  }, { JWT_SECRET: "test-secret-that-is-at-least-32-characters-long" });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { message: "Please send valid JSON." });
});


test("JSON request size is limited even without a Content-Length header", async () => {
  const largeBody = JSON.stringify({ value: "x".repeat(101 * 1024) });
  const response = await call("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: largeBody,
  }, { JWT_SECRET: "test-secret-that-is-at-least-32-characters-long" });
  assert.equal(response.status, 413);
  assert.deepEqual(await response.json(), { message: "The request is too large." });
});

test("order requests reject unsupported payment preferences before database access", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({
    user: { id: "customer-1", email: "customer@example.test", name: "Customer" },
  }), { status: 200, headers: { "Content-Type": "application/json" } });

  try {
    const response = await call("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: "bloomspace.session_token=valid-test-cookie",
      },
      body: JSON.stringify({
        address: "12 Flower Road",
        phone: "0771234567",
        paymentMethod: "Credit card",
        deliveryMethod: "Home delivery",
        items: [{ id: "rose", name: "Rose", quantity: 1 }],
      }),
    }, { NEON_AUTH_BASE_URL: "https://auth.example.test" });
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { message: "Please choose a supported payment preference." });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("service bookings reject impossible calendar dates before database access", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({
    user: { id: "customer-1", email: "customer@example.test", name: "Customer" },
  }), { status: 200, headers: { "Content-Type": "application/json" } });

  try {
    const response = await call("/api/service-bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: "bloomspace.session_token=valid-test-cookie",
      },
      body: JSON.stringify({
        serviceType: "Birthday",
        eventDate: "2026-02-30",
        venue: "Colombo",
        phone: "0771234567",
        guestCount: 20,
      }),
    }, { NEON_AUTH_BASE_URL: "https://auth.example.test" });
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { message: "Please choose a valid future event date in YYYY-MM-DD format." });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("admin access is denied when the verified email is not on the allowlist", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({
    user: { id: "customer-1", email: "customer@example.test", name: "Customer" },
  }), { status: 200, headers: { "Content-Type": "application/json" } });

  try {
    const response = await call("/api/admin/access", {
      headers: { Cookie: "bloomspace.session_token=valid-test-cookie" },
    }, {
      NEON_AUTH_BASE_URL: "https://auth.example.test",
      BLOOMSPACE_ADMIN_EMAILS: "admin@example.test",
    });
    assert.equal(response.status, 403);
    assert.deepEqual(await response.json(), {
      isAdmin: false,
      message: "Admin access is not enabled for this account.",
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test("admin allowlist matches the verified email without case sensitivity", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({
    user: { id: "admin-1", email: "Admin@Example.test", name: "BloomSpace Admin" },
  }), { status: 200, headers: { "Content-Type": "application/json" } });

  try {
    const response = await call("/api/admin/access", {
      headers: { Cookie: "bloomspace.session_token=valid-admin-cookie" },
    }, {
      NEON_AUTH_BASE_URL: "https://auth.example.test",
      BLOOMSPACE_ADMIN_EMAILS: "admin@example.test",
    });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { isAdmin: true });
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test("order items use the active catalogue's canonical flower details", () => {
  const items = [
    { id: "rose", name: "Fake Rose", scientificName: "Fake name", image: "https://evil.test/image.jpg", quantity: 2 },
  ];
  const flowers = [{
    id: "rose",
    name: "Garden Rose",
    scientific_name: "Rosa",
    image_url: "https://images.example.test/rose.jpg",
  }];

  assert.deepEqual(canonicalizeOrderItems(items, flowers), [{
    id: "rose",
    name: "Garden Rose",
    scientificName: "Rosa",
    image: "https://images.example.test/rose.jpg",
    quantity: 2,
  }]);
});

test("order items reject flowers that are missing or inactive in the catalogue", () => {
  assert.equal(canonicalizeOrderItems([
    { id: "removed-flower", quantity: 1 },
  ], []), null);
});

test("order items reject duplicate flower IDs", () => {
  const flowers = [{ id: "rose", name: "Garden Rose", scientific_name: "Rosa", image_url: "" }];
  assert.equal(canonicalizeOrderItems([
    { id: "rose", quantity: 1 },
    { id: "rose", quantity: 2 },
  ], flowers), null);
});


test("native Neon Auth requests are proxied with the trusted Worker origin", async () => {
  const originalFetch = globalThis.fetch;
  let captured;
  globalThis.fetch = async (request) => {
    captured = request;
    return new Response(JSON.stringify({ user: null }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Set-Cookie": "bloomspace.session_token=test-cookie; Path=/; HttpOnly; Secure",
      },
    });
  };

  try {
    const response = await call("/api/auth/get-session?disableCookieCache=true", {
      method: "GET",
      headers: { "expo-origin": "bloomspace://", Cookie: "bloomspace.session_token=old-cookie" },
    }, { NEON_AUTH_BASE_URL: "https://auth.example.test/neondb/auth" });

    assert.equal(response.status, 200);
    assert.equal(captured.url, "https://auth.example.test/neondb/auth/get-session?disableCookieCache=true");
    assert.equal(captured.headers.get("Origin"), "https://bloomspace-api.test");
    assert.equal(captured.headers.get("expo-origin"), null);
    assert.equal(captured.headers.get("Cookie"), "bloomspace.session_token=old-cookie");
    assert.match(response.headers.get("Set-Cookie") || "", /bloomspace\.session_token=test-cookie/);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.deepEqual(await response.json(), { user: null });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Neon Auth proxy reports missing server configuration", async () => {
  const response = await call("/api/auth/sign-in/email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "customer@example.test", password: "example-password" }),
  });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    message: "Neon Auth verification is not configured on the server.",
  });
});


test("native Neon Auth sign-in POST forwards JSON and preserves the session cookie", async () => {
  const originalFetch = globalThis.fetch;
  let captured;
  globalThis.fetch = async (request) => {
    captured = request;
    return new Response(JSON.stringify({
      user: { id: "customer-1", email: "customer@example.test", name: "Customer" },
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Set-Cookie": "better-auth.session_token=issued-cookie; Path=/; HttpOnly; Secure",
      },
    });
  };

  try {
    const response = await call("/api/auth/sign-in/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "expo-origin": "bloomspace://",
      },
      body: JSON.stringify({ email: "customer@example.test", password: "example-password" }),
    }, { NEON_AUTH_BASE_URL: "https://auth.example.test/neondb/auth" });

    assert.equal(response.status, 200);
    assert.equal(captured.url, "https://auth.example.test/neondb/auth/sign-in/email");
    assert.equal(captured.method, "POST");
    assert.equal(captured.headers.get("Origin"), "https://bloomspace-api.test");
    assert.deepEqual(await captured.json(), {
      email: "customer@example.test",
      password: "example-password",
    });
    assert.match(response.headers.get("Set-Cookie") || "", /better-auth\.session_token=issued-cookie/);
    assert.deepEqual(await response.json(), {
      user: { id: "customer-1", email: "customer@example.test", name: "Customer" },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test("flower identification requires an authenticated Neon session", async () => {
  const response = await call("/api/identify", { method: "POST" }, {
    NEON_AUTH_BASE_URL: "https://auth.example.test",
  });
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), {
    message: "Please sign in before identifying a flower.",
  });
});

test("flower identification reports missing Pl@ntNet configuration clearly", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://auth.example.test/get-session");
    assert.equal(options.headers.Cookie, "bloomspace.session_token=valid-test-cookie");
    return new Response(JSON.stringify({
      user: { id: "customer-1", email: "customer@example.test", name: "Flower Customer" },
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  };

  try {
    const response = await call("/api/identify", {
      method: "POST",
      headers: { Cookie: "bloomspace.session_token=valid-test-cookie" },
    }, { NEON_AUTH_BASE_URL: "https://auth.example.test" });
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {
      message: "Flower identification is not configured yet. Add the Pl@ntNet API key to the backend environment.",
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
