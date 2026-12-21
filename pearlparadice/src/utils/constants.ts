import { Amenity, Highlight, Attraction, GalleryImage } from '@/types';
import { ROOMS } from '@/data/room';

export { ROOMS };

export const BOOKING_URL = 'https://bookone.io/Hotel-Pearl-Paradise?bookingEngine=true';

export const HOTEL = {
  name: 'Hotel Pearl Paradise',
  tagline: 'A Comfortable Stay Near Puri Beach',
  domain: 'https://hotelpearlparadise.in/',
};

export const AMENITIES: Amenity[] = [
  {
    icon: 'tabler:air-conditioning',
    title: 'Air Conditioning',
    description: 'Every room is fully air-conditioned for a cool, comfortable stay.',
  },
  {
    icon: 'tabler:wifi',
    title: 'Free Wi-Fi',
    description: 'Complimentary high-speed internet access throughout the property.',
  },
  {
    icon: 'tabler:device-tv',
    title: 'LED TV',
    description: 'Flat-screen televisions with popular channels in every room.',
  },
  {
    icon: 'tabler:bath',
    title: 'Hot Water',
    description: 'Geyser-equipped private bathrooms with round-the-clock hot water.',
  },
  {
    icon: 'tabler:bolt',
    title: 'Power Backup',
    description: 'Uninterrupted power backup so your comfort never takes a break.',
  },
  {
    icon: 'tabler:car',
    title: 'Parking',
    description: 'Convenient on-site parking for guests arriving by car.',
  },
  {
    icon: 'tabler:bell',
    title: 'Room Service',
    description: 'Attentive room service to take care of your needs during your stay.',
  },
  {
    icon: 'tabler:shield-check',
    title: '24/7 Security',
    description: 'CCTV surveillance and a secure premises for complete peace of mind.',
  },
];

export const HIGHLIGHTS: Highlight[] = [
  {
    value: '4.7★',
    title: 'Guest Rating',
    note: 'Based on 250+ verified guest reviews',
  },
  {
    value: '5 min',
    title: 'From Puri Beach',
    note: 'A short stroll to the sea beach',
  },
  {
    value: '3.5 km',
    title: 'Jagannath Temple',
    note: 'Easy access to the revered shrine',
  },
  {
    value: '28',
    title: 'Comfortable Rooms',
    note: 'Well-appointed AC rooms & categories',
  },
];

export const ATTRACTIONS: Attraction[] = [
  {
    name: 'Puri Beach',
    distance: '5 min walk',
    note: 'Golden sands and sunrise views, just steps from the hotel.',
  },
  {
    name: 'Shree Jagannath Temple',
    distance: '~3.5 km',
    note: 'One of the Char Dham pilgrimage sites, dedicated to Lord Jagannath.',
  },
  {
    name: 'Swargadwar Beach',
    note: 'A sacred stretch of shoreline steeped in history and devotion.',
  },
  {
    name: 'Puri Lighthouse',
    note: 'Panoramic coastal views from this iconic seaside landmark.',
  },
  {
    name: 'Blue Flag Beach',
    note: 'A certified clean and safe beach experience on the Puri coast.',
  },
  {
    name: 'Gundicha Temple',
    note: 'The garden house of Lord Jagannath, destination of the famous Rath Yatra.',
  },
  {
    name: 'Narendra Tank',
    note: 'The largest tank in Puri, surrounded by small shrines.',
  },
  {
    name: 'Konark Sun Temple',
    note: 'UNESCO World Heritage Site, perfect for a day trip from Puri.',
  },
];

export const HERO_SLIDES = [
  '/homehero1.jpg',
  '/frontdesk.jpg',
  '/homehero3.jpg',
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: '/front1.jpg',
    alt: 'Hotel Pearl Paradise welcoming lobby lounge',
    featured: true,
  },
  {
    src: '/homehero1.jpg',
    alt: 'Hotel Pearl Paradise exterior near Puri Beach',
  },
  {
    src: '/homehero2.jpg',
    alt: 'Classic Room interior at Hotel Pearl Paradise Puri',
  },
  {
    src: '/homehero3.jpg',
    alt: 'Comfortable queen bed with crisp linen',
  },
  {
    src: '/front1.jpg',
    alt: 'Relaxing outdoor seating area',
  },
  {
    src: '/homehero1.jpg',
    alt: 'Puri Beach shoreline near the hotel',
  },
  {
    src: '/front1.jpg',
    alt: 'In-room dining at Hotel Pearl Paradise',
  },
  {
    src: '/homehero2.jpg',
    alt: 'Golden sands of Baliapanda Sea Beach',
    wide: true,
  },
];

export const CONTACT_INFO = {
  location:
    'Plot No. 101 / 360-572, Near Krishna Sea Sight Resort, Sea Beach Road, Sipasarubali, Baliapanda, Puri, Odisha – 752002, India',
  locationSubtitle: 'Near Krishna Sea Sight Resort, Baliapanda, Puri',
  email: 'shakti1985.panigrahi@gmail.com',
  phone: '+91 70083 98136',
  instagram: 'https://www.instagram.com/hotel_pearl_paradise_puri/',
  facebook: 'https://www.facebook.com/pages/Hotel%20Paradise/1609165475788946/',
  checkInNote:
    'Check-in / check-out times may vary by booking platform. Please confirm at the time of reservation.',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Hotel+Pearl+Paradise,+Sea+Beach+Road,+Baliapanda,+Puri,+Odisha&output=embed',
};
