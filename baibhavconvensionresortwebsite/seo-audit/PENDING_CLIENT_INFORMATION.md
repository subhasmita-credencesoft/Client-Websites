# Pending Client Information & Approvals

**Audit Date:** 2026-12-03

No business facts were invented during this audit. Where the codebase contained conflicting historical edits or unverified claims, items were standardized to the latest deliberate developer updates found in git history (`rooms.ts`, `venues.ts`, `facilities.ts`, `STAY_FAQS`) and flagged below for final client sign-off:

---

## 1. Business Facts Requiring Confirmation

1. **Room Pricing & Breakfast Inclusion:**
   - `src/data/rooms.ts` lists **Deluxe Room** at `₹1,500 / night` (13 rooms) and **Premium Room** at `₹1,905 / night` (11 rooms), while older FAQ/LLM copy said `₹2,500 / night` and `src/data/offers.ts` lists **Weekend Getaway Deal** at `From ₹6,500 / night` (`Stay 2 nights, 3rd night free`).
   - **Confirm:** Are `₹1,500` and `₹1,905` the current base rates? What is the exact verified price/terms for the Weekend Getaway Deal (`₹6,500`)? Is complimentary breakfast included in room rates or only on CP/package plans?
2. **Total Room Inventory:**
   - `src/data/rooms.ts` sums to **24 rooms** (`11` Premium + `13` Deluxe), `Hotel` schema previously listed `13`, and **Wedding Signature Package** in `src/data/offers.ts` advertises `30 guest rooms across categories`.
   - **Confirm:** Exact total sellable room count (`24` vs `30`).
3. **Check-in and Check-out Timings:**
   - `STAY_FAQS` specifies Check-in `4:00 AM to 12:00 AM` and Check-out `10:00 AM to 11:00 AM`, whereas earlier schema/`llms.txt` had `14:00` / `12:00`.
   - **Confirm:** Official standard check-in and check-out times.
4. **Parking Capacity:**
   - Commit `112782ca` updated parking to **50+ vehicles**, while several other pages still said **200+ vehicles** (now aligned to `50+`).
   - **Confirm:** Exact on-site parking capacity (`50+` vs `200+` cars/buses).
5. **Wedding & Venue Specs:**
   - Confirm final verified square footage, ceiling heights, and seated/floating capacities for `Royal Imperial Hall`, `Grand Green Lawn`, `Executive Boardroom`, and `Mangal Mini Hall`, plus Wedding Classic (`Starting ₹1,49,000`) and Wedding Signature (`Starting ₹4,25,000`) package prices.
6. **Exact Location Pin & Nearby Distances:**
   - Confirm exact GPS coordinates (`20.3844, 85.8603`), PIN code (`754001`), Google Business Profile Place ID / map embed URL, and road distances to **Chandi Mandir** (`6 km` vs `1 km` local temples) and **Nandankanan** (`~14 km`).

---

## 2. Content & Asset Approvals Needed

1. **Contact Form & Brochure Backend Endpoint:**
   - Provide a CRM/BookOne Lead API URL or email-forwarding webhook (`NEXT_PUBLIC_CONTACT_ENDPOINT`) if silent email/CRM storage is desired alongside WhatsApp/Email handoff.
2. **PDF Event Brochure File:**
   - Currently no downloadable PDF brochure exists in `public/`. Provide an official PDF brochure if visitors should download a file directly after submitting the `LeadMagnet` modal.
3. **Replacement of Stock Photos on Dining Pages:**
   - `src/data/dining.ts` and `pages/dining/baibhab-kitchen.tsx` use 6 Unsplash stock photos. Provide authentic photographs of Fusion Bites dishes and banquet catering setups.
4. **Cleanup of 70 Unused Files in `public/` (`~90+ MB`):**
   - Approve removal of unreferenced legacy images (especially `public/images/banner-baibhav-1.png` at `30.92 MB`, `public/images/puribeach.jpg` at `8.05 MB`, `public/fusionbitesdining.png` at `5.09 MB`, etc.) and approve WebP/AVIF compression of the 9 oversized (`0.69–2.02 MB`) active PNG/JPEG files.
5. **Google Business Profile, GA4, GTM & Search Console Access:**
   - Needed to verify live indexing, Search Console queries, GA4 key events, `bookone.io` cross-domain tracking, and Google Maps listing.
