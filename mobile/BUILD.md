# BloomSpace Mobile Build

BloomSpace is an Expo / React Native application. The Cloudflare Worker is a separate backend and must not be used as the mobile app build root.

## App identifiers

- Expo account owner: `nilsha`
- Expo slug: `bloomspace`
- Android application ID: `com.bloomspace.mobile`
- iOS bundle identifier: `com.bloomspace.mobile`
- EAS build profiles: `development`, `preview`, and `production`

## Required public build environment

These public service URLs are already configured as safe defaults in the app. You can override them in the Expo / EAS project environment if the deployment URL changes:

- `EXPO_PUBLIC_API_URL`: `https://bloomspace-api.nilshamunasinghe.workers.dev` (the Cloudflare Worker URL; it also proxies mobile Neon Auth requests).

These are public app configuration values. Never add database passwords, Hyperdrive connection strings, JWT secrets, or the Pl@ntNet API key to Expo environment variables.

## One-time EAS project linking

The repository includes the EAS `preview` APK and `production` App Bundle profiles. The Expo account owner is set to `nilsha`; the project UUID is not committed in this repository, so retain the existing local EAS project link or link the existing `@nilsha/bloomspace` project before a cloud build. An earlier Android preview build completed successfully under the Expo project `@nilsha/bloomspace` and EAS created the Android signing keystore. The later attempt to install that build on the local emulator failed because Android SDK / ADB was not configured; this was an emulator setup issue, not an EAS build failure. EAS account linking is therefore already established in the original development environment, although a fresh clone may need `eas init` if its local project link is missing.

From the `mobile` directory, after signing in to the Expo account:

```bash
npx eas-cli@latest login
npx eas-cli@latest init
```

Follow the prompts to link the existing Expo project `@nilsha/bloomspace`. Keep the app slug as `bloomspace`. Do not create a second Expo project if the existing project is offered.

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

A previous EAS preview build exists, but it predates the latest GitHub code changes. Run a fresh preview build after pulling the latest `main` branch. The emulator install was not completed because ADB was unavailable; the APK can still be installed directly on a physical Android phone. A fresh build and real-device testing are still required before release.
