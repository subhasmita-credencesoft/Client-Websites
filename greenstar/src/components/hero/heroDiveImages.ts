import type { AssetKey } from '@/data/assets';

export interface DiveImage {
  key: AssetKey;
  title: string;
  line: string;
  chapter: number;
}

/** The current Premium photo sequence, shown in this exact order by the scroll hero. */
export const HERO_DIVE_IMAGES: DiveImage[] = [
  { key: 'premiumHeroOpening', title: 'The Greenstar Inn Premium', line: 'The Premium hotel | Bhubaneswar', chapter: 0 },
  { key: 'premiumRoom01', title: 'A room to settle into', line: 'Premium guest room | Shampur', chapter: 0 },
  { key: 'premiumRoom02', title: 'A little more room to unwind', line: 'Another view at The Greenstar Inn Premium', chapter: 0 },
  { key: 'premiumRoom03', title: 'Comfort, thoughtfully prepared', line: 'Suite room | Shampur', chapter: 0 },
  { key: 'premiumReception', title: 'A warm welcome', line: 'Reception | The Greenstar Inn Premium', chapter: 1 },
  { key: 'premiumLift', title: 'Arrive with ease', line: 'The Premium lobby', chapter: 1 },
  { key: 'premiumHall', title: 'Room to find your pace', line: 'The Greenstar Inn Premium | Shampur', chapter: 1 },
  { key: 'propPremium', title: 'Stay close to what matters', line: 'Durga Madhab Nagar | Bhubaneswar', chapter: 1 },
  { key: 'skyLanternDay', title: 'Make time for a meal', line: 'Sky Lantern | The Premium hotel', chapter: 2 },
  { key: 'skyLanternEvening', title: 'Let the evening linger', line: 'An evening at Sky Lantern', chapter: 2 },
];

export const HERO_DIVE_CHAPTERS = [
  { label: '01 | The Premium stay', title: 'Room to rest.\nSpace to reset.' },
  { label: '02 | Thoughtful details', title: 'A warmer welcome.\nA little more ease.' },
  { label: '03 | Sky Lantern', title: 'Come together.\nStay a little longer.' },
];

export const AIRPORT_HERO_DIVE_IMAGES: DiveImage[] = [
  { key: 'airportFront:2', title: 'A calm stay by the airport', line: 'The Greenstar Inn | Forest Park', chapter: 0 },
  { key: 'hotel1', title: 'Settle in and slow down', line: 'Classic room | Airport Road', chapter: 0 },
  { key: 'hotel2', title: 'Comfort for the journey', line: 'Guest room | The Greenstar Inn', chapter: 0 },
  { key: 'hotel3', title: 'Room to unwind', line: 'Deluxe twin room | Forest Park', chapter: 1 },
  { key: 'hotel4', title: 'A warm welcome', line: 'The Greenstar Inn | Bhubaneswar', chapter: 1 },
  { key: 'airportFront:1', title: 'Stay close to your flight', line: 'About 1 km from the airport', chapter: 2 },
];

export const AIRPORT_HERO_DIVE_CHAPTERS = [
  { label: '01 | The airport stay', title: 'Arrive with ease.\nRest with comfort.' },
  { label: '02 | A thoughtful stay', title: 'Space to settle.\nTime to recharge.' },
  { label: '03 | Forest Park', title: 'A comfortable base.\nClose to the city.' },
];

export const BRAND_HERO_DIVE_IMAGES: DiveImage[] = [
  { key: 'airportFront:2', title: 'The Greenstar Inn · Airport', line: 'Forest Park · 1 km from Airport', chapter: 0 },
  { key: 'premiumHeroOpening', title: 'The Greenstar Inn Premium', line: 'Near SUM Hospital · Shampur', chapter: 0 },
  { key: 'brandDining', title: 'Sky Lantern Dining', line: 'All-day dining · Bhubaneswar', chapter: 1 },
  { key: 'premiumRoom01', title: 'Premium Guest Rooms', line: 'The Greenstar Inn Premium | Shampur', chapter: 1 },
  { key: 'brandPremiumEvening', title: 'The Greenstar Inn Premium', line: 'Evening facade · Shampur', chapter: 2 },
  { key: 'skyLanternEvening', title: 'Dinner at Sky Lantern', line: 'Open-air terrace | Premium hotel', chapter: 2 },
];

export const BRAND_HERO_DIVE_CHAPTERS = [
  { label: '01 | Two Bhubaneswar stays', title: 'Airport Road &\nSUM Hospital.' },
  { label: '02 | Thoughtful comfort', title: 'Two hotels.\nOne warm welcome.' },
  { label: '03 | Rest & dine', title: 'Space to unwind.\nClose to what matters.' },
];
