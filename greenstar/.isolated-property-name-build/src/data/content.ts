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
  { slug: 'sum-hospital', name: 'SUM Hospital', distance: 'Near The Greenstar Inn Premium', blurb: 'A nearby hospital for patients and families staying at The Greenstar Inn Premium.', imageKey: 'sumHospital', imageWidth: 1200 },
  { slug: 'khandagiri-caves', name: 'Udayagiri and Khandagiri Caves', distance: 'About 4 km from the Premium hotel', blurb: 'Rock-cut caves on twin hills with ancient carvings and wide views over the city.', imageKey: 'khandagiri', imageWidth: 1200 },
  { slug: 'lingaraj-temple', name: 'Lingaraja Temple', distance: 'About 10 km from the Premium hotel', blurb: 'An 11th-century Kalinga-style Shiva temple in Bhubaneswar’s old city.', imageKey: 'lingaraj', imageWidth: 1200 },
  { slug: 'dhauli-shanti-stupa', name: 'Dhauli Shanti Stupa', distance: '19.5 km · 42 min', blurb: 'A white peace pagoda on a hill beside the Ashokan edicts, calm at sunrise and sunset.', imageKey: 'dhauli', imageWidth: 1200 },
  { slug: 'nandankanan', name: 'Nandankanan', distance: '20.6 km · 33 min', blurb: 'A zoological park and botanical garden in a forest, known for its white tigers and a lake safari.', imageKey: 'nandankanan', imageWidth: 1200 },
  { slug: 'wonderla', name: 'Wonderla Amusement Park', distance: '23.9 km · 38 min', blurb: 'Rides and water slides for a lively family day out.', imageKey: 'wonderla', imageWidth: 1200 },
  { slug: 'puri', name: 'Shree Jagannatha Temple, Puri', distance: '67.1 km · 1 hr 24 min', blurb: 'The famous Jagannath Temple and a long beach, an easy day trip along the coast road.', imageKey: 'puri', imageWidth: 1200 },
  { slug: 'konark', name: 'Konark Sun Temple', distance: '69.1 km · 1 hr 49 min', blurb: 'A UNESCO World Heritage chariot temple dedicated to the Sun, carved in stone.', imageKey: 'konark', imageWidth: 1200 },
];

export function attractionsForProperty(propertySlug: string, includeSumHospital = false): Attraction[] {
  const premium = propertySlug === 'the-greenstar-inn-premium';
  return ATTRACTIONS
    .filter((attraction) => includeSumHospital || attraction.slug !== 'sum-hospital')
    .map((attraction) => {
      if (premium) return attraction;
      if (attraction.slug === 'sum-hospital') {
        return { ...attraction, distance: 'Use map directions from Airport Road', blurb: 'SUM Hospital is outside the Airport Road neighbourhood. Check the route and travel time before setting out.' };
      }
      return { ...attraction, distance: 'Route from Airport Road', blurb: `${attraction.blurb} Check a map for the current route and travel time from The Greenstar Inn.` };
    });
}

export type HighlightIcon = 'rail' | 'ac' | 'care' | 'cab' | 'food' | 'parking';

export interface Highlight {
  icon: HighlightIcon;
  title: string;
  text: string;
}

export const HIGHLIGHTS: Highlight[] = [
  { icon: 'cab', title: 'By the airport', text: 'The Greenstar Inn is about 1 km from Biju Patnaik International Airport, ideal for early flights.' },
  { icon: 'care', title: 'Near SUM Hospital', text: 'The Premium hotel is on SUM Hospital Road, a convenient base for patients and families.' },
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
