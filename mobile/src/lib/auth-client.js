// Neon Managed Auth client for the BloomSpace Expo application.
import { createAuthClient } from 'better-auth/react';
import { expoClient } from '@better-auth/expo/client';
import * as SecureStore from 'expo-secure-store';

const authUrl = process.env.EXPO_PUBLIC_NEON_AUTH_URL;

if (!authUrl) {
  console.warn('EXPO_PUBLIC_NEON_AUTH_URL is not configured.');
}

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
