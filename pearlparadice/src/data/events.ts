import { HotelEvent } from '@/types';

export const EVENTS: HotelEvent[] = [
  {
    id: 'wedding-celebrations',
    title: 'Wedding Celebrations',
    category: 'wedding',
    description:
      'Host your dream wedding at Hotel Pearl Paradise. Our team crafts unforgettable ceremonies with personalised décor, catering, and seamless coordination — just minutes from Puri Beach.',
    highlights: [
      'Customised wedding décor & themes',
      'In-house catering with multi-cuisine menus',
      'Dedicated event coordinator',
      'Guest accommodation packages',
      'Beach-side ceremony options',
    ],
    capacity: 'Up to 200 guests',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80',
    badge: 'Most Popular',
  },
  {
    id: 'corporate-retreats',
    title: 'Corporate Retreats',
    category: 'corporate',
    description:
      'Elevate your next corporate event with our professional meeting spaces and team-building packages. Combining business with the serenity of Puri for productive outcomes.',
    highlights: [
      'Fully equipped meeting rooms',
      'AV equipment & Wi-Fi',
      'Team-building beach activities',
      'Customised meal plans',
      'Nearby sightseeing excursions',
    ],
    capacity: 'Up to 80 guests',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
    badge: 'Professional',
  },
  {
    id: 'birthday-parties',
    title: 'Birthday & Celebrations',
    category: 'celebration',
    description:
      'Celebrate life\'s special moments with us. From intimate gatherings to grand parties, we create the perfect setting for birthdays, anniversaries, and milestones.',
    highlights: [
      'Themed decoration packages',
      'Custom cake arrangements',
      'DJ & entertainment options',
      'Photo-ready setups',
      'Special room rates for guests',
    ],
    capacity: 'Up to 100 guests',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80',
    badge: 'Festive',
  },
  {
    id: 'pilgrimage-packages',
    title: 'Pilgrimage Packages',
    category: 'pilgrimage',
    description:
      'A sacred journey deserves a peaceful stay. Our curated pilgrimage packages include temple visits, guided tours, and comfortable accommodation near the holy Jagannath Temple.',
    highlights: [
      'Guided Jagannath Temple visit',
      'Konark Sun Temple day trip',
      'Comfortable AC accommodation',
      'Vegetarian meal options',
      'Temple darshan assistance',
    ],
    capacity: 'All group sizes',
    image: 'https://images.unsplash.com/photo-1545128485-c4802ba18662?w=1200&q=80',
    badge: 'Spiritual',
  },
];

export const EVENT_CATEGORIES = [
  { id: 'all', label: 'All Events' },
  { id: 'wedding', label: 'Weddings' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'celebration', label: 'Celebrations' },
  { id: 'pilgrimage', label: 'Pilgrimage' },
] as const;
