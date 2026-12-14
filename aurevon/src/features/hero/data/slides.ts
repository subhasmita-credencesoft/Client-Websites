import type { AssetKey } from '@domain/ports/assets.port';

export interface HeroSlideData {
  id: string;
  title: string;
  image: AssetKey;
  position: string;
  size: number;
  left: number;
  top: number;
  lineHeight: number;
  caption: { heading: string; text: string };
}

export const HERO_SLIDES: HeroSlideData[] = [
  {
    id: 'welcome',
    title: 'WELCOME TO\nAUREVON',
    image: 'slide1',
    position: '45%',
    size: 9.6,
    left: 2.6,
    top: 3.2,
    lineHeight: 0.95,
    caption: {
      heading: 'Discover Bhubaneswar',
      text: 'A grand, comfortable stay at 2nd Floor, Plot No-380/2465, AIIMS Road, near Biju Patnaik State Police Academy.',
    },
  },
  {
    id: 'stay',
    title: 'STAY WITH EASE',
    image: 'slide2',
    position: '50%',
    size: 8.25,
    left: 2.6,
    top: 3.2,
    lineHeight: 0.9,
    caption: {
      heading: 'Rooms & dining',
      text: "Comfortable air-conditioned rooms, multi-cuisine dining and Wi-Fi. Ask the front desk for today's rate.",
    },
  },
  {
    id: 'explore',
    title: 'EXPLORE\nBHUBANESWAR',
    image: 'slide3',
    position: '35%',
    size: 9.6,
    left: 7,
    top: 5,
    lineHeight: 0.95,
    caption: {
      heading: 'Places to go',
      text: 'The temple city, ancient caves and the coast within reach. Ask the front desk to help you plan.',
    },
  },
];

export interface HeroThumb {
  key: AssetKey;
  slide: number;
  label: string;
}

export const HERO_THUMBS: HeroThumb[] = [
  { key: 'thumbTuk', slide: 2, label: 'Explore Bhubaneswar' },
  { key: 'thumbMarket', slide: 1, label: 'Places to stay' },
  { key: 'thumbArun', slide: 0, label: 'Welcome' },
];
