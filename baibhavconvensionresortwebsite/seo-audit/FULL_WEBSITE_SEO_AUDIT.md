# Full Website SEO & Lead Generation Audit — Baibhab Resorts & Conventions

**Target Website:** `https://baibhabresortsandconventions.com/`  
**Repository:** `baibhab-resorts-and-conventions-website`  
**Stack Detected:** Next.js `14.2.35` (Pages Router, `output: 'export'` static HTML export), React `18.3.1`, TypeScript `5.5.3`, SCSS Modules, Redux Toolkit `2.2.7`, BookOne Booking Engine & Blog LMS API, Google Tag Manager (`GTM-K2FVW6KC`).  
**Audit Date:** 2026-12-03

---

## Executive Summary

The website has a clean Next.js static-export architecture with pre-rendered HTML pages, Apache `.htaccess` clean-URL rewrite rules, `robots.txt`, dynamic `sitemap.xml` generation, `llms.txt` / `llms-full.txt`, and JSON-LD structured data. However, the audit identified several **critical functional, technical SEO, data-consistency, and conversion-tracking blockers** that directly impair search visibility, social sharing previews, Core Web Vitals, and lead capture:

1. **Non-functional Lead Capture (`Critical`):** `ContactForm.tsx` and `LeadMagnet.tsx` simulated form submission via `setTimeout` / local state without dispatching inquiries to any backend, webhook, email, or WhatsApp channel. Additionally, `/contact?inquiry=Banquets+%2F+Events` failed to pre-select the dropdown because static exports ignore query parameters during `getStaticProps`.
2. **Missing Preloaded Font File (`High`):** `_document.tsx` preloaded `/fonts/inter-latin.woff2`, which did not exist in `public/`, producing a 404 font request on every page load while falling back to system fonts.
3. **Broken Social Previews (`og:image`) (`High`):** `SITE.ogImage` pointed to an unencoded AVIF path (`/newedit/Elegant Nighttime Property Showcase.avif`) and `_document.tsx` + `Seo.tsx` hardcoded `og:image:type="image/avif"`, even though a 1200×630 JPEG (`public/images/og-image.jpg`) already existed unused in `public/images/`. `_document.tsx` also emitted duplicate global `og:image` / `twitter:image` tags.
4. **Duplicate Structured Data (`High`):** `FaqSection.tsx` and `InnerHero.tsx` injected duplicate `FAQPage` and `BreadcrumbList` JSON-LD scripts alongside page-level `<Seo jsonLd={...} />`, and the homepage emitted a `SearchAction` pointing to `/stay?checkIn=...`, which `/stay` does not filter.
5. **Contradictory Business Information (`High`):** Room prices (`₹1,500`–`₹1,905` in `rooms.ts` vs `₹2,500` in FAQs/`llms-full.txt` vs `₹6,500` in `offers.ts`), room counts (`24` vs `13` vs `30`), parking (`50+` vs `200+`), check-in/out times (`4:00 AM–12:00 AM` vs `14:00–12:00`), and venue dimensions (`llms.txt` vs `venues.ts`) contradicted each other across pages and schema.
6. **Zero Conversion Event Tracking (`High`):** GTM (`GTM-K2FVW6KC`) was installed in `_document.tsx`, but zero `dataLayer.push` events existed for phone clicks, WhatsApp clicks, booking engine redirects, room searches, form starts, or lead submissions.
7. **Severe Static Asset Bloat (`High`):** `public/` contains `103.40 MB` across `129` files (`70` unused, including a `30.92 MB` unused PNG), and `next.config.js` sets `images: { unoptimized: true }` in production, serving 1–2 MB raw PNGs on active pages.
8. **External Verification Limitations:** Google Search Console, Google Analytics 4, Google Business Profile, and live production HTTP/PageSpeed metrics require external account access or live network access (sandbox runs offline).

---

## Complete Website URL Inventory

| Route / URL | Source File | Indexable | Purpose |
| --- | --- | --- | --- |
| `/` | `pages/index.tsx` | Yes | Homepage |
| `/stay` | `pages/stay/index.tsx` | Yes | Room categories & availability search |
| `/stay/premium-room` | `pages/stay/[slug].tsx` | Yes | Premium Room details |
| `/stay/deluxe-room` | `pages/stay/[slug].tsx` | Yes | Deluxe Room details |
| `/events` | `pages/events/index.tsx` | Yes | Weddings & Corporate Events hub |
| `/events/weddings` | `pages/events/weddings.tsx` | Yes | Weddings & Social celebrations |
| `/events/corporate` | `pages/events/corporate.tsx` | Yes | Corporate & MICE events |
| `/events/venues` | `pages/events/venues.tsx` | Yes | Venue spaces & capacity matrix |
| `/dining` | `pages/dining.tsx` | Yes | Fusion Bites restaurant & banquet catering |
| `/dining/baibhab-kitchen` | `pages/dining/baibhab-kitchen.tsx` | Yes | The Baibhab Kitchen buffets & live counters |
| `/amenities` | `pages/amenities.tsx` | Yes | Resort facilities & amenities |
| `/gallery` | `pages/gallery.tsx` | Yes | Filterable photo gallery + lightbox |
| `/offers` | `pages/offers.tsx` | Yes | Wedding, event & stay packages |
| `/location` | `pages/location.tsx` | Yes | NH-16 directions, distances & nearby landmarks |
| `/contact` | `pages/contact.tsx` | Yes | Contact details, map & inquiry form |
| `/blog` | `pages/blog/index.tsx` | Yes | Blog index (BookOne LMS API + client refresh) |
| `/blog/[slug]` | `pages/blog/[slug].tsx` | Yes | Individual blog articles (API-driven) |
| `/privacy-policy` | `pages/privacy-policy.tsx` | Yes | Privacy policy |
| `/terms` | `pages/terms.tsx` | Yes | Terms & conditions |
| `/cancellation-policy` | `pages/cancellation-policy.tsx` | Yes | Cancellation & refund policy |
| `/sitemap` | `pages/sitemap.tsx` | Yes | HTML sitemap |
| `/404` | `pages/404.tsx` | `noindex, nofollow` | 404 error page + live blog fallback |
| `/500` | `pages/500.tsx` | `noindex, nofollow` | 500 error page |
| `/_error` | `pages/_error.tsx` | `noindex, nofollow` | Fallback Next.js error page |
| `/sitemap.xml` | `scripts/generate-sitemap.js` | Crawler asset | XML sitemap generated in `out/` |
| `/robots.txt` | `public/robots.txt` | Crawler asset | Crawl directives & sitemap reference |
| `/llms.txt` & `/llms-full.txt` | `public/llms*.txt` | AI reference | LLM knowledge summaries |

---

## Summary Categorization

### A. Issues Discovered
- Mock/non-sending `ContactForm`, `LeadMagnet`, and `NewsletterForm`
- Broken `?inquiry=` query param prefill on `/contact`
- Missing `/fonts/inter-latin.woff2` preload (404)
- Duplicate `FAQPage` & `BreadcrumbList` JSON-LD across pages
- Duplicate OG/Twitter image tags in `_document.tsx` + unsupported `.avif` `og:image` with unencoded spaces
- Fake `WebSite.potentialAction` (`SearchAction`) on homepage
- Over-length page titles (>65–90 chars) in SERPs
- Conflicting room prices, room inventory, parking counts, check-in/out times, venue sizes, and Chandi Mandir/Nandankanan distances
- Dead `"View all photos"` button in `ProductGallery.tsx`
- Search widget hidden on mobile (`<= 768px`)
- Dangling `aria-labelledby` IDs on homepage sections + skipped heading levels (`<h1>` → `<h3>`)
- Missing GA4/GTM conversion event tracking (`dataLayer.push`)
- 103.40 MB `public/` directory with 70 unused files and unoptimized 1–2 MB active PNGs
- Unused template leftovers (`cartSlice.ts`, `NewsletterForm.tsx`, `bookingSlice.location`)

### B. Issues Fixed in Source Code
- Implemented real inquiry & brochure dispatch (`NEXT_PUBLIC_CONTACT_ENDPOINT` API support + structured pre-filled WhatsApp & Email handoff) and `?inquiry=` query param hydration in `ContactForm.tsx`, plus Event Date & Guest Count fields for Banquet/Group inquiries.
- Removed broken `/fonts/inter-latin.woff2` preload; added Google Fonts `Inter` stylesheet with `preconnect` and `display=swap` in `_document.tsx`.
- Removed duplicate OG/Twitter tags from `_document.tsx`; switched `SITE.ogImage` to `/images/og-image.jpg` (1200×630 JPEG); made `Seo.tsx` infer `og:image:type`, URL-encode relative paths, support `canonicalUrl`, and keep titles concise.
- Removed duplicate `FAQPage` JSON-LD from `FaqSection.tsx` and duplicate `BreadcrumbList` JSON-LD from `InnerHero.tsx`; removed fake `SearchAction` from `pages/index.tsx`; unified schema builders (`Organization`, `Hotel`/`LodgingBusiness`, `EventVenue`, `Restaurant`) in `src/lib/schema.ts`.
- Centralized verified business facts (`PROPERTY_FACTS` in `src/data/site.ts`), reconciled `faqs.ts`, `facilities.ts`, `Highlights.tsx`, `AIAssistant.tsx`, `weddings.tsx`, `corporate.tsx`, `amenities.tsx`, `llms.txt`, and `llms-full.txt`, and fixed grammar/spelling errors.
- Added interactive lightbox to `ProductGallery.tsx`, added `SearchWidget` to `/stay`, fixed `SectionLabel` `headingId` for `aria-labelledby`, fixed heading hierarchy (`<h1>` → `<h2>` → `<h3>`), fixed ISO `dateTime` in `BlogPostView.tsx`, and excluded `/_error` + added `<lastmod>` in `generate-sitemap.js`.
- Implemented `src/lib/analytics.ts` and instrumented `phone_click`, `whatsapp_click`, `booking_click`, `room_search`, `event_form_start`, and `generate_lead`.

### C. Issues Requiring External Account Access
- Google Search Console property verification, indexing status, query impressions/clicks/CTR, manual actions, and sitemap submission status.
- Google Tag Manager (`GTM-K2FVW6KC`) container configuration to forward the 6 `dataLayer` events to GA4 and configure cross-domain measurement with `bookone.io`.
- Google Business Profile verification, categories, photos, hours, and review management.
- Live hosting SSL/TLS headers, server redirects, and Cloudflare/Apache security headers.

### D. Issues Requiring Client Confirmation
- Authoritative confirmation of room prices (₹1,500 / ₹1,905 vs ₹2,500 vs ₹6,500 Weekend Getaway Deal), total room count (24 vs 13 vs 30 in Wedding Signature Package), breakfast inclusion, check-in/out windows (`4:00 AM–12:00 AM` vs `14:00–12:00`), parking capacity (`50+` vs `200+`), Chandi Mandir distance, and approval to delete the 70 unused files in `public/` or connect a backend CRM/email webhook for forms.

### E. Issues That Could Not Be Verified in Offline Sandbox
- Live HTTP responses from `https://baibhabresortsandconventions.com/`, live `api.bookone.io` blog fetch during build (sandbox has no outbound network), live PageSpeed Insights / Core Web Vitals scores, and external `npm audit` vulnerability database lookup.
