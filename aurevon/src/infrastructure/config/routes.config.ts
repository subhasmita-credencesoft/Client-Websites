import type { NavLink, PageLink } from '@domain/hotel/entities';

export const NAV_LINKS: readonly NavLink[] = [
  { href: '/rooms', label: 'Rooms' },
  { href: '/experiences', label: 'Experiences' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/where-to-go', label: 'Where to go' },
  { href: '/contact', label: 'Contact Us' },
];

/** Every page, used by the full-screen menu, footer and sitemap. */
export const ALL_PAGES: readonly PageLink[] = [
  { href: '/', label: 'Home', blurb: 'Welcome to Aurevon Grand Hotel' },
  { href: '/rooms', label: 'Rooms', blurb: 'Comfortable air-conditioned rooms' },
  { href: '/experiences', label: 'Experiences', blurb: 'Temples, caves, museums and food' },
  { href: '/gallery', label: 'Gallery', blurb: 'A look around' },
  { href: '/facilities', label: 'Facilities', blurb: 'Everything included in your stay' },
  { href: '/packages', label: 'Packages', blurb: 'Business, family and long stays' },
  { href: '/where-to-go', label: 'Where to go', blurb: 'Places around Bhubaneswar' },
  { href: '/how-to-reach', label: 'How to reach', blurb: 'By rail, air and road' },
  { href: '/reviews', label: 'Reviews', blurb: 'What guests say' },
  { href: '/faq', label: 'FAQ', blurb: 'Quick answers' },
  { href: '/about', label: 'About', blurb: 'Our story' },
  { href: '/contact', label: 'Contact Us', blurb: 'Call, visit or write' },
];
