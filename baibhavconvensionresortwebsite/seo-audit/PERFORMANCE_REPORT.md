# Website Performance & Image SEO Report — Baibhab Resorts & Conventions

**Audit Date:** 2026-12-03

---

## 1. Core Web Vitals & Asset Bottlenecks

Live PageSpeed Insights (`pagespeed.web.dev`) could not be executed inside the offline build environment and must be run against the live production URL after deployment. Based on source-code and static asset inspection:

### A. Performance Issues Fixed in Code
1. **Broken Font Preload (404 on Every Page Load):**
   - **Before:** `pages/_document.tsx` preloaded `/fonts/inter-latin.woff2` (`public/fonts/` did not exist), wasting an early high-priority connection and causing fallback to system fonts.
   - **After:** Replaced the broken preload with `<link rel="preconnect" href="https://fonts.googleapis.com" />`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />`, and the `Inter` Google Fonts stylesheet (`display=swap`).
2. **Hero LCP Preload URL Encoding:**
   - **Before:** `InnerHero.tsx` preloaded raw paths including spaces (e.g., `/newedit/Gate new Design.avif`).
   - **After:** `InnerHero.tsx` encodes preload URLs via `encodeURI(...)` with `fetchPriority="high"`.
3. **Duplicate Gallery Asset Loads Removed:**
   - Replaced repeated external room image URLs (`rooms.ts`) with distinct local `.avif`/`.png` room photos already present in `public/`.

### B. Remaining Asset & Performance Bottlenecks (Require Image Optimization / Client Sign-off)
1. **Production Image Optimization Disabled (`next.config.js`):**
   - Because the site uses Next.js static export (`output: 'export'`), `next.config.js` sets `images: { unoptimized: true }` in production. Every `<Image>` and CSS `backgroundImage` serves raw files directly from `public/` without resizing or WebP/AVIF conversion.
2. **Oversized Active Images (> 500 KB):**
   | File (`public/...`) | Current Size | Used On | Recommended Action |
   | --- | --- | --- | --- |
   | `bhubaneswR.png` | `2.02 MB` | `/location` | Convert to WebP/AVIF (`< 150 KB`, max width `1200px`) |
   | `oceanpark.png` | `1.65 MB` | `/location` | Convert to WebP/AVIF (`< 150 KB`, max width `1200px`) |
   | `romservice.png` | `1.56 MB` | `/dining` | Convert to WebP/AVIF (`< 150 KB`, max width `1200px`) |
   | `restaurantdining.png` | `1.25 MB` | `/dining` (+ schema) | Convert to WebP/AVIF (`< 180 KB`, max width `1600px`) |
   | `statemuseumcuttack.png` | `1.20 MB` | `/location` | Convert to WebP/AVIF (`< 150 KB`, max width `1200px`) |
   | `cafe.png` | `1.16 MB` | `/dining` | Convert to WebP/AVIF (`< 150 KB`, max width `1200px`) |
   | `images/gensetpowerbackup.png` | `1.00 MB` | `/amenities` | Convert to WebP/AVIF (`< 150 KB`, max width `1200px`) |
   | `mangalhall.jpeg` | `0.84 MB` | `/`, `/events`, `/events/venues` | Re-encode JPEG/WebP (`< 180 KB`) |
   | `BijuPatnaikInternationalAirport.png` | `0.69 MB` | `/location` | Convert to WebP/AVIF (`< 150 KB`) |
3. **Massive Unused Asset Bloat (`103.40 MB` total in `public/`, `70` unused files):**
   - `public/` holds `129` files totaling `103.40 MB`, of which **`70` files are unreferenced anywhere in `pages/`, `src/`, `robots.txt`, or `llms*.txt`**, including:
     - `public/images/banner-baibhav-1.png` (`30.92 MB`)
     - `public/images/puribeach.jpg` (`8.05 MB`)
     - `public/fusionbitesdining.png` (`5.09 MB`)
     - `public/locations/bhubaneswar.jpg` (`3.60 MB`)
     - `public/minimangalhall.jpeg` (`3.10 MB`), `public/mangalmini.jpeg` (`3.10 MB`), `public/wedding/entrancegate.jpeg` (`3.12 MB`), and 6 additional ~3 MB wedding/temple files.
   - Because `next build` (`output: 'export'`) copies the entire `public/` folder into `out/`, deployment uploads ~90+ MB of dead assets unnecessarily. (Left untouched pending client sign-off per non-destructive rules.)
4. **CSS `background-image` Cards:**
   - `DualPath.tsx`, `Highlights.tsx`, `events/index.tsx`, `dining.tsx`, `amenities.tsx`, and `location.tsx` use CSS `backgroundImage` on card divs instead of `<Image>` with `sizes` and `loading="lazy"`. Preserved to avoid altering existing Ken Burns / CSS hover animations; recommend migrating if PageSpeed flags offscreen image deferrals.
5. **Third-Party Script & Video Overhead:**
   - `https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js` is loaded with `defer` on every page.
   - `VenueCapacity.tsx` and `/events/venues` load two external `.mp4` videos (`bookonelocal.in`) with `autoPlay muted loop playsInline preload="metadata"`. Ensure those CDN MP4s remain compressed and cache-headed.
6. **Unused Template Code:**
   - `src/store/slices/cartSlice.ts` and `src/components/layout/NewsletterForm.tsx` remain unused in production bundles (small impact, safe to prune once client confirms newsletter is not needed).
