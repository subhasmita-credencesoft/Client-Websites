import type { AssetKey } from './assets';

export interface HeroSlideData {
  id: string;
  /** Use "\n" for a line break. */
  title: string;
  image: AssetKey;
  /** CSS background-position-y */
  position: string;
  /** title font size in vw */
  size: number;
  /** title left in vw */
  left: number;
  /** extra top offset in vh (added to the 74px nav height) */
  top: number;
  lineHeight: number;
  caption: { heading: string; text: string };
}

export const HERO_SLIDES: HeroSlideData[] = [
  {
    id: 'welcome',
    title: 'WELCOME\nTO PURI',
    image: 'slide1',
    position: '62%',
    size: 7.4,
    left: 2.6,
    top: 3.2,
    lineHeight: 0.92,
    caption: {
      heading: 'Discover Puri',
      text: 'A budget-friendly stay a short walk from the Bay of Bengal, tucked behind the Lighthouse at Baliapanda.',
    },
  },
  {
    id: 'stay',
    title: 'FIND PLACE\nTO STAY',
    image: 'slide2',
    position: '55%',
    size: 7.4,
    left: 2.6,
    top: 3.2,
    lineHeight: 0.92,
    caption: {
      heading: 'Places to stay',
      text: 'See current room options and rates for your dates.',
    },
  },
  {
    id: 'explore',
    title: 'EXPLORE\nPURI',
    image: 'slide3',
    position: '40%',
    size: 8.8,
    left: 4.5,
    top: 4.2,
    lineHeight: 0.94,
    caption: {
      heading: 'Places to go',
      text: 'Jagannath Temple, golden sands, Konark and Chilika, all within easy reach.',
    },
  },
];

export interface HeroThumb {
  key: AssetKey;
  /** slide that lights this thumbnail */
  slide: number;
  label: string;
}

/** Top → bottom order in the right rail. */
export const HERO_THUMBS: HeroThumb[] = [
  { key: 'slide3', slide: 2, label: 'Explore Puri' },
  { key: 'slide2', slide: 1, label: 'Places to stay' },
  { key: 'slide1', slide: 0, label: 'Welcome' },
];
