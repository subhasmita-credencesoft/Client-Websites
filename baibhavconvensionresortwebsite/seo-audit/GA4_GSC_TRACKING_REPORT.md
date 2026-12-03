# GA4 & Google Search Console Tracking Report

**Audit Date:** 2026-12-03

---

## 1. Existing Analytics Setup Audited

- **Google Tag Manager (`GTM-K2FVW6KC`):** Installed in `pages/_document.tsx` (both inline `<head>` script and `<body>` `<noscript>` iframe).
- **Duplicate Tracking Check:** No duplicate GA4 `gtag.js` snippet exists in the codebase; all tracking flows cleanly through `GTM-K2FVW6KC`.
- **Gap Found:** Prior to this audit, the website pushed **zero custom events** into `window.dataLayer`. None of the key hospitality conversion actions (`phone_click`, `whatsapp_click`, `booking_click`, `room_search`, `event_form_start`, `generate_lead`) were measurable.

---

## 2. Conversion Event Tracking Implemented (`src/lib/analytics.ts`)

Implemented a central, SSR-safe `trackEvent()` helper that pushes standardized events to `window.dataLayer` (and `window.gtag` if defined) without adding duplicate scripts:

| Event Name | Trigger Location | Parameters Emitted | Duplicate Prevention |
| --- | --- | --- | --- |
| `phone_click` | `FloatingContact.tsx`, `Footer.tsx`, `pages/stay/[slug].tsx`, `pages/contact.tsx` | `phone_number`, `link_location` | Fires strictly on click |
| `whatsapp_click` | `FloatingContact.tsx`, `Footer.tsx`, `pages/contact.tsx`, `ContactForm.tsx` (handoff), `LeadMagnet.tsx` (handoff) | `link_location` | Fires strictly on click |
| `booking_click` | `Navbar.tsx` (desktop & mobile), `Footer.tsx`, `RoomCard.tsx`, `SearchWidget.tsx`, `pages/stay/[slug].tsx`, `pages/offers.tsx`, `BlogPostView.tsx` | `link_location`, `destination_url`, plus `room_name` or `offer_name` where applicable | Fires strictly on click |
| `room_search` | `SearchWidget.tsx` (`Search Rooms` button) | `check_in`, `check_out`, `nights`, `guests` | Fires strictly on search submit |
| `event_form_start` | `ContactForm.tsx`, `LeadMagnet.tsx` | `form_id`, `inquiry_type` | Guarded by `startedRef` boolean so it fires **at most once** per form session |
| `generate_lead` | `ContactForm.tsx`, `LeadMagnet.tsx` | `form_id`, `inquiry_type`, `method` (`api` or `whatsapp_handoff`) | Fires **only after** validation passes and submission/handoff executes (never on error) |

---

## 3. Required External Configuration (Account Access Needed)

Because GTM container `GTM-K2FVW6KC`, GA4 Property, and Google Search Console live in external Google accounts, the following steps **could not be performed from the codebase** and require account access:

### Google Tag Manager (`GTM-K2FVW6KC`) & GA4 Setup
1. Verify a **Google Tag (GA4 Measurement ID `G-XXXXXXXXXX`)** is published inside GTM `GTM-K2FVW6KC`.
2. Create **Custom Event Triggers** in GTM for:
   - `phone_click`
   - `whatsapp_click`
   - `booking_click`
   - `room_search`
   - `event_form_start`
   - `generate_lead`
3. Create **GA4 Event Tags** mapped to those 6 triggers and mark `generate_lead` (and optionally `booking_click` / `phone_click` / `whatsapp_click`) as **Key Events (Conversions)** in GA4.
4. **Cross-Domain Tracking (`bookone.io`):** Add `bookone.io` to GA4's **Configure your domains** list (and check if BookOne supports passing your GA4 Measurement ID / GTM container) so room bookings do not split sessions or trigger `bookone.io` self-referrals.

### Google Search Console Setup
1. Verify domain property (`sc-domain:baibhabresortsandconventions.com`) or URL-prefix property (`https://baibhabresortsandconventions.com/`).
2. Submit `https://baibhabresortsandconventions.com/sitemap.xml` and inspect indexing coverage (check for "Crawled - currently not indexed", duplicate canonical selection, or 404s).
3. Export Search Queries, Impressions, Clicks, CTR, and Average Position to validate the candidate keywords in `KEYWORD_MAPPING.md`.
4. Check Core Web Vitals, Mobile Usability, Manual Actions, and Security Issues tabs.
