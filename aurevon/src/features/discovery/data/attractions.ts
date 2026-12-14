import type { AssetKey } from '@domain/ports/assets.port';

export interface Attraction {
  slug: string;
  name: string;
  distance: string;
  blurb: string;
  imageKey: AssetKey;
  imageWidth: number;
}

export const ATTRACTIONS: Attraction[] = [
  { slug: 'lingaraj-temple', name: 'Lingaraj Temple', distance: '≈ 12 km', blurb: 'The grandest temple of Bhubaneswar, an 11th-century Kalinga-style Shiva temple at the heart of the old city.', imageKey: 'lingaraj', imageWidth: 1200 },
  { slug: 'udayagiri-khandagiri', name: 'Udayagiri & Khandagiri Caves', distance: '≈ 14 km', blurb: 'Rock-cut caves with ancient carvings, set on twin hills with views over the city.', imageKey: 'udayagiri', imageWidth: 1200 },
  { slug: 'dhauli', name: 'Dhauli Shanti Stupa', distance: '≈ 16 km', blurb: 'A white peace pagoda on a hill beside the Ashokan edicts, calm at sunrise and sunset.', imageKey: 'dhauli', imageWidth: 700 },
  { slug: 'nandankanan', name: 'Nandankanan Zoological Park', distance: '≈ 22 km', blurb: 'A zoo and botanical garden in a forest, famous for its white tigers and a lake safari.', imageKey: 'nandankanan', imageWidth: 700 },
  { slug: 'puri', name: 'Puri', distance: '≈ 65 km', blurb: 'The Jagannath Temple and a long beach, an easy day trip along the coast road.', imageKey: 'puri', imageWidth: 1200 },
  { slug: 'konark', name: 'Konark Sun Temple', distance: '≈ 75 km', blurb: 'A UNESCO World Heritage chariot temple dedicated to the Sun, carved in stone.', imageKey: 'konark', imageWidth: 700 },
];
