import type { AssetKey } from './assets';

export interface StayPackage {
  slug: string;
  name: string;
  tagline: string;
  nights: string;
  image: AssetKey;
  width: number;
  perks: string[];
}

/** No prices are listed on purpose: ask the front desk for current rates. */
export const PACKAGES: StayPackage[] = [
  { slug: 'airport-stay', name: 'Airport Stay', tagline: 'Rest close to your flight.', nights: '1+ nights', image: 'propAirport', width: 1400, perks: ['About 500 m from the airport', 'Free Wi-Fi', 'Free parking', 'In-house restaurant'] },
  { slug: 'hospital-stay', name: 'Hospital Visit Stay', tagline: 'A short walk from SUM Hospital.', nights: '1+ nights', image: 'propPremium', width: 1400, perks: ['About 500 m from SUM Hospital', 'Free parking', 'In-house restaurant', 'Power backup'] },
  { slug: 'family-stay', name: 'Family Stay', tagline: 'Room to relax between sightseeing days.', nights: '2+ nights', image: 'hotel2', width: 1400, perks: ['Couple and family friendly', 'Cab help for temples and day trips', 'Satellite TV and AC', 'Ask about children\'s stay terms'] },
  { slug: 'corporate-stay', name: 'Corporate Stay', tagline: 'A reliable base for work trips.', nights: '1+ nights', image: 'hotel3', width: 1400, perks: ['Dedicated corporate booking line', 'Free Wi-Fi', 'Card payment', 'Power backup'] },
];
