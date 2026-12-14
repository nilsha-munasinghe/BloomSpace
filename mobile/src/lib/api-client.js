// Shared API helper for requests that require a signed-in BloomSpace user.
import { authClient } from './auth-client';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://bloomspace-api.nilshamunasinghe.workers.dev';

export async function authenticatedApiFetch(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('BloomSpace API URL is not configured.');
  }

  const cookie = await authClient.getCookie();
  if (!cookie) {
    throw new Error('Please sign in before continuing.');
  }

  const baseUrl = API_BASE_URL.endsWith('/')
    ? API_BASE_URL.slice(0, -1)
    : API_BASE_URL;
  const route = path.startsWith('/') ? path : '/' + path;

  const response = await fetch(baseUrl + route, {
    ...options,
    credentials: 'omit',
    headers: {
      ...(options.headers || {}),
      Cookie: cookie,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'The BloomSpace service could not complete this request.');
  }
  return data;
}

// Confirm that the backend can verify the current Neon Auth session.
export function verifyApiSession() {
  return authenticatedApiFetch('/api/auth/session');
}
