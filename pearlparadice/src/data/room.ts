import { Room } from '@/types';

export const ROOMS: Room[] = [
  {
    id: 'classic-room',
    name: 'Classic Room',
    tagline: 'Smart, air-conditioned comfort minutes from Puri Beach',
    sqm: 9,
    bedType: 'Queen Bed',
    guests: 2,
    view: 'City View',
    currency: '₹',
    price: 1577,
    priceNote: 'Taxes & fees extra, as applicable.',
    description:
      'Our Classic Room offers air-conditioned comfort with a queen bed, LED TV, and a private bathroom with hot water and complimentary toiletries — everything you need for a relaxed stay near Puri Beach.',
    paragraphs: [
      'The Classic Room is designed around what matters most for a Puri getaway: a comfortable queen bed, cool air-conditioning after a day at the beach, and a spotless private bathroom with round-the-clock hot water.',
      'Step out of the hotel and you are minutes from the golden sands of Baliapanda Beach, with easy access to the Shree Jagannath Temple just 3.5 km away.',
    ],
    image:
      '/room2.jpg',
    gallery: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    ],
    features: [
      'Air conditioning',
      'Queen-size bed',
      'LED TV',
      'Private bathroom with geyser hot water',
      'Complimentary toiletries',
      'Daily housekeeping',
    ],
    amenities: ['Free Wi-Fi', 'Power Backup', 'Room Service'],
    perks: 'Ideal for: Couples & solo travellers',
    badge: 'Most Popular',
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    tagline: 'Comfortable and relaxing stay with modern amenities',
    bedType: 'King Bed',
    roomsCount: 9,
    guests: 2,
    currency: '₹',
    price: 1905,
    priceNote: 'Taxes & fees extra, as applicable.',
    description:
      'Premium Room features a private bathroom, TV, work desk, electric kettle, wardrobe, slippers, and complimentary toiletries, offering a comfortable and relaxing stay.',
    paragraphs: [
      'Designed for restful nights and productive mornings, the Premium Room pairs a plush king bed with a dedicated work desk and blackout curtains.',
      'Start your day with a hot shower in the private bathroom, brew fresh tea or coffee with the in-room electric kettle, and stay connected with complimentary Wi-Fi throughout your stay.',
    ],
    image:
      '/room3.jpg',
    gallery: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
    ],
    features: [
      'Private bathroom',
      'Flat-screen TV',
      'Work desk',
      'Electric kettle',
      'Wardrobe',
      'Slippers & complimentary toiletries',
    ],
    amenities: ['Free Wi-Fi', 'Parking', 'Room Service'],
    perks: 'Ideal for: Business & leisure travelers',
    badge: 'Popular',
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    tagline: 'Spacious and comfortable accommodation',
    bedType: 'Double Bed',
    roomsCount: 12,
    guests: 3,
    currency: '₹',
    price: 2400,
    priceNote: 'Taxes & fees extra, as applicable.',
    description:
      'Deluxe Room offers a spacious layout with a private bathroom, cozy seating area, TV, tea & coffee maker, wardrobe, slippers, and complimentary toiletries for a restful stay.',
    paragraphs: [
      'The Deluxe Room adds extra space to unwind after a day of sightseeing or temple visits, with a cozy seating corner beside large light-filled windows.',
      'Guests enjoy daily housekeeping, round-the-clock room service, and convenient parking right at the property.',
    ],
    image:
      '/room4.jpg',
    gallery: [
      '/room4.jpg',
      '/room5.jpg',
      '/room2.jpg',
    ],
    features: [
      'Private bathroom',
      'Cozy seating area',
      'Flat-screen TV',
      'Tea & coffee maker',
      'Wardrobe',
      'Complimentary toiletries',
    ],
    amenities: ['Free Wi-Fi', 'Parking', 'Room Service'],
    perks: 'Ideal for: Families & friends',
    badge: 'Great Value',
  },
];
