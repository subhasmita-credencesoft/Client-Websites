# Local SEO Report — Baibhab Resorts & Conventions

**Audit Date:** 2026-12-03

---

## 1. NAP (Name, Address, Phone) Consistency

| Field | Value in `src/data/site.ts` & Schemas | Consistency Across Website |
| --- | --- | --- |
| **Name** | `Baibhab Resorts & Conventions` | Consistent across `Seo.tsx`, `Footer.tsx`, `schema.ts`, `llms.txt`. |
| **Address** | `Near Phulnakhara Flyover, Bhubaneswar–Cuttack Highway (NH-16), Phulnakhara, Khordha, Odisha 754001, India` | Consistent across `index.tsx`, `contact.tsx`, `schema.ts`, `llms.txt`. (Postal code `754001` should be confirmed by client.) |
| **Phone / WhatsApp** | `+91 9938875749` (`919938875749`) | Consistent across header/footer/floating contact/contact page/JSON-LD. |
| **Email** | `baibhabresorts@gmail.com` | Consistent across all pages & JSON-LD. (Note: Using a custom domain email like `reservations@baibhabresortsandconventions.com` would further improve trust.) |
| **Coordinates** | `20.3844, 85.8603` | Used in `<meta name="geo.position">` and JSON-LD `GeoCoordinates` — requires client verification of the exact gate pin on Google Maps. |

---

## 2. Local Search Signals Implemented

- **Geo Meta Tags (`Seo.tsx`):** `geo.region` (`IN-OR`), `geo.placename` (`Phulnakhara, Bhubaneswar, Cuttack, Odisha`), `geo.position`, and `ICBM`.
- **Local Entity Schema (`src/lib/schema.ts`):** `Hotel` + `LodgingBusiness`, `EventVenue`, and `Restaurant` all share unified `PROPERTY_FACTS.postalAddress` and `PROPERTY_FACTS.geo`.
- **Phulnakhara / Nakhara Twin-City Relevance:** `/location` covers highway exits from Bhubaneswar, Cuttack, and Biju Patnaik International Airport, plus proximity clusters (IMS & SUM Hospital Campus II, HCG Panda Cancer Hospital, DPS Kalinga, EAST, St. Xavier's, local temples, Pahala, and Esplanade One Mall).
- **Cleaned `sameAs` Social Graph:** Removed Instagram UTM tracking query string from `SITE.facebook` in `site.ts`.

---

## 3. Google Maps Embed & GBP Recommendations (External Access Required)

- **Current Map Embeds (`pages/location.tsx` & `pages/contact.tsx`):**
  - Both currently embed `https://www.google.com/maps?q=Phulnakhara%20Cuttack%20Bhubaneswar%20NH16&output=embed`, which pins the **general Phulnakhara area** rather than the exact **Baibhab Resorts & Conventions** Google Business Profile listing!
  - **Recommended Action:** Replace `MAP_EMBED`, `DIRECTIONS_URL`, and `hasMap` with the verified Google Business Profile Place URL / CID embed once obtained from the client's GBP dashboard.
- **Google Business Profile (GBP) Checklist:**
  - Verify primary category (`Resort hotel` / `Banquet hall` / `Hotel`) and secondary categories (`Wedding venue`, `Conference center`, `Restaurant`).
  - Ensure GBP website URL points to `https://baibhabresortsandconventions.com/` (exact canonical, no UTM breakage).
  - Sync GBP check-in/out times, room pricing, amenities (`50+` parking or verified count), and phone (`+91 9938875749`) with the website.
  - Upload genuine exterior, Royal Imperial Hall, Grand Green Lawn, Premium/Deluxe Room, and Fusion Bites photos to GBP.
  - Collect genuine guest reviews via post-stay/post-event WhatsApp follow-ups (never generate fake reviews).
