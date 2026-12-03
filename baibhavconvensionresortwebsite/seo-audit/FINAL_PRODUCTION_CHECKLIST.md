# Final Production Checklist — Baibhab Resorts & Conventions

**Verification Date:** 2026-12-03

---

## 1. Automated Verification Results (Executed in This Session)

| Check | Command / Tool | Result | Notes |
| --- | --- | --- | --- |
| TypeScript strict check | `npm run type-check` (`tsc --noEmit`) | **Passed** (`0` errors) | Verified after final refactor and SEO edits. |
| ESLint check | `npm run lint` (`next lint`) | **Passed** (`0` warnings/errors) | Verified after final refactor and SEO edits. |
| Production build & static export | `next build --no-lint` (with temporary `cleanDistDir: false` during sandbox run, then `next.config.js` restored) | **Passed** (`22/22` static pages exported to `out/`) | Note: `api.bookone.io` blog fetch fell back cleanly to `[]` inside the offline sandbox. Run `npm run build` on a machine with internet access before uploading `out/` to Hostinger so live BookOne blog HTML files are baked into `out/blog/*.html` and `out/sitemap.xml`. |
| Sitemap & `.htaccess` export | `node scripts/generate-sitemap.js` | **Passed** | Generated clean `out/sitemap.xml` (20 canonical HTTPS URLs, excludes `/404`, `/500`, `/_error`) and copied `public/.htaccess` into `out/.htaccess`. |
| Exported HTML & JSON-LD audit | Custom verifier across all `22` `out/**/*.html` files | **Passed** (`0` failures) | Confirmed `H1=1`, `titles=1`, `canonicals=1`, `ogImages=1`, `FAQ<=1`, `Breadcrumb<=1`, `0` broken font preloads, valid `JSON.parse` on all JSON-LD blocks, `noindex` strictly on `404.html` and `500.html`. |
| Local static server port probe | `scripts/serve-static.js` (`127.0.0.1:3456`) | **Blocked by sandbox** (`EACCES`) | Port binding is restricted in the sandbox; verified exported files directly on disk instead. |

---

## 2. Pre-Deployment Checklist (Before Uploading `out/` to Hostinger)

1. **Build with Internet Access:** Run `npm run build` on your local/CI machine with internet access so `fetchBlogsFromApi()` bakes all published BookOne blog posts into `out/blog/*.html` and `out/sitemap.xml`.
2. **Upload All `out/` Files Including `.htaccess`:** Ensure hidden dotfiles (`out/.htaccess`) are uploaded to `public_html/.htaccess` on Hostinger and remove any stale `<route>/index.html` folders left from older builds.
3. **Purge Hostinger / CDN Cache:** Clear Hostinger LiteSpeed Cache (and Cloudflare cache if enabled) after uploading `out/`.
4. **Verify Live URLs (HTTP Status & Redirects):**
   - `https://baibhabresortsandconventions.com/` -> `200 OK`
   - `http://baibhabresortsandconventions.com/` -> `301` to HTTPS
   - `https://www.baibhabresortsandconventions.com/` -> verify apex/www redirect matches canonical host
   - `https://baibhabresortsandconventions.com/stay/` -> `301` to `/stay`
   - `https://baibhabresortsandconventions.com/blog` -> `200 OK` and verify latest BookOne post displays & opens cleanly
   - `https://baibhabresortsandconventions.com/sitemap.xml`, `/robots.txt`, `/llms.txt` -> `200 OK`
5. **Validate Rich Results & Social Previews:**
   - Test key URLs at `https://search.google.com/test/rich-results` and `https://validator.schema.org/`
   - Test homepage link preview in WhatsApp / Facebook Sharing Debugger / LinkedIn Post Inspector (`og-image.jpg`, 1200×630)
6. **Run Live Core Web Vitals:**
   - Test mobile & desktop at `https://pagespeed.web.dev/` (target LCP <= 2.5s, INP <= 200ms, CLS <= 0.1).
7. **External Google Accounts:**
   - Publish GTM (`GTM-K2FVW6KC`) triggers/tags for `phone_click`, `whatsapp_click`, `booking_click`, `room_search`, `event_form_start`, `generate_lead` and configure GA4 cross-domain tracking with `bookone.io`.
   - Submit `sitemap.xml` in Google Search Console and verify indexing/query reports.
   - Update Google Business Profile map pin & replace generic Phulnakhara map embed URLs on `/location` and `/contact`.
8. **Client Confirmation Items:**
   - Resolve all open business-fact confirmations, dining photography, form webhook (`NEXT_PUBLIC_CONTACT_ENDPOINT`), and unused `public/` cleanup listed in `PENDING_CLIENT_INFORMATION.md`.
