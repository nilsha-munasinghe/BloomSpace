# BloomSpace Backend

This service keeps the Pl@ntNet API key on the server instead of exposing it inside the mobile app.

## Requirements

- Node.js 20 or newer
- A Pl@ntNet developer account and private API key

## Run locally

1. Open a terminal in the `backend` folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Add your private key as `PLANTNET_API_KEY` in `.env`.
5. Start the API:

   ```bash
   npm run dev
   ```

The health endpoint is `GET http://localhost:4000/api/health`.

## Identify a flower

Send a multipart/form-data request to `POST /api/identify` with one image field named `image`. JPG and PNG images up to 10 MB are accepted.

The endpoint forwards the photo to Pl@ntNet and returns its ranked species predictions and confidence scores.

## Mobile app connection

Set the mobile app's backend base URL to the deployed API URL. For a physical Android phone, do not use `localhost`; use the computer's LAN IP address during local testing, or deploy the backend and use its HTTPS URL.

Never commit `.env` or publish the Pl@ntNet API key in the Expo app.

## Notes

- The API currently identifies the flower organ.
- Pl@ntNet may return several possible species; confidence is not a guarantee.
- The free Pl@ntNet plan currently documents up to 500 identifications per day.
