# The Green Star Inn · Bhubaneswar

Premium, animated Next.js 14 website for The Green Star Inn and The Greenstar Inn Premium. Both properties' room inventories are loaded from HotelMate in the browser; booking CTAs open the matching BookOne booking engine.

## Run locally

```bash
npm install
npm run dev
```

For Hostinger File Manager / `public_html`, run `npm run build` and upload the **contents of `out/`** directly into `public_html` (including `.htaccess`). Do not upload the `out/` directory itself as a nested folder.

Run `npm run check:hostinger` after building. The export targets https://www.thegreenstarinn.com. Keep both the apex and www domain connected to the same Hostinger site with HTTPS enabled. The sitemap, robots.txt and llms.txt are generated at build time. Update the shared property details in `src/data/site.ts` and guest answers in `src/data/faq.ts`.

For Node.js hosting, use `npm run build:server` followed by `npm start`. Type check: `npm run typecheck`.

All hotel and room photos used by the site are included in `public/images`. Run npm run assets to stage remote originals in .asset-sources/. Convert replacements to AVIF before copying them into public/images.

## Live rooms and booking

- Both hotel room lists, date-specific rates, inventory, descriptions, capacities, amenities, and rate plans are fetched directly from HotelMate in the browser.
- The Airport Road property uses HotelMate id `424`; The Greenstar Inn Premium uses id `425`. The matching endpoints are `https://api.thehotelmate.co/api/thm/checkAvailability/424` and `https://api.thehotelmate.co/api/thm/checkAvailability/425`. HotelMate must allow requests from the website domain (CORS).
- Search fields passed to HotelMate are `fromDate`, `toDate`, `noOfRooms`, and `noOfPersons`.
- BookOne uses its own deep-link fields: `checkinDay`, `checkinMonth`, `checkinYear`, `nights`, `numRooms`, `numGuests`, `numAdults`, and `Children`. Do not pass HotelMate API field names to the booking engine.
- Airport Road Book Now opens [its BookOne engine](https://bookone.io/the-green-star-inn-airport-rd?bookingEngine=true).
- Premium Book Now opens [its BookOne engine](https://bookone.io/the-greenstar-inn-premium?bookingEngine=true).

## Content sources

- Official hotel site: contact details, property locations, nearby attractions, and Premium property content.
- HotelMate property records: both hotels' room types, live availability/rates, and facilities.
- Public ratings are manually maintained in `src/components/sections/PlatformRatings.tsx` and should be refreshed before publishing changes.

## Main content files

- `src/data/site.ts` — phone numbers, addresses, booking link, page navigation
- `src/data/assets.manifest.json` — local AVIF filenames
- `src/data/slides.ts` — animated hero text and captions
- `src/data/content.ts`, `experiences.ts`, `gallery.ts`, `packages.ts`, `faq.ts` — site content
- `src/lib/hotelmate.ts` — direct HotelMate availability request and room/rate-plan mapping
- `src/components/rooms/LiveRooms.tsx` — live search controls and room cards

The availability APIs cover Airport Road property id 424 and Premium property id 425. Each property's room details, facilities, availability, and rates are loaded from its matching HotelMate record.
