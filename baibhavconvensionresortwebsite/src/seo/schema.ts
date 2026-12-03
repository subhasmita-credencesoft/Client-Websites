import { PROPERTY_FACTS, SITE } from '@/config';
import { PolicyItem } from '@/types';

export function absolutizeSiteUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  const path = url.startsWith('/') ? url : `/${url}`;
  return `${SITE.domain}${encodeURI(path)}`;
}

export function createBreadcrumbSchema(
  items: { name: string; url?: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const element: Record<string, unknown> = {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
      };
      if (item.url) {
        element.item = item.url.startsWith('http')
          ? item.url
          : `${SITE.domain}${item.url.startsWith('/') ? item.url : `/${item.url}`}`;
      }
      return element;
    }),
  };
}

export function createOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.domain,
    logo: absolutizeSiteUrl('/images/baibhablogo-sm.webp'),
    email: SITE.emailGeneral,
    telephone: SITE.phoneReservations,
    address: {
      '@type': 'PostalAddress',
      ...PROPERTY_FACTS.postalAddress,
    },
    sameAs: [SITE.facebook, SITE.instagram],
  };
}

export function createWebPageSchema(options: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  const cleanPath = options.path === '/' ? '/' : options.path.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: options.name,
    description: options.description,
    url: `${SITE.domain}${cleanPath}`,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE.name,
      url: SITE.domain,
    },
  };
}

export function createFaqSchema(
  faqs: PolicyItem[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function createHotelSchema(pageUrl?: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['Hotel', 'LodgingBusiness'],
    name: SITE.name,
    legalName: SITE.legalName,
    url: pageUrl || SITE.domain,
    description: SITE.description,
    image: absolutizeSiteUrl(SITE.ogImage),
    telephone: SITE.phoneReservations,
    email: SITE.emailGeneral,
    priceRange: '₹₹',
    checkinTime: PROPERTY_FACTS.checkinTime,
    checkoutTime: PROPERTY_FACTS.checkoutTime,
    numberOfRooms: String(PROPERTY_FACTS.totalRooms),
    address: {
      '@type': 'PostalAddress',
      ...PROPERTY_FACTS.postalAddress,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: PROPERTY_FACTS.geo.latitude,
      longitude: PROPERTY_FACTS.geo.longitude,
    },
    hasMap: 'https://maps.google.com/?q=Phulnakhara+Bhubaneswar+Cuttack+NH16',
    sameAs: [SITE.facebook, SITE.instagram],
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
      {
        '@type': 'LocationFeatureSpecification',
        name: `Free Car & Bus Parking (${PROPERTY_FACTS.parkingVehicles} vehicles)`,
        value: true,
      },
      { '@type': 'LocationFeatureSpecification', name: '24/7 Power Backup', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'In-House Multi-Cuisine Restaurant', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Air Conditioning', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Banquet & Convention Halls', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Open-Air Wedding Lawns', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Driver Rest Area', value: true },
    ],
  };
}

export function createEventVenueSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'EventVenue',
    name: `${SITE.name} — Banquets & Lawns`,
    url: `${SITE.domain}/events/venues`,
    description:
      `Premier banquet halls, column-free convention spaces, and manicured open-air lawns accommodating up to ${PROPERTY_FACTS.maxEventGuests} guests on the Bhubaneswar–Cuttack corridor.`,
    image: absolutizeSiteUrl('/newedit/Luxurious Courtyard Entrance at Night.avif'),
    telephone: SITE.phoneEvents,
    maximumAttendeeCapacity: 1500,
    address: {
      '@type': 'PostalAddress',
      ...PROPERTY_FACTS.postalAddress,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: PROPERTY_FACTS.geo.latitude,
      longitude: PROPERTY_FACTS.geo.longitude,
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Column-Free 22ft Ceiling Hall', value: true },
      { '@type': 'LocationFeatureSpecification', name: '8,000 sq ft Manicured Lawn', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'In-Built LED Wall & Stage', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Dedicated Bridal & Groom Suites', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Weather-Backup Indoor Hall Guarantee', value: true },
      {
        '@type': 'LocationFeatureSpecification',
        name: `Dedicated Parking for ${PROPERTY_FACTS.parkingVehicles} Vehicles`,
        value: true,
      },
    ],
  };
}

export function createRestaurantSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Fusion Bites at Baibhab Resorts',
    url: `${SITE.domain}/dining`,
    image: absolutizeSiteUrl('/restaurantdining.png'),
    telephone: SITE.phoneReservations,
    servesCuisine: ['Odia', 'North Indian', 'South Indian', 'Continental', 'Vegetarian'],
    priceRange: '₹₹',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '12:30',
        closes: '15:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '19:30',
        closes: '23:00',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      ...PROPERTY_FACTS.postalAddress,
    },
  };
}
