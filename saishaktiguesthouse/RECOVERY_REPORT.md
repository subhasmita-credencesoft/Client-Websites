# Recovery & Reconstruction Report — Sai Shakti Guest House

**Property:** Sai Shakti Guest House, Bhubaneswar (`https://saishaktiguesthouse.in/`)  
**Backup Analyzed:** `d:\saishaktiguesthouse\out\` (extracted from `files.zip`)  
**Backup Integrity:** `out/` and `files.zip` preserved completely unmodified.

---

## 1. Project Audit Summary (`out/` & Live Site)

- **Framework & Build Type:** Next.js `14.2.35` App Router static export (`output: "export"` with `images.unoptimized = true`).
- **Source Maps:** **0 `.map` files** were present in `out/_next/static/chunks/`. All client code was reverse-engineered faithfully from minified webpack modules, and all server pages/metadata/JSON-LD were reconstructed from SSR HTML + RSC payloads + CSS bundles.
- **State & UI Stack Identified:**
  - React `18.3.1`
  - Redux Toolkit + React Redux (`ui`, `gallery`, `contact`, `booking` slices)
  - `@iconify/react` (Lucide icons + MDI star/heart icons in interactive cards)
  - Scoped CSS Modules + global CSS
- **Static Assets Audited:**
  - `public/images/`: All 23 JPEG assets referenced in the original bundle (`hero-bg.jpg`, `about-bg.jpg`, `room-double.jpg`, `room-triple.jpg`, `reception.jpg`, `exterior.jpg`, `bathroom.jpg`, `interior.jpg`, `amenity-wifi.jpg`, `bhubaneswar.jpg`, `lingaraj-temple.jpg`, `udayagiri-caves.jpg`, `dhauli.jpg`, `nandankanan.jpg`, `ekamra-haat.jpg`, `iskcon-temple.jpg`, `stadium.jpg`, `gallery-1.jpg`..`gallery-6.jpg`).
  - `public/saishaktilogo.jpeg` and `src/app/icon.jpg`.
  - Unused WhatsApp-timestamped duplicate backup folder `out/saishaktiimg/` (26 files) remains safely inside `out/` without bloating `public/`.
- **Zero Extra Data / Zero Extra Images:** Every page and section renders **only** the authentic property copy, room details, amenities, FAQs, nearby places, reviews, and images from the original site backup.

---

## 2. Live Website vs. Backup Gaps Fixed

1. **Broken Legal Routes & Footer Links (`404` on live site):**
   - Footer links in `out/` pointed to `href="#"`, and `/privacy-policy` & `/terms-and-conditions` returned HTTP 404.
   - Built complete, linked [`/privacy-policy`](file:///d:/saishaktiguesthouse/src/app/privacy-policy/page.tsx) and [`/terms-and-conditions`](file:///d:/saishaktiguesthouse/src/app/terms-and-conditions/page.tsx) routes and wired all Footer links properly.
2. **Domain / Canonical URL Consistency:**
   - Original static export mixed `saishaktiguesthouse.com` into OG/canonical tags while the live deployment serves on `https://saishaktiguesthouse.in`.
   - Centralized `SITE_URL` in [`src/config/site.ts`](file:///d:/saishaktiguesthouse/src/config/site.ts) driven by `NEXT_PUBLIC_SITE_URL` (default `https://saishaktiguesthouse.in`).
3. **Contact Form Hanging State & Missing Backend:**
   - Original `contact` chunk dispatched `submitContact` (`status = "submitting"`) without calling any API or dispatching `submitSuccess()`.
   - Reconstructed [`ContactSection.tsx`](file:///d:/saishaktiguesthouse/src/components/sections/ContactSection.tsx) with client validation (name, 10-digit phone, optional email format, `checkOut >= checkIn`), optional `POST` integration when `NEXT_PUBLIC_ENQUIRY_ENDPOINT` is configured in `.env.local`, and a safe confirmation view with pre-filled WhatsApp dispatch and reset controls.
   - **Missing Backend Note:** No server API route, database, or email relay exists in the static backup; configure `NEXT_PUBLIC_ENQUIRY_ENDPOINT` (see [`.env.example`](file:///d:/saishaktiguesthouse/.env.example)) when connecting a backend or form webhook.
4. **Gallery Lightbox UI:**
   - Original `gallerySlice` exposed `openLightbox`, `closeLightbox`, `next`, and `prev` actions, which are now fully wired to an accessible `[role="dialog"]` lightbox modal in [`GallerySection.tsx`](file:///d:/saishaktiguesthouse/src/components/sections/GallerySection.tsx) with keyboard (`Esc`, `ArrowLeft`, `ArrowRight`), thumbnail filmstrip, and counter controls.
5. **Welcome CTA Navigation Fix:**
   - Updated the primary "Book Your Stay" button in [`Welcome.tsx`](file:///d:/saishaktiguesthouse/src/components/sections/Welcome.tsx) to route to `/contact` (keeping "Learn More" routed to `/about`).
6. **SEO Assets Restored:**
   - Added [`robots.ts`](file:///d:/saishaktiguesthouse/src/app/robots.ts), [`sitemap.ts`](file:///d:/saishaktiguesthouse/src/app/sitemap.ts), [`not-found.tsx`](file:///d:/saishaktiguesthouse/src/app/not-found.tsx), and preserved all per-page Metadata & Schema.org JSON-LD blocks.

---

## 3. UI & Cinematic 4DX Redesign Architecture

Redesigned all pages and sections in a cohesive warm sunset-peach and dark-mauve visual system using `Urbanist` + `Gilda Display` (`next/font/google`) while strictly keeping the original property content and images:

- **Global Surface & Motion System (`src/app/globals.css`, `src/components/common/`):**
  - Peach-to-cream vertical gradient canvas (`#f7d9c6` → `#fbe7da` → `#fdf0e7`), dark mauve (`#1d1a1c` / `#241b1f`) feature bands, `#f39419` reservation actions, custom grey-dot pointer cursor ([`CustomCursor.tsx`](file:///d:/saishaktiguesthouse/src/components/common/CustomCursor.tsx)), 3D perspective stage ([`Depth4D.tsx`](file:///d:/saishaktiguesthouse/src/components/common/Depth4D.tsx)), interactive glare/tilt cards ([`TiltCard.tsx`](file:///d:/saishaktiguesthouse/src/components/common/TiltCard.tsx)), and reduced-motion fallbacks.
- **Volumetric Hero & Clean Slide Wipe (`Hero.tsx` + `HeroSearchBar.tsx`):**
  - 3-slide full-bleed showcase (`hero-bg.jpg`, `room-double.jpg`, `room-triple.jpg`) with crisp dark contrast scrims, gradient display headings, horizontal clip-path slide wipe (zero blurry/smog overlays), concentric right-rail thumbnails with animated connector & clipped caption, and floating search bar with working date-range calendar + guest stepper popovers.
- **Razor-Sharp Rendering Across All Pages:**
  - Eliminated CSS `filter: blur(...)` reveals, frosted fog/smog layers, and translucent glow haze across [`Hero.module.css`](file:///d:/saishaktiguesthouse/src/components/sections/Hero.module.css), [`SubPageHero.module.css`](file:///d:/saishaktiguesthouse/src/components/sections/SubPageHero.module.css), [`Reveal.module.css`](file:///d:/saishaktiguesthouse/src/components/common/Reveal.module.css), and section cards so typography and photography render crisp everywhere.
- **Interactive Room Showcase & Shared-Element Flight (`RoomsSection.tsx`):**
  - Displays the 2 authentic suites (`Double Bed AC Room` & `Triple Bed AC Room`) with specs, amenities, favourite toggle, and a 900ms shared-element flight transition into a full-screen detail view synced with selected search dates and guest count.
- **Consistent Layout Chrome & Inner Pages:**
  - Updated [`Navbar.tsx`](file:///d:/saishaktiguesthouse/src/components/layout/Navbar.tsx), [`Footer.tsx`](file:///d:/saishaktiguesthouse/src/components/layout/Footer.tsx), [`MobileBottomBar.tsx`](file:///d:/saishaktiguesthouse/src/components/layout/MobileBottomBar.tsx), [`SubPageHero.tsx`](file:///d:/saishaktiguesthouse/src/components/sections/SubPageHero.tsx), and all routes (`/`, `/about`, `/rooms`, `/amenities`, `/gallery`, `/nearby`, `/faq`, `/contact`, `/privacy-policy`, `/terms-and-conditions`).

---

## 4. Verification Summary

| Check | Scope & Condition | Outcome |
|---|---|---|
| TypeScript (`npm run typecheck`) | Full project (`tsc --noEmit`) after final edits | Passed (0 errors) |
| ESLint (`npm run lint`) | Full project (`next lint`) after final edits | Passed (0 warnings/errors) |
| HTTP Endpoints (`127.0.0.1:3000`) | All 10 routes + `/robots.txt`, `/sitemap.xml`, `/icon.jpg` | 13 / 13 returned HTTP `200` |
| Responsive & Assets (Headless Chrome) | Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`375×812`) × 10 routes | 30 checks, `0` horizontal overflows, `0` broken images, per-route image list matches `out/` |
| Interactive Flows (Headless Chrome) | Hero rail/calendar/guests popover, Room flight detail modal, Gallery filter/lightbox, FAQ accordion, Mobile drawer | All passed (`0` console errors, `0` uncaught exceptions) |
| Backup Check (`out/`) | Timestamp inspection after all edits | Unmodified (`04-09-2026 07:30:14`) |

> **Notes on Build & External Browser Agent Checks:**
> - Earlier in this session, a clean production build (`npm run build`) succeeded across all 16 static targets before your concurrent `next dev` process locked `.next\trace`. Because `next dev` is currently holding `.next`, running a new `.next` production build without stopping `next dev` hits a Windows `EPERM` lock on `.next\trace` (and bypassing/alternating `distDir` was appropriately skipped). Stop `next dev` before running `npm run build` for deployment.
> - Live remote inspection via the built-in Antigravity `browser` subagent hit a `RESOURCE_EXHAUSTED (429)` model quota error earlier in the session; local live rendering, responsive viewports, and interactive DOM state were verified via local headless Chrome DevTools Protocol against `http://127.0.0.1:3000`.
