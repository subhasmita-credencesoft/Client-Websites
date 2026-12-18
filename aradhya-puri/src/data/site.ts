/**
 * Single source of truth for hotel facts.
 * Edit this file to change contact details, rating and amenities everywhere.
 */
export const SITE = {
  name: 'Hotel Aradhya',
  logo: '/logo.png',
  shortName: 'Aradhya',
  tagline: 'A budget-friendly beachside stay in Puri',
  description:
    'Hotel Aradhya is a budget-friendly beachside hotel in Baliapanda, Puri, a short walk from the beach and behind the Lighthouse. Check availability and live room rates for your stay.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hotelaradhya.in',
  bookingUrl: 'https://bookone.io/Hotel-Aradhya-Puri?bookingEngine=true',
  phone: '+91 90408 59933',
  phoneHref: 'tel:+919040859933',
  whatsappNumber: '919040859933',
  address: {
    line1: 'Backside of Lighthouse Lane, Bali Sahi',
    line2: 'Baliapanda, New Marine Drive Road',
    city: 'Puri',
    state: 'Odisha',
    pin: '752001',
  },
  rating: 3.8,
  reviewCount: 152,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Aradhya+Puri+Odisha',
} as const;

export const FULL_ADDRESS = `${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.pin}`;

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type AmenityIcon = 'wifi' | 'ac' | 'parking' | 'service' | 'laundry' | 'desk';

export const NAV_LINKS = [
  { href: '/rooms', label: 'Rooms' },
  { href: '/experiences', label: 'Experiences' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/where-to-go', label: 'Where to go' },
  { href: '/contact', label: 'Contact Us' },
] as const;

export interface PageLink {
  href: string;
  label: string;
  blurb: string;
}

/** Every page, used by the full-screen menu, footer and sitemap. */
export const ALL_PAGES: PageLink[] = [
  { href: '/', label: 'Home', blurb: 'Welcome to Hotel Aradhya' },
  { href: '/rooms', label: 'Rooms', blurb: 'Rooms and live rates' },
  { href: '/experiences', label: 'Experiences', blurb: 'Sunrise, temples, Konark and more' },
  { href: '/gallery', label: 'Gallery', blurb: 'A look around' },
  { href: '/facilities', label: 'Facilities', blurb: 'Hotel services and nearby places' },
  { href: '/packages', label: 'Packages', blurb: 'Available room plans' },
  { href: '/where-to-go', label: 'Where to go', blurb: 'Places around Puri' },
  { href: '/how-to-reach', label: 'How to reach', blurb: 'By air, rail and road' },
  { href: '/reviews', label: 'Reviews', blurb: 'What guests say' },
  { href: '/faq', label: 'FAQ', blurb: 'Quick answers' },
  { href: '/about', label: 'About', blurb: 'Our story' },
  { href: '/contact', label: 'Contact Us', blurb: 'Call, visit or write' },
];
