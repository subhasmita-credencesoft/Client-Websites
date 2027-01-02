# Krushnakunj Resort website

Static-exported Next.js app using TypeScript, SCSS, Redux Toolkit, GSAP, and Lenis.

## Commands

```sh
npm install
npm run dev        # local development at http://localhost:3000
npm run typecheck  # TypeScript validation
npm run photos     # restore or download local photo assets
npm run build      # production build and static export to ./out
npm run start      # serve the generated ./out directory
```

## Project structure

```text
src/
  app/                 App Router pages, metadata, and root providers
  components/
    forms/             Booking and enquiry UI
    home/              Home page hero, story, and feature sections
    layout/            Site navigation and global motion controller
    sections/          Reusable page sections and gallery
    ui/                Shared photo, icon, canvas, and wordmark components
  content/             Resort copy, room data, and photo manifests
  lib/                 Photo resolution and canvas artwork helpers
  store/               Redux store and slices
  styles/              Global SCSS, tokens, and responsive rules
public/photos/         Local property and destination images
scripts/               Asset maintenance scripts
```

Route files stay in `src/app` so the public URLs and static export paths remain stable. Resort copy and room details live in `src/content/resort.ts`; image assignments and manifests live in `src/content/*.json`.

The photo script uses `src/content/photo-sources.json` to preserve original source mappings and writes resolved local assets into `public/photos`. Run `npm run photos` before building if assets need to be restored.

## Before publishing

- Verify phone numbers, email, address, directions, room details, and rates in `src/content/resort.ts`.
- The enquiry form hands the enquiry to WhatsApp or the visitor's email app; it does not store enquiries or process payments.
