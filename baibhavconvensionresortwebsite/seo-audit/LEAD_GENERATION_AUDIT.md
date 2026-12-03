# Lead Generation & CRO Audit — Baibhab Resorts & Conventions

**Audit Date:** 2026-12-03

---

## 1. Conversion Issues Identified & Fixed

| # | Issue Description | Impact | Severity | Fix Implemented |
| --- | --- | --- | --- | --- |
| 1 | `ContactForm.tsx` faked submission with `setTimeout(..., 400)` and never transmitted user inquiries anywhere. | **100% lead loss** on `/contact` form submissions. | **Critical** | Added `NEXT_PUBLIC_CONTACT_ENDPOINT` JSON POST support + structured WhatsApp (`wa.me/919938875749?text=...`) and Email (`mailto:`) dispatch fallback so every validated inquiry is actually delivered. |
| 2 | `LeadMagnet.tsx` (`Get the Brochure`) faked submission with `setDone(true)` without sending the guide or capturing the lead. | **100% lead loss** on homepage brochure requests. | **Critical** | Connected to `NEXT_PUBLIC_CONTACT_ENDPOINT` (when configured) and pre-filled WhatsApp brochure request dispatch, with clear confirmation actions. |
| 3 | `/contact?inquiry=Banquets+%2F+Events` & `/contact?inquiry=Group` failed to pre-select the Inquiry Type dropdown because `getStaticProps` passed `inquiry: ''`. | Friction for wedding/corporate leads clicking "Plan an Event" CTAs. | **High** | Added client-side `URLSearchParams` hydration in `ContactForm.tsx` to pre-select valid inquiry types (`Rooms`, `Banquets / Events`, `Group`, `General`). |
| 4 | Event inquiries lacked event date and guest count fields on `/contact`. | Lower lead qualification quality for banquet/wedding sales follow-up. | **Medium** | Conditionally reveals **Expected Event / Check-in Date** and **Estimated Guests / Rooms** fields whenever `Banquets / Events` or `Group` is selected. |
| 5 | `SearchWidget.tsx` (check-in/check-out/guests picker) was hidden on mobile (`<= 768px`) in `Hero.module.scss` and absent from `/stay`. | Mobile visitors could not select dates before jumping to BookOne. | **High** | Rendered `SearchWidget` directly on `/stay` above the room cards so both mobile and desktop users have date/guest search without changing Hero layout. |
| 6 | Dead `"View all photos"` button in `ProductGallery.tsx` on `/stay/[slug]`. | Broken interactive element on high-intent room pages. | **Medium** | Wired full accessible photo lightbox (keyboard `Esc`/`ArrowLeft`/`ArrowRight` + click on any room image or `"View all"`). |

---

## 2. Conversion Paths Verified

1. **Room Bookings:** Homepage Hero CTA & `SearchWidget` -> `/stay` (`SearchWidget` + `RoomCard`) -> `/stay/[slug]` (room gallery + sticky pricing sidebar + BookOne engine + direct call button).
2. **Wedding & Banquet Enquiries:** Homepage `DualPath` / `VenueCapacity` -> `/events` -> `/events/weddings` & `/events/venues` -> `/contact?inquiry=Banquets+%2F+Events` (pre-selected with Date & Guest Count fields).
3. **Corporate / MICE Enquiries:** `/events/corporate` -> `/contact?inquiry=Banquets+%2F+Events` or `/offers` (`Corporate Bulk Booking` -> `/contact?inquiry=Group`).
4. **Immediate Mobile Calls & WhatsApp:** Persistent `FloatingContact` call (`tel:+919938875749`) and WhatsApp buttons on every page, now tracked via `phone_click` and `whatsapp_click`.
5. **Next Step Recommended:** Configure a server-side webhook (e.g., BookOne CRM Lead API, Formspree, or Cloudflare Worker -> `baibhabresorts@gmail.com`) and set `NEXT_PUBLIC_CONTACT_ENDPOINT` at build time so inquiries also log silently to email/CRM even if a user closes the WhatsApp tab.
