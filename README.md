# Ninety Nine

## Run locally

1. Install dependencies with `npm install`.
2. Create a local `.env` using `.env.example` as a guide. For local development, set `NODE_ENV=development`, the MySQL connection values, and admin credentials.
3. Start the API locally with `npm run server`. This development-only command loads `.env`; production must start `server.js` directly.
4. In another terminal, start Vite with `npm run dev`.

The frontend runs on Vite and proxies API and health requests to the local API port configured by `PORT` (default `5000`), including when the workspace is remote. The API initializes the MySQL schema without overwriting existing site content.
Team member profiles are stored with the rest of the site content in MySQL, and their uploaded photos use the existing media API.

## Deploy

This project needs a host that can run a persistent Node.js process and connect to a MySQL database. Static-only hosting is not sufficient: the Node server serves the built frontend and provides the API.

1. Provision MySQL on the hosting provider. Configure a database user that can connect from the application host and create tables in the selected database; do not assume a `localhost`-only MySQL account will work remotely.
2. Set `NODE_ENV=production` and configure the production environment variables from `.env.example` in the host's secret/environment settings. The host must provide its assigned `PORT`; the server will not fall back to the local development port in production. Use unique strong credentials and a random `JWT_SECRET` of at least 32 characters. Do not upload or commit `.env`.
3. Use `npm ci` to install dependencies, `npm run build` as the build command, and `npm start` as the start command. In Plesk, set the application startup file to `server.js`, not `server-dev.js`. Deploy the server source and its imported modules with frontend updates, then restart the Node process; updating the frontend alone does not add API routes.
4. The frontend is built for the domain root. Set `FRONTEND_ORIGINS` only when the website and API use different origins. If they are separate, set `VITE_API_BASE_URL` to the API origin **before building**; the default is same-origin.
5. Enable HTTPS and automated MySQL backups. For uploaded media, configure MySQL `max_allowed_packet` to at least 64 MB; uploads are limited to 32 MB each. SVG uploads are rejected.
6. Check `/health` after deployment. A ready production response must report `"ok": true` and `"database": "mysql"`.

The application tracks schema changes in `schema_migrations`. Current migrations create missing tables, add the admin authentication version, install the shared MySQL rate-limit store, create the campaign-results table used by the home-page results section, and add bilingual campaign-result descriptions. Result cards are read from the public `GET /api/campaign-results` endpoint and managed through admin-protected `POST`, `PUT`, and `DELETE` endpoints; their captions and descriptions are maintained in the admin dashboard. The section's bilingual heading and description are stored with site content. A pre-existing incompatible schema is rejected with a list of missing columns; take a backup and add a migration for any unsupported legacy structure before deploying.

Admin sessions use `HttpOnly` cookies and CSRF tokens. The admin username and password can be changed from the Security Settings tab after confirming the current password; doing so signs out other sessions while keeping the current session active. Existing site content, admin passwords, and admin accounts are preserved on restart; `ADMIN_USERNAME` and `ADMIN_PASSWORD` are only used to create the initial account. Site settings, portfolio content, campaign result cards, contact messages, and uploaded media are stored in MySQL.

Login requests are limited to 10 per IP every 15 minutes, and public contact submissions to 5 per IP every 15 minutes. Counters are shared through MySQL. `TRUST_PROXY_HOPS` must match the hosting provider's documented reverse-proxy topology. For a frontend and API on different sites, configure `ADMIN_COOKIE_SAME_SITE=none`, HTTPS, `FRONTEND_ORIGINS`, and `VITE_API_BASE_URL`.
