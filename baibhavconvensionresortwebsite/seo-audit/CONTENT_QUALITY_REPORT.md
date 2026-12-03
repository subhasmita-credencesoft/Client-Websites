# Content Quality, Business Consistency & E-E-A-T Report

**Audit Date:** 2026-12-03

---

## 1. Business Information Audit & Resolution

Comparing every data module (`rooms.ts`, `venues.ts`, `facilities.ts`, `dining.ts`, `offers.ts`, `location.ts`, `faqs.ts`, `testimonials.ts`, `site.ts`), page files, JSON-LD schemas, and `llms.txt` / `llms-full.txt` uncovered multiple factual contradictions caused by incremental updates that left stale template values in secondary files:

| Data Point | Conflicting Values Discovered | Authoritative Codebase Evidence (Git History) | Action Taken | Client Confirmation Required? |
| --- | --- | --- | --- | --- |
| **Room Pricing** | `₹1,905` (Premium) / `₹1,500` (Deluxe) in `rooms.ts` vs `₹2,500` in `HOME_FAQS`, `BLOG_FAQS`, `llms-full.txt` | Commits `8839c7d`, `f38db5d`, `397e957` explicitly updated `rooms.ts` from `2500` to `1905` & `1500`. | Aligned `HOME_FAQS`, `BLOG_FAQS`, and `llms-full.txt` to `₹1,500` (Deluxe) and `₹1,905` (Premium). | **Yes** — Confirm live BookOne rates & whether `Weekend Getaway Deal` (`From ₹6,500 / night` in `offers.ts`) is accurate. |
| **Room Inventory** | `11` + `13` = `24` in `rooms.ts` vs `13` in `Hotel` schema (`index.tsx`, `schema.ts`) vs `30` in `Wedding Signature Package` (`offers.ts`) | `rooms.ts` (`11` Premium + `13` Deluxe = `24`). | Updated `PROPERTY_FACTS.totalRooms = 24` in `site.ts` and `schema.ts`. Left `offers.ts` (`30 guest rooms`) untouched for client verification. | **Yes** — Confirm exact room count (`24` vs `30`). |
| **Parking Capacity** | `50+` in `facilities.ts`, `amenities.tsx`, `HOME_FAQS`, `STAY_FAQS`, `BLOG_FAQS`, `testimonials.ts` vs `200+` in `Highlights.tsx`, `AMENITIES_FAQS`, `weddings.tsx`, `corporate.tsx`, `schema.ts`, `llms*.txt`, `AIAssistant.tsx` | Commit `112782ca` ("updated parking") explicitly changed `200+` to `50+`. | Standardized all files to `PROPERTY_FACTS.parkingVehicles` (`50+`). | **Yes** — Confirm physical parking lot capacity (`50+` vs `200+`). |
| **Check-in / Check-out** | `4:00 AM to 12:00 AM` / `10:00 AM to 11:00 AM` in `STAY_FAQS` vs `14:00` / `12:00` in `schema.ts`, `index.tsx`, `llms.txt` | Commit `ddf419f6ef` explicitly changed `STAY_FAQS` from `2:00 PM` / `11:00 AM` to `4:00 AM–12:00 AM` / `10:00 AM–11:00 AM`. | Aligned `PROPERTY_FACTS`, `schema.ts`, and `llms*.txt` to `04:00` / `11:00` and the documented windows. | **Yes** — Confirm whether check-in truly starts at 4:00 AM or 12:00 PM / 2:00 PM. |
| **Venue Dimensions & Capacities** | `Executive Boardroom` (`1000 sq ft / 30 / 50`) & `Mangal Mini Hall` (`2000 sq ft / 120 / 200`) in `venues.ts` vs `800 / 25 / 35` & `1500 / 60 / 100` in `llms*.txt` | Commits `276ef6b`, `c895112`, `a1d27fc` updated `venues.ts` directly. | Updated `llms.txt` and `llms-full.txt` to match `venues.ts`. | **Yes** — Final verification of all 4 venue dimensions & capacities. |
| **Breakfast Inclusion** | `HOME_FAQS` / `STAY_FAQS` / `BLOG_FAQS` claimed complimentary breakfast for every room, while `rooms.ts` & `RoomPage` sidebar only list `Free Wi-Fi and parking included` | `rooms.ts` & `stay/[slug].tsx` do not include breakfast in `amenities` or `perks`. | Updated `HOME_FAQS`, `STAY_FAQS`, `BLOG_FAQS` to accurately reflect Wi-Fi/parking and advise confirming meal plan on booking. | **Yes** — Confirm whether room-only vs CP (breakfast included) is standard. |
| **Chandi Mandir & Nandankanan Distances** | Chandi Mandir: `6 km` (`location.ts`) vs `within 1 km` (`LOCATION_FAQS`); Nandankanan: `~14 km` (`location.ts`) vs `20 km` (`llms-full.txt`) | `LOCATION_FAQS` carried over `within 1 km` from old `Local Temples` copy when edited in `41c47df`. | Clarified `LOCATION_FAQS` (`Maa Rautanee Pitha` within 1 km, `Chandi Mandir` ~6 km) and updated `llms-full.txt` (`~14 km`). | **Yes** — Confirm exact road distances. |

---

## 2. Grammar, Copy & Media Quality Fixes

- Fixed typos and punctuation errors:
  - `"an Fusion bites"` -> `"an in-house restaurant (Fusion Bites)"` (`faqs.ts`)
  - `"Fusion bites"` / `"Fusionbites"` -> `"Fusion Bites"` (`dining.ts`, `faqs.ts`, `baibhab-kitchen.tsx`, `AIAssistant.tsx`)
  - `"State  museum cuttack"` and trailing `..` (`faqs.ts`, `location.ts`)
  - `"Chandi mandir"` & `"chandi Temples & Heritage"` -> `"Chandi Mandir"` & `"Local Temples & Heritage"` (`location.ts`)
  - `"banquet banquets"` -> `"grand banquets"` (`facilities.ts`)
  - `"access, breakfast for two"` & `"lawn access"` -> `"lawn access, breakfast for two"` & `"Lawn access"` (`offers.ts`)
  - `" Double Bed"` leading space -> `"Double Bed"` (`rooms.ts`)
  - Missing em-dashes where double spaces existed (`venues.ts`, `facilities.ts`, `dining.ts`, `offers.ts`, `LocationAdvantage.tsx`, `AIAssistant.tsx`)
- Replaced duplicate `Luxury room.jpg` slots in `Premium Room` gallery and duplicate images in `Deluxe Room` gallery (`rooms.ts`) with genuine room/corridor/refreshment-station photos already stored in `public/newedit/`.
- **Important E-E-A-T Gaps Remaining (Require Client Input):**
  - Dining page (`dining.ts`, `baibhab-kitchen.tsx`) still uses Unsplash stock photos for 6 food cards instead of genuine Fusion Bites / Baibhab Kitchen dishes.
  - `TESTIMONIALS` in `testimonials.ts` has 4 static quotes without verified Google Review links or event case-study photos.
  - `Privacy Policy`, `Terms`, and `Cancellation Policy` carry `1 January 2026` dates—confirm legal/operational accuracy with management.
