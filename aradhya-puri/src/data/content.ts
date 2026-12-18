import type { AssetKey } from './assets';

export interface Attraction {
  slug: string;
  name: string;
  distance: string;
  blurb: string;
  imageKey: AssetKey;
}

/** Distances are approximate and measured from Puri / Baliapanda. */
export const ATTRACTIONS: Attraction[] = [
  {
    slug: 'puri-beach',
    name: 'Puri Beach',
    distance: 'Short walk',
    blurb: 'Golden sands and the Bay of Bengal at your doorstep. Best at sunrise, when fishermen haul in their nets.',
    imageKey: 'destination1',
  },
  {
    slug: 'jagannath-temple',
    name: 'Shree Jagannath Temple',
    distance: 'Short auto ride',
    blurb: 'One of the four Char Dham pilgrimage sites and the spiritual heart of Puri. Non-Hindus may view it from nearby vantage points.',
    imageKey: 'destination3',
  },
  {
    slug: 'puri-lighthouse',
    name: 'Puri Lighthouse',
    distance: 'Next door',
    blurb: 'Right beside the hotel. Climb for a sweeping view across the coast and the town.',
    imageKey: 'destination1',
  },
  {
    slug: 'raghurajpur',
    name: 'Raghurajpur Heritage Village',
    distance: '≈ 14 km',
    blurb: 'A village of artisans known for pattachitra paintings, palm-leaf engravings and masks.',
    imageKey: 'destination2',
  },
  {
    slug: 'konark',
    name: 'Konark Sun Temple',
    distance: '≈ 35 km',
    blurb: 'The 13th-century UNESCO World Heritage chariot temple, a half-day trip along the Marine Drive.',
    imageKey: 'destination3',
  },
  {
    slug: 'chilika',
    name: 'Chilika Lake',
    distance: '≈ 50 km',
    blurb: "Asia's largest brackish-water lagoon, famous for migratory birds and Irrawaddy dolphins.",
    imageKey: 'destination1',
  },
];

export type HighlightIcon = 'waves' | 'wallet' | 'smile' | 'comfort';

export interface Highlight {
  icon: HighlightIcon;
  title: string;
  text: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    icon: 'waves',
    title: 'Steps from the sea',
    text: 'A short walk to Puri Beach from Baliapanda, with the Lighthouse as your landmark.',
  },
  {
    icon: 'wallet',
    title: 'Honest budget rates',
    text: 'Compare room rates for your dates and party size.',
  },
  {
    icon: 'smile',
    title: 'Friendly staff',
    text: 'Guests regularly single out the welcoming team as the best part of their stay.',
  },
  {
    icon: 'comfort',
    title: 'Everyday comforts',
    text: 'Check the facilities listed for each room before booking.',
  },
];

export interface FeedbackTheme {
  title: string;
  text: string;
}

export const FEEDBACK_THEMES: FeedbackTheme[] = [
  { title: 'Friendly staff', text: 'The team is the most-mentioned highlight in guest reviews.' },
  { title: 'Close to the beach', text: 'Guests value being a short walk from the sea at Baliapanda.' },
  { title: 'Budget friendly', text: 'Good value for travellers who want an affordable stay near the coast.' },
];
