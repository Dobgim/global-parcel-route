# Global Parcel Route

Official marketing website for **Global Parcel Route** — worldwide parcel, courier and freight delivery.

Built from scratch with **React + TypeScript + Vite + Tailwind CSS v4**. This is an original project with its own brand, logo and content — it is not based on or copied from any other company's website.

## Tech stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router (Home + Track pages)

## Getting started

```bash
npm install
npm run dev      # starts the dev server on http://localhost:5360
```

Build for production:

```bash
npm run build    # output in dist/
npm run preview  # preview the production build
```

## Running the full app (frontend + backend)

The tracking page and admin dashboard need the Node backend running.

```bash
# Terminal 1 — backend API (http://localhost:4360)
cd server && npm install && npm start

# Terminal 2 — frontend (http://localhost:5360)
npm install && npm run dev
```

Then:

- **Admin:** open `http://localhost:5360/admin/login` and sign in with the credentials
  the backend printed on first run (default `admin` / `gpr-admin-2026!` — change these).
- Create a shipment in the dashboard; it generates a tracking number.
- **Public tracking:** enter that number on the Track page to see the live status and history.

See [`server/README.md`](server/README.md) for backend configuration and deployment.

## Make it yours — before going live

1. **Business details** — edit `src/data/company.ts` (name, email, phone, address, hours, social links, stats).
2. **Services** — edit `src/data/services.ts`.
3. **Logo** — replace `public/logo.svg` with your own if you have a different mark.
4. **Tracking & admin** — the Track page is wired to the Node backend in [`server/`](server/).
   Run the backend, sign in at `/admin/login`, create real shipments, and customers can
   look them up by tracking number. See [`server/README.md`](server/README.md) for setup
   and the default admin credentials.
5. **Contact form** — `src/components/Contact.tsx` shows a confirmation but does not send yet.
   Wire it to an email service (e.g. Formspree) or your own backend.

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel, "Add New Project" and import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
4. `vercel.json` is included so client-side routes like `/track` work on refresh.

## Pages

- `/` — Home (hero, services preview, why-us, coverage, latest news, CTA)
- `/services` — all services
- `/about` — company story, values, stats
- `/news` and `/news/:slug` — news/blog listing and article pages
- `/contact` — contact form and details
- `/track` — shipment tracking (demo data)

Each menu item opens its own page (client-side routing), not a scroll section.

## Image credits

Photos are royalty-free stock from [Pexels](https://www.pexels.com) (Pexels License —
free for commercial use, no attribution required). They live in `public/images/`.
Swap any of them for your own photography at any time — just keep the same file names,
or update the paths in `src/data/services.ts`, `src/data/news.ts` and the page files.

## License

© Global Parcel Route. All rights reserved.
