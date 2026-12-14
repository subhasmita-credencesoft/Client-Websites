# Aurevon Grand Hotel, Bhubaneswar: cinematic website

Next.js 14 (App Router) + TypeScript + SCSS modules, built for Aurevon Grand Hotel, 2nd Floor, Plot No-380/2465, near Biju Patnaik State Police Academy, AIIMS Road, Patrapada, Bhubaneswar, Odisha 751019.

## Quick start

```bash
npm install
npm run assets      # downloads every image into public/images (needs internet)
npm run dev         # http://localhost:3000
```

Production: `npm run build && npm start`. Type-check: `npm run typecheck`. Lint: `npm run lint`.

## Pages (12 routes + 2 room pages)

| Route | What it is |
|---|---|
| `/` | Cinematic hero, rooms, pinned "A day in Bhubaneswar" story, experiences rail, parallax band, gallery, packages, nearby places, feedback, FAQ, location, CTA |
| `/rooms`, `/rooms/[slug]` | Grand Room, with card → detail photo flight and booking card |
| `/experiences` | Eight feature rows: Lingaraj Temple, Udayagiri & Khandagiri, Dhauli, Nandankanan, Puri, Konark, Odia flavours and AIIMS Road base |
| `/gallery` | Mosaic with category filter and lightbox |
| `/facilities` | Six facilities plus "good to know" |
| `/packages` | Business, family, long-stay and group stays (ask-for-rates via WhatsApp) |
| `/where-to-go` | Nearby attractions with approximate distances |
| `/how-to-reach` | Rail, air and road |
| `/reviews` | Google Maps, call and WhatsApp cards |
| `/faq` | Accordion (with FAQ structured data) |
| `/about` | Story, values, stats |
| `/contact` | Details and WhatsApp enquiry form |

## Cinematic features

Loading curtain (once per session), scroll-progress bar, full-screen circular-reveal menu, parallax page headers and bands, pinned scroll story, draggable experiences rail, outlined marquee, count-up stats, custom cursor (`?rec` for the larger recording cursor), floating WhatsApp and back-to-top buttons. Respects `prefers-reduced-motion`.

## Images

By default the site loads images from the CDN URLs in the design brief. Run `npm run assets` once on a machine with internet access to save all 21 images to `public/images/` and switch the site to local files. To use the hotel's own photos, replace the files in `public/images/` (same names) or edit `src/data/assets.manifest.json`.

## Editing content

- Phone, WhatsApp, address, PIN, Google Maps Place URL, coordinates: `src/infrastructure/config/hotel.config.ts`
- Navigation & page routes: `src/infrastructure/config/routes.config.ts`
- Rooms and rates: `src/features/rooms/data/rooms.repo.ts` (`price: null` shows "Rate on request")
- Hero titles and captions: `src/features/hero/data/slides.ts`
- Nearby attractions & transit: `src/features/discovery/data/{attractions,experiences,transit}.ts`
- Gallery: `src/features/gallery/data/gallery.repo.ts`
- Packages: `src/features/packages/data/packages.repo.ts`
- FAQ: `src/features/faq/data/faq.repo.ts`
- About & facilities: `src/features/about/data/about.repo.ts`
- Reviews & feedback themes: `src/features/reviews/data/reviews.repo.ts`

## Verified Google Business Profile facts

- **Name & Category:** Aurevon Grand Hotel (`Hotel`)
- **Address:** 2nd Floor, 380/2465, AIIMS Rd, Patrapada, Bhubaneswar, Odisha 751019 (near Biju Patnaik State Police Academy)
- **Plus Code & Coordinates:** `6QQH+P6 Bhubaneswar, Odisha` (`20.2392967, 85.7780751`)
- **Note:** Phone number, website link, and public reviews/amenities were not listed on the signed-out Google Maps profile yet. Nearby-place distances are rough estimates by road.

## Before going live (important)

- **Phone and WhatsApp are placeholders** (`+91 00000 00000`) in `src/infrastructure/config/hotel.config.ts` — also add your real phone number and website URL on your Google Business Profile.
- **Site URL:** set `NEXT_PUBLIC_SITE_URL` in `.env.local` (default `https://example.com`).
- **Rooms and rates:** one generic "Grand Room" with "rate on request". Add real categories and prices in `src/features/rooms/data/rooms.repo.ts`.
- **Amenities are assumed** (air conditioning, Wi-Fi, TV, housekeeping, front desk, travel help). Confirm, then edit `src/infrastructure/config/hotel.config.ts`, `src/features/about/data/about.repo.ts`, and `src/features/faq/data/faq.repo.ts`.
- **Policies:** check-in/out, breakfast, ID and couple rules, festive rates: confirm with the front desk.
- **Photos:** all images are stock placeholders via `src/infrastructure/assets/assets.manifest.json`. Replace them with the hotel's real photos and fix captions in `src/features/gallery/data/gallery.repo.ts`.
- **Distances** to Lingaraj, the caves, Dhauli, Nandankanan, Puri and Konark are rough; verify.
