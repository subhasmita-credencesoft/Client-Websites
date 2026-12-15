import type { AssetKey } from './assets';

export interface Attraction {
  slug: string;
  name: string;
  distance: string;
  blurb: string;
  imageKey: AssetKey;
  imageWidth: number;
}

/**
 * Distances and drive times are from The Greenstar Inn Premium, as listed on thegreenstarinn.com.
 * Please confirm opening hours before you travel.
 */
export const ATTRACTIONS: Attraction[] = [
  { slug: 'sum-hospital', name: 'SUM Hospital', distance: '500 m · 3 min', blurb: 'One of the city\'s large hospitals, a few minutes from The Greenstar Inn Premium. Handy for patients and families.', imageKey: 'sumHospital', imageWidth: 1200 },
  { slug: 'khandagiri-caves', name: 'Khandagiri Caves', distance: '6.3 km · 15 min', blurb: 'Rock-cut caves on twin hills with ancient carvings and wide views over the city.', imageKey: 'khandagiri', imageWidth: 1200 },
  { slug: 'lingaraj-temple', name: 'Lingaraj Temple', distance: '10.2 km · 27 min', blurb: 'The grandest temple of Bhubaneswar, an 11th-century Kalinga-style Shiva temple in the old city.', imageKey: 'lingaraj', imageWidth: 1200 },
  { slug: 'dhauli-shanti-stupa', name: 'Dhauli Shanti Stupa', distance: '19.5 km · 42 min', blurb: 'A white peace pagoda on a hill beside the Ashokan edicts, calm at sunrise and sunset.', imageKey: 'dhauli', imageWidth: 1200 },
  { slug: 'nandankanan', name: 'Nandankanan', distance: '20.6 km · 33 min', blurb: 'A zoological park and botanical garden in a forest, known for its white tigers and a lake safari.', imageKey: 'nandankanan', imageWidth: 1200 },
  { slug: 'wonderla', name: 'Wonderla Amusement Park', distance: '23.9 km · 38 min', blurb: 'Rides and water slides for a lively family day out.', imageKey: 'wonderla', imageWidth: 1200 },
  { slug: 'puri', name: 'Shree Jagannatha Temple, Puri', distance: '67.1 km · 1 hr 24 min', blurb: 'The famous Jagannath Temple and a long beach, an easy day trip along the coast road.', imageKey: 'puri', imageWidth: 1200 },
  { slug: 'konark', name: 'Konark Sun Temple', distance: '69.1 km · 1 hr 49 min', blurb: 'A UNESCO World Heritage chariot temple dedicated to the Sun, carved in stone.', imageKey: 'konark', imageWidth: 1200 },
];

export type HighlightIcon = 'rail' | 'ac' | 'care' | 'cab' | 'food' | 'parking';

export interface Highlight {
  icon: HighlightIcon;
  title: string;
  text: string;
}

export const HIGHLIGHTS: Highlight[] = [
  { icon: 'cab', title: 'By the airport', text: 'The Greenstar Inn is about 500 m from Biju Patnaik International Airport, ideal for early flights.' },
  { icon: 'care', title: 'Near SUM Hospital', text: 'The Premium hotel is about 500 m from SUM Hospital, a short walk for patients and families.' },
  { icon: 'food', title: 'In-house restaurant', text: 'Eat on site, including the Sky Lantern open-air restaurant at the Premium hotel.' },
  { icon: 'parking', title: 'Free Wi-Fi and parking', text: 'Free, fast Wi-Fi and free car parking at both hotels, with power backup and CCTV.' },
];

export interface FeedbackTheme {
  title: string;
  text: string;
}

export const FEEDBACK_THEMES: FeedbackTheme[] = [
  { title: 'Value', text: 'Budget-friendly rooms at both hotels, with free Wi-Fi and parking included.' },
  { title: 'Location', text: 'One hotel by the airport, one beside SUM Hospital, with the city\'s sights a drive away.' },
  { title: 'Food', text: 'An in-house restaurant, and the Sky Lantern open-air restaurant at the Premium hotel.' },
];
