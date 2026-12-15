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
  { key: 'premiumRoom03', title: 'Comfort, thoughtfully prepared', line: 'Guest room with tea service', chapter: 0 },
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
