# BloomSpace Backend

Express API for BloomSpace flower identification and user accounts.

## Requirements

- Node.js 20 or newer
- PostgreSQL 14 or newer
- A Pl@ntNet developer account and private API key (for flower identification)

## Configure PostgreSQL

1. Create a PostgreSQL database named `bloomspace`.
2. Copy `.env.example` to `.env`.
3. Set `DATABASE_URL` to your PostgreSQL connection string.
4. Set `JWT_SECRET` to a long, random secret (at least 32 characters). Keep it private.
5. If using hosted PostgreSQL that requires SSL, set `DATABASE_SSL=true`.

Create the initial users table by running the SQL in `schema.sql` against your database. For example, with the PostgreSQL command-line tool:

```bash
psql "$DATABASE_URL" -f schema.sql
```

## Install and run locally

From the `backend` folder:

```bash
npm install
npm run dev
```

The health endpoint is `GET http://localhost:4000/api/health`.

## Authentication API

All routes are prefixed with `/api/auth`.

### Register

`POST /api/auth/register`

JSON body:

```json
{
  "fullName": "Your Name",
  "email": "you@example.com",
  "password": "at-least-8-characters"
}
```

Returns a public user profile and a signed JWT access token. Passwords are hashed with bcrypt before storage.

### Login

`POST /api/auth/login`

JSON body:

```json
{
  "email": "you@example.com",
  "password": "your-password"
}
```

Returns the public user profile and a JWT access token.

### Current user

`GET /api/auth/me`

Send the token in the header:

```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The API never returns password hashes. Login and registration are rate limited.

## Identify a flower

Send a multipart/form-data request to `POST /api/identify` with one image field named `image`. JPG and PNG images up to 10 MB are accepted.

The endpoint forwards the photo to Pl@ntNet and returns ranked species predictions and confidence scores. Add the private `PLANTNET_API_KEY` to your backend `.env` file.

## Mobile app connection

Set the mobile app's backend base URL to the deployed API URL. For a physical Android phone, do not use `localhost`; use the computer's LAN IP address during local testing, or deploy the backend and use its HTTPS URL.

Never commit `.env`, database passwords, JWT secrets or the Pl@ntNet API key. Use environment secrets on your hosting provider.

## Current limitations

- Email verification, password reset, refresh tokens and social sign-in are not implemented yet.
- The app UI still needs to call these authentication endpoints and securely store the access token.
- Database hosting and production deployment have not been configured.
- Pl@ntNet may return several possible species; confidence is not a guarantee.
