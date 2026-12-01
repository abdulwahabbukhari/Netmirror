# Hairflix account service

This service provides the app's account gate and a separate web admin panel. It does not contain public account creation: admins create customer usernames and temporary passwords from `/admin`.

## Environment

- `DATABASE_URL`: Railway PostgreSQL connection string.
- `ADMIN_USERNAME`: first admin username, 3–32 letters/numbers/dots/underscores/hyphens.
- `ADMIN_PASSWORD`: first admin password, at least 10 characters. Keep it in Railway's secret variables, never in Git.
- `APP_ORIGINS`: comma-separated exact origins allowed to call the app API; default is `https://net52.cc`.
- `PUBLIC_ORIGIN`: optional service origin when Railway's `RAILWAY_PUBLIC_DOMAIN` is not available.
- `PORT`: supplied by Railway.

On first start, the service creates the schema and the first administrator from the two admin environment variables. Once an administrator exists, changing those variables does not silently change that account's password.

## Admin functions

The admin panel can create customers with a plan duration, renew a plan, expire it immediately, disable/enable an account, reset a customer's password, and set the WhatsApp number/message used by “Activate your plan”. Generated customer passwords are only returned once when created or reset; only salted password hashes are stored.

User sessions are opaque, stored as hashes in PostgreSQL, and sent as HttpOnly cookies. The app session cookie is `Secure` and `SameSite=None` in production so the WebView can call the API from `net52.cc`; app origins are restricted by `APP_ORIGINS`. Sessions expire after 30 days, and the API checks account status and plan expiry on every session check.

## Local checks

Run `npm test` for security and API-route tests. Run the service with a PostgreSQL `DATABASE_URL` and the initial admin variables set.

## Scope limitation

The current Android app still loads the catalog and streams from the external `net52.cc` service. This backend can gate and expire access inside the Hairflix app, but it cannot secure the external site's own API, stop a user from opening that site directly, or guarantee that an already-open remote stream is terminated. Full server-side content enforcement would require an authorized streaming backend that Hairflix controls.
