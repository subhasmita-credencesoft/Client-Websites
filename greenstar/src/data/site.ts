/**
 * Single source of truth for hotel facts.
 * Source: thegreenstarinn.com (contact details, addresses, amenities, distances) and public
 * listings (Google, MakeMyTrip, Goibibo, Agoda, Booking.com, Tripadvisor) for ratings and rates.
 */
export interface Property {
  slug: string;
  name: string;
  /** short label used in chips */
  short: string;
  /** asset key for property logo */
  logo: 'logo';
  area: string;
  line1: string;
  line2: string;
  pin: string;
  phone: string;
  phoneHref: string;
  whatsappNumber?: string;
  email: string;
  hotelmatePropertyId: number;
  bookingEngineUrl: string;
  mapsUrl: string;
  about: string;
  checkIn: string;
  checkOut: string;
  features: string[];
  googleRating: { score: string; count: string };
}

export const PROPERTIES: Property[] = [
  {
    slug: 'the-greenstar-inn',
    name: 'The Greenstar Inn',
    short: 'Greenstar Inn',
    logo: 'logo',
    area: 'Near the airport',
    line1: 'Plot No. 223/8, Forest Park',
    line2: 'Near Biju Patnaik International Airport',
    pin: '751001',
    phone: '+91 95830 58480',
    phoneHref: 'tel:+919583058480',
    whatsappNumber: '919583058480',
    email: 'info@thegreenstarinn.com',
    hotelmatePropertyId: 424,
    bookingEngineUrl: 'https://bookone.io/the-green-star-inn-airport-rd?bookingEngine=true',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Greenstar+Inn+Plot+223%2F8+Forest+Park+Bhubaneswar',
    about: 'Catering to Indian nationals only, this casual budget hotel is in Bhubaneswar’s leafy Forest Park district. Biju Patnaik Park is a 16-minute walk away, and Biju Patnaik International Airport is about 1 km away.',
    checkIn: '12:00 PM',
    checkOut: '11:00 AM',
    features: ['Indian nationals only'],
    googleRating: { score: '3.7', count: '1,555' },
  },
  {
    slug: 'the-greenstar-inn-premium',
    name: 'The Greenstar Inn Premium',
    short: 'Greenstar Inn Premium',
    logo: 'logo',
    area: 'Near SUM Hospital',
    line1: 'Plot No. 789/1328, near SUM Hospital Road, Durga Madhab Nagar',
    line2: 'Shampur, Sampur',
    pin: '751029',
    phone: '+91 82490 93974',
    phoneHref: 'tel:+918249093974',
    email: 'thegreenstarinnsum@gmail.com',
    hotelmatePropertyId: 425,
    bookingEngineUrl: 'https://bookone.io/the-greenstar-inn-premium?bookingEngine=true',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Greenstar+Inn+Premium+Plot+789%2F1328+SUM+Hospital+Road+Durga+Madhab+Nagar+Shampur+Sampur+Odisha+751029',
    about: 'Less than a 5-minute walk from casual eateries, this budget hotel is about 4 km from the Udayagiri and Khandagiri Caves, 10 km from Lingaraja Temple, and 9 km from Bhubaneswar railway station.',
    checkIn: '12:00 PM',
    checkOut: '10:00 AM',
    features: ['Enhanced cleaning'],
    googleRating: { score: '4.6', count: '1,114' },
  },
];

export function isPropertySlug(slug?: string | null): slug is Property['slug'] {
  return Boolean(slug && PROPERTIES.some((property) => property.slug === slug));
}

export function getProperty(slug?: string | null): Property {
  return PROPERTIES.find((property) => property.slug === slug) ?? PROPERTIES[0];
}

export function getOtherProperty(slug?: string | null): Property {
  const current = getProperty(slug);
  return PROPERTIES.find((property) => property.slug !== current.slug) ?? PROPERTIES[0];
}

/**
 * Splits a URL pathname into its property prefix (if present) and normalized section path (`/` or `/rooms`, etc.).
 */
export function parsePropertyPath(pathname?: string | null): {
  property: Property | null;
  section: string;
  isPropertyScoped: boolean;
} {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/') return { property: null, section: '/', isPropertyScoped: false };
  const segments = clean.slice(1).split('/');
  const matched = PROPERTIES.find((property) => property.slug === segments[0]);
  if (!matched) {
    return { property: null, section: '/' + segments.join('/'), isPropertyScoped: false };
  }
  const rest = segments.slice(1).join('/');
  return {
    property: matched,
    section: rest ? `/${rest}` : '/',
    isPropertyScoped: true,
  };
}

/**
 * Builds an internal route scoped to the active property slug (preserving query strings and hashes).
 */
export function propertyHref(propertySlug: string, href: string): string {
  if (/^(https?:|mailto:|tel:|#)/i.test(href)) return href;
  const hashIndex = href.indexOf('#');
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';
  const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const queryIndex = withoutHash.indexOf('?');
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : '';
  const rawPath = (queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash) || '/';
  const cleanPath = rawPath.replace(/\/+$/, '') || '/';
  const { section } = parsePropertyPath(cleanPath);
  const slug = getProperty(propertySlug).slug;
  const scopedPath = section === '/' ? `/${slug}/` : `/${slug}${section}/`;
  return `${scopedPath}${query}${hash}`;
}

export const SITE = {
  name: 'The Greenstar Inn',
  shortName: 'Greenstar',
  tagline: 'Budget-friendly comfort in Bhubaneswar, by the airport and near SUM Hospital',
  description:
    'The Greenstar Inn offers two comfortable Bhubaneswar stays: near Biju Patnaik International Airport and near SUM Hospital, with air-conditioned rooms, Wi-Fi and restaurant service.',
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.thegreenstarinn.com').origin,
  bookingEngineUrl: PROPERTIES[0].bookingEngineUrl,
  // booking line (also the WhatsApp number)
  phone: '+91 95830 58480',
  phoneHref: 'tel:+919583058480',
  phone2: '+91 94374 36580',
  phone2Href: 'tel:+919437436580',
  phone2Label: 'Corporate bookings',
  whatsappNumber: '919583058480',
  email: 'info@thegreenstarinn.com',
  social: {
    facebook: 'https://www.facebook.com/greenstar.in',
    instagram: 'https://www.instagram.com/thegreenstarinn18',
    skyLantern: 'https://www.instagram.com/the_sky_lantern_bhubaneswar',
  },
  // primary address (the Premium property, listed first on the hotel website's booking form)
  address: {
    line1: 'Plot No. 789/1328, near SUM Hospital Road, Durga Madhab Nagar',
    line2: 'Shampur, Sampur',
    area: 'Shampur',
    city: 'Bhubaneswar',
    state: 'Odisha',
    pin: '751029',
  },
  mapsUrl: PROPERTIES[1].mapsUrl,
} as const;

export const BOOKING_ENGINE_URL = SITE.bookingEngineUrl;

export interface BookingSearchParams {
  fromDate: string;
  toDate: string;
  noOfRooms: number;
  noOfPersons: number;
  noOfAdults?: number;
  noOfChildren?: number;
}

/** Build a BookOne deep link; HotelMate availability uses the separate fromDate/noOf* API schema. */
export function bookingEngineLink(params?: BookingSearchParams, propertySlug = PROPERTIES[0].slug): string {
  const property = PROPERTIES.find((item) => item.slug === propertySlug) ?? PROPERTIES[0];
  const url = new URL(property.bookingEngineUrl);
  if (params) {
    const [year, month, day] = params.fromDate.split('-');
    const start = Date.parse(`${params.fromDate}T00:00:00Z`);
    const end = Date.parse(`${params.toDate}T00:00:00Z`);
    const nights = Number.isFinite(start) && Number.isFinite(end) && end > start
      ? Math.round((end - start) / 86400000)
      : 1;
    const adults = params.noOfAdults ?? params.noOfPersons;
    const children = params.noOfChildren ?? Math.max(0, params.noOfPersons - adults);

    url.searchParams.set('checkinDay', day ?? '');
    url.searchParams.set('checkinMonth', month ?? '');
    url.searchParams.set('checkinYear', year ?? '');
    url.searchParams.set('nights', String(nights));
    url.searchParams.set('numRooms', String(params.noOfRooms));
    url.searchParams.set('numGuests', String(params.noOfPersons));
    url.searchParams.set('numAdults', String(adults));
    url.searchParams.set('Children', String(children));
  }
  return url.toString();
}

export const FULL_ADDRESS = PROPERTIES.map((p) => `${p.name}: ${p.line1}, ${p.line2}, Bhubaneswar ${p.pin}`).join(' · ');


export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type AmenityIcon =
  | 'wifi'
  | 'ac'
  | 'parking'
  | 'service'
  | 'laundry'
  | 'desk'
  | 'food'
  | 'doctor'
  | 'cab'
  | 'tv'
  | 'banquet'
  | 'power'
  | 'card'
  | 'coffee'
  | 'safety';

export interface Amenity {
  icon: AmenityIcon;
  label: string;
}

/** Shown on the room detail page (3 × 2 grid). */
export const AMENITIES: Amenity[] = [
  { icon: 'ac', label: 'Air-conditioned' },
  { icon: 'wifi', label: 'Free Wi-Fi' },
  { icon: 'tv', label: 'Satellite TV' },
  { icon: 'food', label: 'In-house restaurant' },
  { icon: 'parking', label: 'Free parking' },
  { icon: 'power', label: 'Power backup' },
];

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
  { href: '/', label: 'Home', blurb: 'Welcome to The Greenstar Inn' },
  { href: '/rooms', label: 'Rooms', blurb: 'Two hotels, airport and SUM Hospital' },
  { href: '/experiences', label: 'Experiences', blurb: 'Caves, temples, the coast and food' },
  { href: '/gallery', label: 'Gallery', blurb: 'A look around' },
  { href: '/facilities', label: 'Facilities', blurb: 'Everything included in your stay' },
  { href: '/packages', label: 'Packages', blurb: 'Airport, hospital, family and long stays' },
  { href: '/where-to-go', label: 'Where to go', blurb: 'Places around Bhubaneswar' },
  { href: '/how-to-reach', label: 'How to reach', blurb: 'By rail, air and road' },
  { href: '/reviews', label: 'Reviews', blurb: 'What guests say' },
  { href: '/faq', label: 'FAQ', blurb: 'Quick answers' },
  { href: '/about', label: 'About', blurb: 'Our story' },
  { href: '/contact', label: 'Contact Us', blurb: 'Call, visit or write' },
];
