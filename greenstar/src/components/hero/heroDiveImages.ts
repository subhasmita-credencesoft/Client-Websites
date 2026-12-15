import type { AssetKey } from '@/data/assets';

export interface DiveImage {
  key: AssetKey;
  title: string;
  line: string;
  chapter: number;
}

/** Locally bundled Greenstar property photographs; looped into a deep-zoom ring. */
export const HERO_DIVE_IMAGES: DiveImage[] = [
  { key: 'airportPhoto2', title: 'A warm welcome', line: 'The Greenstar Inn · Airport Road', chapter: 0 },
  { key: 'airportPhoto3', title: 'Settle in', line: 'Comfort for your Bhubaneswar stay', chapter: 0 },
  { key: 'airportPhoto4', title: 'Room to unwind', line: 'A restful base near the airport', chapter: 0 },
  { key: 'hotel1', title: 'Stay with ease', line: 'Thoughtful everyday comforts', chapter: 1 },
  { key: 'hotel2', title: 'Find your pace', line: 'A little room to slow down', chapter: 1 },
  { key: 'hotel3', title: 'Make yourself at home', line: 'Simple, welcoming spaces', chapter: 1 },
  { key: 'hotel4', title: 'Choose your location', line: 'Airport Road or near SUM Hospital', chapter: 2 },
  { key: 'hotelHourly', title: 'Rest between plans', line: 'Flexible stays for your trip', chapter: 2 },
  { key: 'propPremium', title: 'Explore Bhubaneswar', line: 'The Greenstar Inn Premium · Shampur', chapter: 2 },
];

export const HERO_DIVE_CHAPTERS = [
  { label: '01 · Airport Road', title: 'Arrive.\nFeel at home.' },
  { label: '02 · A comfortable stay', title: 'Room to rest.\nSpace to reset.' },
  { label: '03 · Bhubaneswar', title: 'Stay close\nto what matters.' },
];
