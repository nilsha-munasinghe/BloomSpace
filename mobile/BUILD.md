# BloomSpace Mobile Build

BloomSpace is an Expo / React Native application. The Cloudflare Worker is a separate backend and must not be used as the mobile app build root.

## App identifiers

- Expo slug: `bloomspace`
- Android application ID: `com.bloomspace.mobile`
- iOS bundle identifier: `com.bloomspace.mobile`
- EAS build profiles: `development`, `preview`, and `production`

## Required public build environment

These public service URLs are already configured as safe defaults in the app. You can override them in the Expo / EAS project environment if the deployment URL changes:

- `EXPO_PUBLIC_NEON_AUTH_URL`: the BloomSpace Neon Managed Auth base URL.
- `EXPO_PUBLIC_API_URL`: `https://bloomspace-api.nilshamunasinghe.workers.dev` (deployed Cloudflare Worker URL, without a trailing slash).

These are public app configuration values. Never add database passwords, Hyperdrive connection strings, JWT secrets, or the Pl@ntNet API key to Expo environment variables.

## One-time EAS project linking

The repository is prepared with `mobile/eas.json`, but it still needs to be linked to an Expo account so EAS can assign a project ID. This is an account-specific step and cannot be completed from GitHub alone.

From the `mobile` directory, after signing in to the Expo account:

```bash
npx eas-cli@latest login
npx eas-cli@latest init
```

Follow the prompts to link this existing app. Keep the app slug as `bloomspace`.

## Build commands

After linking the Expo project and setting the environment values:

```bash
npx eas-cli@latest build --platform android --profile preview
```

This creates an installable Android preview build. A production Android release can be built with:

```bash
npx eas-cli@latest build --platform android --profile production
```

For iOS, use the production profile with `--platform ios`; Apple signing and distribution requirements apply.

## Current limitation

A build has not yet been run. The Expo EAS project ID is still required before a complete cloud build can be produced. The deployed Worker URL is configured as the app default. The app should be tested on a device after the backend has been deployed and the EAS environment has been configured.
