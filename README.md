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

## Make it yours — before going live

1. **Business details** — edit `src/data/company.ts` (name, email, phone, address, hours, social links, stats).
2. **Services** — edit `src/data/services.ts`.
3. **Logo** — replace `public/logo.svg` with your own if you have a different mark.
4. **Tracking** — the Track page currently returns **sample/demo data** only (see `src/data/trackingDemo.ts`).
   It is clearly labelled as a demo in the UI. To make it real, connect the form in
   `src/components/TrackForm.tsx` to your actual shipment system (a tracking API or your own database).
5. **Contact form** — `src/components/Contact.tsx` shows a confirmation but does not send yet.
   Wire it to an email service (e.g. Formspree) or your own backend.

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel, "Add New Project" and import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
4. `vercel.json` is included so client-side routes like `/track` work on refresh.

## License

© Global Parcel Route. All rights reserved.
