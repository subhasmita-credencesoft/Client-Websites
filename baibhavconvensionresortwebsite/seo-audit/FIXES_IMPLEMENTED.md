# Fixes Implemented — Baibhab Resorts & Conventions

**Audit & Implementation Date:** 2026-12-03

---

## 1. System-Design File Structure Refactor

Reorganized `src/` into a clean, layered, domain-driven architecture without changing any Next.js Pages Router URLs, SCSS design tokens, animations, or booking engine behavior:

- `src/config/`: `site.config.ts` (`SITE`, `PROPERTY_FACTS`), `navigation.config.ts`, `index.ts`
- `src/types/`: `domain.ts`, `global.d.ts`, `index.ts`
- `src/services/`: `blog/blog.api.ts`, `analytics/gtm.service.ts`, barrel exports
- `src/seo/`: `Seo.tsx`, `schema.ts`, `index.ts`
- `src/store/`: `store.ts`, `hooks.ts`, `provider.tsx`, `slices/bookingSlice.ts`, `index.ts` (removed unused `cartSlice.ts`)
- `src/modules/`: Vertical feature modules (`stay`, `events`, `dining`, `location`, `gallery`, `offers`, `blog`, `home`) with domain `data/` and `components/`
- `src/shared/`: Cross-cutting `components/` (`layout`, `ui`, `forms`, `faq`), shared `data/` (`facilities.data.ts`, `faqs.data.ts`, `testimonials.data.ts`), barrel exports (removed unused `NewsletterForm.tsx`; moved `SectionLabel.module.scss` into `src/styles/`)
- `src/styles/`: Design tokens, mixins, `globals.scss`, and component CSS modules

---

## 2. Hostinger `out/` Blog Deployment Fix

- **`src/services/blog/blog.api.ts`:**
  - Added `cache: 'no-store'` on API fetches so browsers do not serve stale cached JSON after deploying or publishing.
  - Added clean pagination (`page=0..9`, `size=50`) and slug deduplication so >50 posts never truncate newer articles.
  - Exported shared `fetchLiveBlogsClient()` with `PUBLIC_BLOG_API_URL` -> `ADMIN_BLOG_API_URL` fallback (while still filtering `DRAFT` status).
- **`pages/blog/index.tsx`:**
  - Differentiated build-time posts (`initialSlugs.has(post.slug)` -> Next.js `<Link>`) from newly published client-fetched posts (`<a href={...}>`). This prevents Next.js from fetching missing `/_next/data/<buildId>/blog/<new-slug>.json` files on Hostinger static exports and routes straight to the `404.html` BookOne live resolver.
- **`pages/404.tsx`:**
  - Uses `fetchLiveBlogsClient()` with `ADMIN_BLOG_API_URL` fallback and URI-decoded, case-normalized slug matching.
- **`public/.htaccess`:**
  - Added `<IfModule mod_headers.c>` setting `Cache-Control "no-cache, no-store, must-revalidate"` on `.html`/`.htm` files so Hostinger/LiteSpeed and visitor browsers always pick up newly uploaded `out/blog.html` and `out/404.html`.

---

## 3. Technical SEO & Structured Data Fixes

- **Removed Duplicate JSON-LD Injections:** Removed duplicate `FAQPage` script from `FaqSection.tsx` and duplicate `BreadcrumbList` scripts from `InnerHero.tsx` and `Breadcrumb.tsx`. Verified `FAQ<=1` and `Breadcrumb<=1` across all 22 exported HTML pages.
- **Fixed Open Graph & Twitter Metadata:**
  - Switched `SITE.ogImage` from `/newedit/Elegant Nighttime Property Showcase.avif` to `/images/og-image.jpg` (1200×630 JPEG).
  - Removed duplicate global `og:image` / `twitter:image` tags from `pages/_document.tsx`.
  - Updated `src/seo/Seo.tsx` to infer `og:image:type` from file extension, URL-encode relative paths via `encodeURI`, emit `1200x630` only for the default OG image, support `canonicalUrl` overrides, and avoid overly long brand suffixes.
- **Tightened Page Titles:** Shortened inner-page `<Seo title=... />` values across `/amenities`, `/contact`, `/dining`, `/events/*`, `/gallery`, `/location`, `/offers`, and `/blog`.
- **Fixed Broken Font Preload:** Replaced missing `/fonts/inter-latin.woff2` preload in `pages/_document.tsx` with Google Fonts `preconnect` and `Inter` stylesheet (`display=swap`).
- **Cleaned Invalid Schema & Links:** Removed unsupported `SearchAction` from homepage `WebSite` schema; removed UTM params from `SITE.facebook`; fixed ISO-8601 `<time dateTime>` in `BlogPostView.tsx`; excluded `/_error` and added file-mtime `<lastmod>` in `scripts/generate-sitemap.js`.
- **Semantic Accessibility:** Added `headingId` to `SectionLabel.tsx` for homepage `aria-labelledby` targets and fixed skipped `<h1>` -> `<h3>` heading levels across `/stay`, `/stay/[slug]`, `/amenities`, `/gallery`, `/offers`, `/contact`, `/events`, `/dining`, and `/blog`.

---

## 4. Business Consistency & Copy Fixes

- Exported `PROPERTY_FACTS` in `src/config/site.config.ts` and reconciled `50+` parking, `24` rooms (`11` Premium at `₹1,905`, `13` Deluxe at `₹1,500`), check-in/out windows (`04:00` / `11:00`), venue specs (`Royal Imperial Hall`, `Grand Green Lawn`, `Executive Boardroom`, `Mangal Mini Hall`), and nearby attraction distances across `faqs.data.ts`, `facilities.data.ts`, `schema.ts`, `Highlights.tsx`, `AIAssistant.tsx`, `weddings.tsx`, `corporate.tsx`, `amenities.tsx`, `public/llms.txt`, and `public/llms-full.txt`.
- Replaced duplicate room gallery slots in `rooms.data.ts` with distinct existing room/corridor photos from `public/newedit/`.
- Fixed grammar, capitalization (`Fusion Bites`, `Chandi Mandir`), and punctuation typos across data modules and components.

---

## 5. Lead Generation & GA4 Conversion Tracking Fixes

- **Working Inquiry & Brochure Dispatch:** Updated `ContactForm.tsx` and `LeadMagnet.tsx` to support `NEXT_PUBLIC_CONTACT_ENDPOINT` JSON POSTs and dispatch structured pre-filled WhatsApp (`wa.me/919938875749`) and Email (`mailto:`) inquiries instead of mocking success with `setTimeout`.
- **Query Param Prefill & Qualification:** Added client-side `?inquiry=` hydration in `ContactForm.tsx` plus conditional **Expected Event / Check-in Date** and **Estimated Guests / Rooms** fields for Banquet/Group inquiries.
- **Mobile Availability Search & Room Lightbox:** Rendered `SearchWidget` on `/stay` for mobile/desktop access and wired an accessible photo lightbox onto `"View all photos"` in `ProductGallery.tsx`.
- **GA4 via GTM Event Tracking:** Created `src/services/analytics/gtm.service.ts` and instrumented `phone_click`, `whatsapp_click`, `booking_click`, `room_search`, `event_form_start` (deduplicated per session), and `generate_lead` (only on validated dispatch).
