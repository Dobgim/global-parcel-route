# Global Parcel Route — Backend API

Node + Express API with a file-based database that powers:

- **Public shipment tracking** — `GET /api/track/:number`
- **Admin login** — `POST /api/auth/login`
- **Shipment management** (admin only) — create, edit, delete shipments and add tracking updates

This backend serves **real shipment records that you enter**. It does not fabricate
or simulate movement — a shipment's status and history are exactly what you set.

## Run it locally

```bash
cd server
npm install
npm start          # API on http://localhost:4360
```

On first run it creates a default admin account and prints the credentials:

```
Username: admin
Password: gpr-admin-2026!
```

**Change these before going live.** Copy `.env.example` to `.env`, set your own
`ADMIN_USERNAME`, `ADMIN_PASSWORD` and a long random `JWT_SECRET`, then run:

```bash
npm run seed       # resets the admin to your .env values
```

## Data

Shipments and the admin account are stored in `server/data/db.json`
(created automatically, ignored by git). Back this file up — it is your database.
To start over, delete the `data/` folder.

## Connecting the frontend

- **Local dev:** the Vite dev server proxies `/api` to `http://localhost:4360`,
  so run the frontend (`npm run dev` in the project root) and this backend together.
- **Production:** deploy this folder to a Node host (Render, Railway, Fly.io, a VPS…),
  then set `VITE_API_URL` in the frontend to the backend's public URL and set
  `CLIENT_ORIGIN` here to your site's URL.

> Note: a static host like Vercel can serve the frontend but **cannot run this
> Node server or persist the JSON database**. The backend needs a Node host.

## API reference

| Method | Path | Auth | Purpose |
| ------ | ---- | ---- | ------- |
| GET | `/api/health` | – | Health check |
| GET | `/api/track/:number` | – | Public tracking lookup |
| POST | `/api/auth/login` | – | Admin login → JWT |
| GET | `/api/shipments` | admin | List shipments |
| POST | `/api/shipments` | admin | Create shipment |
| PUT | `/api/shipments/:id` | admin | Update shipment |
| DELETE | `/api/shipments/:id` | admin | Delete shipment |
| POST | `/api/shipments/:id/events` | admin | Add a tracking update |
| DELETE | `/api/shipments/:id/events/:eventId` | admin | Remove a tracking update |
