# The Green Star Inn · Bhubaneswar

Premium, animated Next.js 14 website for The Green Star Inn and The Greenstar Inn Premium. Airport Road room inventory is loaded from HotelMate on the server; the booking CTAs open the supplied BookOne booking engine.

## Run locally

```bash
npm install
npm run dev
```

For Netlify, deploy this repository with the included `netlify.toml`; it runs `npm run build` and publishes `out/`.

For Hostinger File Manager / `public_html`, run `npm run build` and upload the **contents of `out/`** directly into `public_html` (including `.htaccess`). Do not upload the `out/` directory itself as a nested folder.

For Node.js hosting, use `npm run build:server` followed by `npm start`. Type check: `npm run typecheck`.

All hotel and room photos used by the site are included in `public/images`. To refresh them from their current official sources, run `npm run assets` (internet required).

## Live rooms and booking

- The room list, date-specific rates, inventory, room descriptions, capacities, amenities, and rate plans are fetched directly from HotelMate in the browser.
- Direct endpoint: `https://api.thehotelmate.co/api/thm/checkAvailability/424`. HotelMate must allow requests from the website domain (CORS).
- Search fields passed to HotelMate are `fromDate`, `toDate`, `noOfRooms`, and `noOfPersons`.
- Book Now buttons open the direct [BookOne engine](https://bookone.io/the-green-star-inn-airport-rd?bookingEngine=true).
- The HotelMate property id in the direct request is `424`.

## Content sources

- Official hotel site: contact details, property locations, nearby attractions, and Premium property content.
- HotelMate property record: Airport Road room types, live availability/rates, facilities, and room images.
- Public ratings are manually maintained in `src/components/sections/PlatformRatings.tsx` and should be refreshed before publishing changes.

## Main content files

- `src/data/site.ts` — phone numbers, addresses, booking link, page navigation
- `src/data/assets.manifest.json` — source URLs for the locally bundled images
- `src/data/slides.ts` — animated hero text and captions
- `src/data/content.ts`, `experiences.ts`, `gallery.ts`, `packages.ts`, `faq.ts` — site content
- `src/lib/hotelmate.ts` — direct HotelMate availability request and room/rate-plan mapping
- `src/components/rooms/LiveRooms.tsx` — live search controls and room cards

The availability API covers the Airport Road property (id 424). The Premium property's details remain on the official site's static content until its own booking inventory is supplied.
