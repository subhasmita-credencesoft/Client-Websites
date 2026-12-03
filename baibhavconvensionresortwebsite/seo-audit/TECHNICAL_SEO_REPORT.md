# Technical SEO Report — Baibhab Resorts & Conventions

**Audit Date:** 2026-12-03

---

## 1. Framework, Rendering & URL Architecture

- **Framework:** Next.js `14.2.35` (Pages Router) configured with `output: 'export'` in production (`next.config.js`). Every page generates static HTML (`<route>.html`) at build time.
- **URL Style:** Clean URLs without trailing slashes (`https://baibhabresortsandconventions.com/stay`, `/events/weddings`, etc.).
- **Apache `.htaccess` (`public/.htaccess`):**
  - Forces HTTPS (`301`) when `%{HTTPS} !=on`.
  - Strips trailing slashes (`301`) except where legacy directories exist.
  - Internally rewrites `/path` -> `path.html`.
  - Routes 404/500 to `/404.html` and `/500.html`.
  - **Note on WWW vs Non-WWW:** `.htaccess` uses `%{HTTP_HOST}` rather than forcing canonical non-`www` (`baibhabresortsandconventions.com`). This preserves hosting flexibility but means `www.` vs apex canonicalization depends on DNS/hosting redirects (documented in `FINAL_PRODUCTION_CHECKLIST.md` to verify on live server).

---

## 2. Technical SEO Issues Identified & Fixed

| # | Issue Description | Affected URLs / Files | Severity | Why It Matters | Fix Implemented | Verification |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Duplicate `FAQPage` JSON-LD injected on every page using `FaqSection` | `/`, `/stay`, `/stay/[slug]`, `/events`, `/events/venues`, `/events/weddings`, `/events/corporate`, `/dining`, `/dining/baibhab-kitchen`, `/amenities`, `/gallery`, `/offers`, `/location`, `/contact`, `/blog/[slug]` | High | Multiple `FAQPage` schemas on one URL cause Google Rich Results conflicts/warnings. | Removed JSON-LD injection from `FaqSection.tsx`; kept single `createFaqSchema(...)` per page inside `<Seo jsonLd={...} />`. | Inspected compiled HTML / source |
| 2 | Duplicate `BreadcrumbList` JSON-LD emitted by `InnerHero.tsx` | All pages using `InnerHero` (`/stay`, `/events/*`, `/dining*`, `/amenities`, `/gallery`, `/offers`, `/location`, `/contact`) | High | Duplicate `BreadcrumbList` entities create redundant/conflicting structured data. | Removed JSON-LD `<script>` from `InnerHero.tsx`; retained single `createBreadcrumbSchema` in `<Seo />`. | Inspected source |
| 3 | Unsupported `.avif` OG image with unencoded spaces + duplicate global `og:image` in `_document.tsx` | All pages (`pages/_document.tsx`, `src/data/site.ts`, `src/components/seo/Seo.tsx`) | High | WhatsApp, Facebook, LinkedIn, and X/Twitter crawlers often fail to render `.avif` OG previews or unencoded spaces; `_document.tsx` emitted conflicting duplicate `og:image` tags with hardcoded `image/avif`. | Removed global OG/Twitter tags from `_document.tsx`; set `SITE.ogImage` to `/images/og-image.jpg` (verified 1200×630 JPEG); updated `Seo.tsx` to infer `og:image:type`, URL-encode relative paths via `encodeURI`, and emit `1200x630` only for the default OG image. | Verified `og-image.jpg` dimensions (1200×630) & exported HTML |
| 4 | Missing `/fonts/inter-latin.woff2` preload causing 404 on every page | All pages (`pages/_document.tsx`) | High | Failed font preload wastes connection budget, logs 404 console/network errors, and prevents `Inter` from rendering. | Replaced broken preload with Google Fonts `preconnect` + `Inter` stylesheet (`display=swap`) in `_document.tsx`. | Inspected `_document.tsx` & build output |
| 5 | Invalid `WebSite.potentialAction` (`SearchAction`) targeting unsupported query param | `/` (`pages/index.tsx`) | Medium | `/stay?checkIn={search_term_string}` does not perform search filtering on `/stay`. | Removed misleading `SearchAction` from homepage `WebSite` JSON-LD. | Inspected `pages/index.tsx` |
| 6 | Over-length `<title>` tags (70–95+ chars) due to appending full `Baibhab Resorts & Conventions` suffix | Inner pages (`src/components/seo/Seo.tsx`) | Medium | Titles exceeding ~60–65 characters get truncated in Google SERPs. | Updated `buildTitle` in `Seo.tsx` to avoid duplicating `Baibhab` when already present and use `SITE.shortName` (`Baibhab Resorts`) when full brand exceeds 65 chars. | Verified title string lengths across routes |
| 7 | `BlogPostView.tsx` `<time dateTime>` used localized string instead of ISO-8601 and ignored `canonicalUrl` prop | `/blog/[slug]` (`src/components/blog/BlogPostView.tsx`, `Seo.tsx`) | Medium | HTML `<time datetime>` requires machine-readable ISO format; custom CMS canonical URLs were only used in JSON-LD, not `<link rel="canonical">`. | Updated `formatDate` to return both `display` and `iso`; passed `canonicalUrl` to `<Seo />`. | Type-checked & verified |
| 8 | `sitemap.xml` omitted `<lastmod>` and only excluded `/404` and `/500` | `scripts/generate-sitemap.js` | Low | Excluding `/_error` prevents non-indexable error fallback from ever entering `sitemap.xml`; valid file `mtime` `<lastmod>` helps crawlers prioritize freshness without arbitrary future dates. | Excluded `/_error` and added `<lastmod>` from actual exported file `mtime`. | Verified generated `out/sitemap.xml` |
| 9 | `SITE.facebook` included Instagram UTM parameters in JSON-LD `sameAs` and footer links | All pages (`src/data/site.ts`) | Low | Pollutes entity `sameAs` graph and referral attribution. | Cleaned to `https://www.facebook.com/baibhabconventionsanresorts`. | Inspected `src/data/site.ts` |
| 10 | Dangling `aria-labelledby` attributes and skipped heading levels (`<h1>` → `<h3>`) | `/`, `/stay`, `/stay/[slug]`, `/amenities`, `/gallery`, `/offers`, `/contact`, `/blog` | Medium | Improves semantic document outline for screen readers and search engine section parsing. | Added `headingId` to `SectionLabel.tsx` and normalized `<h2>`/`<h3>` levels across pages without changing visual typography. | Audited all `<h1-h6>` tags |

---

## 3. Robots.txt, Sitemap.xml & Canonical Audit

- **`robots.txt` (`public/robots.txt`):**
  - `User-agent: *` with `Allow: /` — allows crawling of all HTML pages, `/_next/static/` JS/CSS chunks, and images.
  - Declares `Sitemap: https://baibhabresortsandconventions.com/sitemap.xml`.
  - No accidental `Disallow: /` or blocking of booking/contact pages.
- **Canonical Tags (`src/components/seo/Seo.tsx`):**
  - Every indexable page renders a self-referencing `<link rel="canonical" href="https://baibhabresortsandconventions.com<path>" />` (normalized without trailing slashes or query params).
  - `/404`, `/500`, `/_error` are marked `noindex, nofollow`.
- **Sitemap (`out/sitemap.xml`):**
  - Generated post-build from `out/*.html`, emitting clean HTTPS non-trailing-slash URLs excluding `/404`, `/500`, and `/_error`.

---

## 4. Structured Data Summary (`src/lib/schema.ts`)

- **Homepage (`/`):** `@graph` containing `WebSite`, `Organization`, `['Hotel', 'LodgingBusiness']`, `EventVenue`, and `FAQPage`.
- **Stay (`/stay`, `/stay/[slug]`):** `BreadcrumbList`, `FAQPage`, `ItemList` / `HotelRoom` with `INR` `Offer` pricing and absolutized image URLs.
- **Events (`/events`, `/events/venues`, `/events/weddings`, `/events/corporate`):** `BreadcrumbList`, `FAQPage`, and `EventVenue` with verified capacities from `venues.ts`.
- **Dining (`/dining`, `/dining/baibhab-kitchen`):** `BreadcrumbList`, `FAQPage`, `Restaurant` / `FoodEstablishment`.
- **Offers (`/offers`):** `BreadcrumbList`, `FAQPage`, `OfferCatalog`.
- **Blog (`/blog`, `/blog/[slug]`):** `BreadcrumbList`, `Blog` / `BlogPosting`, `FAQPage`.
- **Gallery, Amenities, Location, Contact, Sitemap, Policies:** `BreadcrumbList`, plus `ImageGallery`, `Hotel`, `ContactPage`, and `FAQPage` where appropriate.
- **Safety Check:** No fabricated `aggregateRating` or synthetic review schema was added (`Testimonials` remain plain semantic HTML without unverified `Review` schema).
