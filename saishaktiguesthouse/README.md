# Sai Shakti Guest House — Bhubaneswar

Reconstructed, production-ready Next.js (App Router, TypeScript, Redux Toolkit, CSS Modules) website for **Sai Shakti Guest House**, Saheed Nagar, Bhubaneswar (`https://saishaktiguesthouse.in/`).

## Tech Stack

- **Framework:** Next.js `14.2.35` (App Router)
- **Language:** TypeScript `^5.6.3`
- **UI Library:** React `^18.3.1`
- **State Management:** `@reduxjs/toolkit` + `react-redux`
- **Icons:** `@iconify/react` (Lucide icon set)
- **Typography:** `next/font/google` (`Urbanist`, `Gilda Display`)
- **Styling:** Global styles (`src/app/globals.css`) + scoped CSS Modules (`*.module.css`)

## Project Structure

```text
src/
  app/
    about/                 # About page (/about)
    amenities/             # Amenities & facilities (/amenities)
    contact/               # Contact & booking enquiry (/contact)
    faq/                   # Frequently asked questions (/faq)
    gallery/               # Categorized photo gallery + lightbox (/gallery)
    nearby/                # Nearby places & distances (/nearby)
    privacy-policy/        # Privacy Policy (/privacy-policy)
    rooms/                 # Rooms & details (/rooms)
    terms-and-conditions/  # Terms & Conditions (/terms-and-conditions)
    globals.css            # Global design tokens, palette, buttons & scrollbar styles
    icon.jpg               # App favicon
    layout.tsx             # RootLayout (fonts, metadata, StoreProvider, CustomCursor, shell)
    not-found.tsx          # Custom 404 page
    page.tsx               # Home page (/)
    robots.ts              # Dynamic robots.txt
    sitemap.ts             # Dynamic sitemap.xml
  components/
    common/                # CustomCursor, Depth4D, Reveal, ScrollProgress, StoreProvider, TiltCard
    layout/                # Navbar, Footer, MobileBottomBar
    sections/              # Hero, HeroSearchBar, Welcome, RoomsSection, WhyChooseUs,
                           # AmenitiesPreview, LocationMap, NearbyPlaces, GallerySection,
                           # Testimonials, FAQSection, BookingCTA, ContactSection, SubPageHero
  config/
    site.ts                # Centralized property details, room/amenity/FAQ/gallery/nearby data
  lib/
    seo.ts                 # Shared JSON-LD Hotel schema builder
  store/
    slices/                # uiSlice, gallerySlice, contactSlice, bookingSlice
    hooks.ts               # Typed useAppDispatch & useAppSelector
    store.ts               # Redux store configuration
  types/
    index.ts               # Shared TypeScript interfaces
public/
  images/                  # Recovered property & Bhubaneswar landmark photography
  saishaktilogo.jpeg       # Guest house brand logo
out/                       # Generated static site for Hostinger
```

## Setup & Local Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and update as needed:

   ```bash
   cp .env.example .env.local
   ```

   - `NEXT_PUBLIC_SITE_URL`: Canonical site URL (defaults to `https://saishaktiguesthouse.in`).
   - `NEXT_PUBLIC_ENQUIRY_ENDPOINT`: Optional POST endpoint (e.g. Formspree, custom API route, or CRM webhook) to receive JSON booking enquiries. When left blank, the contact form performs client-side validation and transitions safely to a confirmation view with a pre-filled WhatsApp booking message fallback.

3. **Run development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Typecheck & lint:**

   ```bash
   npm run typecheck
   npm run lint
   ```

## Production Build & Deployment

### Hostinger static hosting

Run `npm run build` from the project root. Next.js regenerates `out/` on every successful build. Keep custom files in `public/` so they survive rebuilds.

Upload the contents of `out/` to the domain's `public_html/` directory, including `_next/` and the hidden `.htaccess` file. Ensure `public_html/index.html` is at the document root. Merge existing hosting rules if needed. Open /rooms and /contact directly to check clean URLs.

Use `npm run dev` for development. Static hosting does not require a Node.js server or `next start`.
