import { AMENITIES, CONTACT_INFO, HOTEL } from '@/utils/constants';
import { ROOMS } from '@/data/room';
import type { Room } from '@/types';

export const SITE_URL = 'https://hotelpearlparadise.in';

export const GEO_META = {
  region: 'IN-OR',
  placename: 'Puri, Odisha, India',
  latitude: 19.7867,
  longitude: 85.7995,
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOTEL_FAQS: FaqItem[] = [
  {
    question: 'How far is Hotel Pearl Paradise from Puri Beach?',
    answer:
      'Hotel Pearl Paradise is located on Sea Beach Road in Sipasarubali, Baliapanda, Puri — roughly a 5-minute walk from Puri Beach and the Baliapanda shoreline.',
  },
  {
    question: 'How far is Hotel Pearl Paradise from Shree Jagannath Temple?',
    answer:
      'The revered Shree Jagannath Temple is approximately 3.5 km from Hotel Pearl Paradise, making it a quick and convenient ride across town.',
  },
  {
    question: 'What room categories and rates are available?',
    answer:
      'We offer 28 air-conditioned rooms across three categories: Classic Room (from ₹1,577/night, Queen Bed), Premium Room (from ₹1,905/night, King Bed with work desk and electric kettle), and Deluxe Room (from ₹2,400/night, Double Bed with cozy seating area for up to 3 guests). Taxes and fees apply as applicable.',
  },
  {
    question: 'What facilities and amenities are included in a stay?',
    answer:
      'Every room features air conditioning, LED TV, private bathroom with geyser hot water, complimentary toiletries, and daily housekeeping, supported by free Wi-Fi, uninterrupted power backup, on-site parking, room service, and 24/7 CCTV security.',
  },
  // {
  //   question: 'Does the hotel host weddings, corporate retreats, or pilgrimage packages?',
  //   answer:
  //     'Yes. Hotel Pearl Paradise hosts Wedding Celebrations (up to 200 guests), Corporate Retreats (up to 80 guests), Birthday & Milestone Celebrations (up to 100 guests), and curated Jagannath Temple & Konark Sun Temple pilgrimage packages.',
  // },
  {
    question: 'How do I confirm check-in times and direct reservations?',
    answer:
      'Check-in and check-out times may vary by booking platform. You can submit a reservation request directly on our website or email reservations@hotelpearlparadise.in to confirm your stay details.',
  },
];

export const canonicalUrl = (path: string): string => {
  if (!path || path === '/') return `${SITE_URL}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean.replace(/\/+$/, '')}`;
};

export const buildHotelSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  '@id': `${SITE_URL}/#hotel`,
  name: HOTEL.name,
  description:
    'Hotel Pearl Paradise offers 28 comfortable AC rooms with free Wi-Fi, hot water, power backup, and parking on Sea Beach Road in Baliapanda, Puri — a 5-minute walk from Puri Beach and 3.5 km from Shree Jagannath Temple.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/pearlparadiselogo.jpg`,
  image: [
    `${SITE_URL}/homehero1.jpg`,
    `${SITE_URL}/frontdesk.jpg`,
    `${SITE_URL}/front1.jpg`,
    `${SITE_URL}/room2.jpg`,
  ],
  email: CONTACT_INFO.email,
  telephone: CONTACT_INFO.phone,
  sameAs: [CONTACT_INFO.instagram, CONTACT_INFO.facebook],
  priceRange: '₹1,577 – ₹2,400+',
  currenciesAccepted: 'INR',
  numberOfRooms: 28,
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Plot No. 101 / 360-572, Near Krishna Sea Sight Resort, Sea Beach Road, Sipasarubali, Baliapanda',
    addressLocality: 'Puri',
    addressRegion: 'Odisha',
    postalCode: '752002',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: GEO_META.latitude,
    longitude: GEO_META.longitude,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.7',
    bestRating: '5',
    reviewCount: '250',
  },
  amenityFeature: AMENITIES.map((item) => ({
    '@type': 'LocationFeatureSpecification',
    name: item.title,
    value: true,
  })),
  makesOffer: ROOMS.map((room) => ({
    '@type': 'Offer',
    name: room.name,
    url: `${SITE_URL}/stay/${room.id}`,
    priceCurrency: 'INR',
    price: room.price,
    availability: 'https://schema.org/InStock',
  })),
});

export const buildWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: HOTEL.name,
  url: `${SITE_URL}/`,
  publisher: {
    '@id': `${SITE_URL}/#hotel`,
  },
});

export const buildBreadcrumbSchema = (
  items: { name: string; path: string }[]
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: canonicalUrl(item.path),
  })),
});

export const buildFaqSchema = (faqs: FaqItem[] = HOTEL_FAQS) => ({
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
});

export const buildRoomSchema = (room: Room) => ({
  '@context': 'https://schema.org',
  '@type': 'HotelRoom',
  '@id': `${SITE_URL}/stay/${room.id}#room`,
  name: room.name,
  description: room.description,
  url: `${SITE_URL}/stay/${room.id}`,
  image: room.image.startsWith('http') ? room.image : `${SITE_URL}${room.image}`,
  bed: {
    '@type': 'BedDetails',
    typeOfBed: room.bedType,
  },
  ...(room.guests
    ? {
        occupancy: {
          '@type': 'QuantitativeValue',
          maxValue: room.guests,
          unitCode: 'C62',
        },
      }
    : {}),
  amenityFeature: [...room.features, ...(room.amenities ?? [])].map((feat) => ({
    '@type': 'LocationFeatureSpecification',
    name: feat,
    value: true,
  })),
  offers: {
    '@type': 'Offer',
    priceCurrency: 'INR',
    price: room.price,
    url: `${SITE_URL}/stay/${room.id}`,
    availability: 'https://schema.org/InStock',
  },
  containedInPlace: {
    '@id': `${SITE_URL}/#hotel`,
  },
});
