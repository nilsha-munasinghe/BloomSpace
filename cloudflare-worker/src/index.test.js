import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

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
