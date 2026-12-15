// Neon Managed Auth client for the BloomSpace Expo application.
import { createAuthClient } from 'better-auth/react';
import { expoClient } from '@better-auth/expo/client';
import * as SecureStore from 'expo-secure-store';

const apiBaseUrl = process.env.EXPO_PUBLIC_API_URL || 'https://bloomspace-api.nilshamunasinghe.workers.dev';
const normalizedApiBaseUrl = apiBaseUrl.endsWith('/') ? apiBaseUrl.slice(0, -1) : apiBaseUrl;
const authUrl = normalizedApiBaseUrl + '/api/auth';

export const authClient = createAuthClient({
  baseURL: authUrl || 'https://invalid.local',
  plugins: [
    expoClient({
      scheme: 'bloomspace',
      storagePrefix: 'bloomspace',
      storage: SecureStore,
    }),
  ],
});
