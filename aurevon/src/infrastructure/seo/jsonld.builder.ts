import { SITE } from '@infra/config/hotel.config';

const AMENITY_FEATURES = [
  'Air conditioning',
  'Flat screen TV',
  'Multi Cuisine Restaurant',
  'Free Parking',
  'CCTV In Public Areas',
  'Housekeeping',
];

export function buildHotelJsonLd() {
  const hotelId = `${SITE.url}/#hotel`;
  const websiteId = `${SITE.url}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Hotel',
        '@id': hotelId,
        name: SITE.name,
        alternateName: 'AGHE',
        description: SITE.description,
        url: `${SITE.url}/`,
        telephone: SITE.phone,
        email: SITE.email,
        logo: `${SITE.url}/logo.png`,
        image: [
          `${SITE.url}/og-image.png`,
          `${SITE.url}/aurovenonfront.avif`,
          `${SITE.url}/dininghall.avif`,
          `${SITE.url}/receptionfront.avif`,
        ],
        priceRange: '₹1,699 - ₹2,999',
        currenciesAccepted: 'INR',
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.area}`,
          addressLocality: SITE.address.city,
          addressRegion: SITE.address.state,
          postalCode: SITE.address.pin,
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE.geo.lat,
          longitude: SITE.geo.lng,
        },
        hasMap: SITE.mapsUrl,
        sameAs: [SITE.mapsUrl, SITE.bookingEngineUrl],
        amenityFeature: AMENITY_FEATURES.map((name) => ({
          '@type': 'LocationFeatureSpecification',
          name,
          value: true,
        })),
        potentialAction: {
          '@type': 'ReserveAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: SITE.bookingEngineUrl,
            actionPlatform: [
              'http://schema.org/DesktopWebPlatform',
              'http://schema.org/MobileWebPlatform',
            ],
          },
          result: {
            '@type': 'LodgingReservation',
            name: `Book a stay at ${SITE.name}`,
          },
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE.url}/`,
        name: SITE.name,
        publisher: {
          '@id': hotelId,
        },
      },
    ],
  };
}

export function buildRoomJsonLd(slug: string, roomName: string) {
  const roomUrl = `${SITE.url}/rooms/${slug}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HotelRoom',
        '@id': `${roomUrl}#room`,
        name: roomName,
        url: roomUrl,
        containedInPlace: {
          '@id': `${SITE.url}/#hotel`,
        },
        potentialAction: {
          '@type': 'ReserveAction',
          target: SITE.bookingEngineUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Rooms', item: `${SITE.url}/rooms/` },
          { '@type': 'ListItem', position: 3, name: roomName, item: roomUrl },
        ],
      },
    ],
  };
}

export function buildFaqJsonLd(faqs: ReadonlyArray<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: `${SITE.url}/faq/`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
