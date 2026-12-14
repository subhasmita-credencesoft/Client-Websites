import type { AssetKey } from '@domain/ports/assets.port';

export interface StayPackage {
  slug: string;
  name: string;
  tagline: string;
  nights: string;
  image: AssetKey;
  width: number;
  perks: string[];
}

export const PACKAGES: StayPackage[] = [
  {
    slug: 'business-stay',
    name: 'Business Stay',
    tagline: 'A reliable base for work trips.',
    nights: '1+ nights',
    image: 'room1',
    width: 1400,
    perks: ['Classic & Deluxe options', 'Housekeeping', 'Free Parking', 'Live rates on BookOne'],
  },
  {
    slug: 'family-stay',
    name: 'Family Stay',
    tagline: 'Room to relax between sightseeing days.',
    nights: '2+ nights',
    image: 'room3',
    width: 1400,
    perks: ['Suite & Deluxe rooms up to 4 guests', 'Multi Cuisine Restaurant', 'Near temple & cave sights', 'Instant online booking'],
  },
  {
    slug: 'long-stay',
    name: 'Long Stay',
    tagline: 'Settle in for a week or more.',
    nights: '5+ nights',
    image: 'room2',
    width: 1400,
    perks: ['Air conditioning', 'Daily Housekeeping', 'Room Service', 'Direct booking on BookOne'],
  },
  {
    slug: 'events-groups',
    name: 'Events & Groups',
    tagline: 'Multi-room stays for out-of-town guests.',
    nights: 'Custom',
    image: 'slide2',
    width: 1200,
    perks: ['Multiple Classic, Deluxe & Suite rooms', 'Multi Cuisine Restaurant', 'Free Parking', 'Instant availability check'],
  },
];
