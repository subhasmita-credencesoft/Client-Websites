# Hotel Aradhya, Puri: cinematic website

Next.js 14 (App Router) + TypeScript + SCSS modules. Built from the "Krung Travel" design brief, re-themed for Hotel Aradhya, Baliapanda, Puri.

## Quick start

```bash
npm install
npm run assets      # validate the local AVIF library
npm run dev         # http://localhost:3000
```

Run `npm run build` and deploy the static `out/` directory. Use `npm run preview` to serve it locally.

## Environment configuration

The checked-in `.env` contains public defaults. To override them locally, copy `.env.example` to `.env.local` and edit the values. For deployment, set the variables in the build environment.

- `NEXT_PUBLIC_SITE_URL` sets the site origin for metadata and the sitemap.
- `NEXT_PUBLIC_AVAILABILITY_API_URL` sets the HotelMate availability endpoint, including its path but excluding the hotel ID.
- `NEXT_PUBLIC_HOTEL_ID` sets the numeric property ID for requests and response validation.
- `NEXT_PUBLIC_BOOKING_ENGINE_URL` sets the complete BookOne property link. Search and booking buttons preserve configured query parameters and update the stay details.

Keep the property ID and booking link pointed at the same hotel. Restart the dev server after changes. Rebuild and redeploy static exports for changes to take effect. All four values are visible to visitors. Never include credentials or private keys.

## Pages (13 routes + 8 room pages)

| Route | What it is |
|---|---|
| `/` | Cinematic hero, rooms, pinned "A day in Puri" story, experiences rail, parallax band, stats, gallery, packages, explore, feedback, FAQ, location, CTA |
| `/rooms`, `/rooms/[slug]` | Room grid and detail page with the card → detail photo flight and booking card |
| `/experiences` | Eight alternating feature rows, pinned day story, packages |
| `/gallery` | Mosaic with category filter and keyboard-friendly lightbox |
| `/facilities` | Amenities and "good to know" |
| `/packages` | Live room rate plans |
| `/where-to-go` | Nearby attractions with distances |
| `/how-to-reach` | Air, rail and road, address and tips |
| `/reviews` | Platform ratings and guest feedback themes |
| `/faq` | Accordion (with FAQ structured data) |
| `/about` | Story, values, stats |
| `/contact` | Details and WhatsApp enquiry form |

## Cinematic features

- Loading curtain (once per session) that hands over to the hero title intro
- Scroll-progress bar, back-to-top and floating WhatsApp button
- Full-screen circular-reveal menu listing every page
- Parallax page headers, parallax bands and feature images
- Pinned scroll-story, draggable experiences rail, count-up stats
- Custom cursor (`?rec` on any URL for the larger recording cursor)
- Respects `prefers-reduced-motion`

## Images

Images are static AVIF files. The manifest maps image keys to public paths. Run npm run assets to verify the files.

To use your own photos, replace the files in `public/images/` (same names) or edit `src/data/assets.manifest.json`.

## Structure

```
scripts/download-assets.mjs     asset downloader
src/app/                        routes, sitemap, robots, 404
src/components/
  hero/        Hero, HeroSlide, Clouds, ThumbRail, SearchBar, Calendar, GuestsPopover
  rooms/       RoomCard, RoomDetail, BookingCard, RatingRow, Amenities
  sections/    RoomsSection, StorySection, ExperiencesRail, ExperienceRows, ParallaxBand,
               StatsBand, PackagesSection, FaqSection, HowToReach, FacilitiesGrid, PlatformRatings,
               AboutStory, Highlights, ExploreSection, GuestFeedback, LocationSection, CtaBand
  gallery/     GalleryGrid, GalleryPreview
  contact/     EnquiryForm, ContactDetails
  layout/      Navbar, MenuOverlay, Footer, Cursor, PageHeader, Preloader, ScrollProgress, FloatingActions
  ui/          Icons, Stars, Reveal, Parallax, Counter, Lightbox, SectionHeading, HeartButton, AmenityIcon
src/context/   BookingContext (dates/guests), FlightContext (card → detail shared-element flight)
src/hooks/     useViewport, useInView, useClickOutside, useReducedMotion
src/data/      site, rooms, slides, content, experiences, gallery, faq, assets
src/styles/    _variables, _mixins, _reset, globals
```

## Editing content

- Phone, address, rating, page list: `src/data/site.ts`
- HotelMate live inventory and room photo routing: `src/data/rooms.ts`
- Hero titles and captions: `src/data/slides.ts`
- Experiences and the day story: `src/data/experiences.ts`
- Gallery photos and captions: `src/data/gallery.ts`
- FAQ: `src/data/faq.ts`
- Platform ratings: `src/components/sections/PlatformRatings.tsx`

## Before going live

- The room photos are representative. Confirm room assignments before publishing.
- Check the FAQ answers (check-in times, child policy, deposits, lift) against the hotel's actual policies.
- Book Now opens the hotel’s BookOne page in a new tab. The search bar and Book Now links pass dates, nights, adults, children and room count. Guests choose a room type on BookOne. The contact form sends enquiries via WhatsApp.
- "Welcoming guests since 2017" comes from the Justdial listing. Confirm with the owner.
- Set `NEXT_PUBLIC_SITE_URL` in `.env.local` for correct sitemap and metadata URLs.

## Live room availability

The browser requests availability for the configured property. Dates, room count and total guests come from the shared booking controls. The site refreshes after a selection changes, when the tab returns to the foreground and every two minutes while visible. The API must permit browser requests from the website origin.

Room names, descriptions, capacities, room facilities, property services, daily inventory and plans come from the response. The site matches rate codes across all stay dates and uses the lowest nightly availability. Displayed totals sum the nightly base amounts for the requested rooms. Guest supplements and taxes are confirmed on BookOne, where the guest selects a room and plan.

Local photo assignments and existing page paths are keyed by HotelMate ID in src/data/rooms.ts. New IDs open /rooms/detail/?id=... with representative hotel imagery until custom photos and a dedicated path are assigned. No rebuild is needed for inventory or plan updates. Older placeholder links lead back to the catalogue or the corresponding room.
