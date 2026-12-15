import type { AssetKey } from './assets';

export interface Experience {
  slug: string;
  title: string;
  tag: string;
  when: string;
  blurb: string;
  details: string[];
  image: AssetKey;
  width: number;
  position: string;
}

/** Distances are from The Greenstar Inn Premium, as listed on thegreenstarinn.com. Check opening hours before you travel. */
export const EXPERIENCES: Experience[] = [
  { slug: 'khandagiri-caves', title: 'Khandagiri Caves', tag: 'Cave carvings on twin hills', when: 'Morning · 6.3 km', blurb: 'Rock-cut caves from the 2nd century BCE, with carved galleries and views over the city. Go early, before the heat.', details: ['Wear comfortable shoes', 'Carry water', 'Allow two to three hours'], image: 'khandagiri', width: 1400, position: '50%' },
  { slug: 'lingaraj-temple', title: 'Lingaraj Temple', tag: 'The heart of the old city', when: 'Morning · 10.2 km', blurb: 'An 11th-century Shiva temple in the Kalinga style, the grandest of the many temples of Bhubaneswar.', details: ['Dress modestly', 'Non-Hindus view from a platform outside', 'Ask the front desk about a cab'], image: 'lingaraj', width: 1400, position: '50%' },
  { slug: 'dhauli-shanti-stupa', title: 'Dhauli Shanti Stupa', tag: 'A peace pagoda on a hill', when: 'Sunset · 19.5 km', blurb: 'A white stupa above the plains where Emperor Ashoka\'s edicts are carved in rock. Beautiful in the late afternoon light.', details: ['Go for sunset', 'Easy walk from the parking area', 'Ask us about a cab'], image: 'dhauli', width: 1400, position: '50%' },
  { slug: 'nandankanan', title: 'Nandankanan', tag: 'Zoo, safari and botanical garden', when: 'Half day · 20.6 km', blurb: 'A zoological park set in a forest, known for its white tigers, with a lake, a ropeway and a botanical garden.', details: ['Check the closing day before you go', 'Wear sun protection', 'Plan half a day'], image: 'nandankanan', width: 1400, position: '50%' },
  { slug: 'wonderla', title: 'Wonderla', tag: 'Rides and water slides', when: 'Full day · 23.9 km', blurb: 'An amusement park with dry rides and water rides, a fun day out for families and groups.', details: ['Carry a change of clothes', 'Check opening days', 'Go early to beat the queues'], image: 'wonderla', width: 1400, position: '50%' },
  { slug: 'puri-day-trip', title: 'Puri day trip', tag: 'Jagannath Temple and the beach', when: 'Full day · 67.1 km', blurb: 'Visit the Shree Jagannatha Temple and walk on the beach on a coastal day trip from Bhubaneswar.', details: ['Start early', 'Combine with Konark', 'Ask us to arrange a cab'], image: 'puri', width: 1400, position: '50%' },
  { slug: 'konark-sun-temple', title: 'Konark Sun Temple', tag: 'A chariot of stone', when: 'Full day · 69.1 km', blurb: 'A UNESCO World Heritage temple shaped like a giant chariot, with intricate carvings. Best visited with Puri.', details: ['Hire a guide on site', 'Carry water and a hat', 'Allow a full day with Puri'], image: 'konark', width: 1400, position: '50%' },
  { slug: 'sky-lantern', title: 'Dinner at Sky Lantern', tag: 'Open-air restaurant', when: 'Evening · Premium hotel', blurb: 'The Greenstar Inn Premium has an open-air restaurant, The Sky Lantern, for dinner after a long day. Follow it on Instagram for updates.', details: ['Ask about the menu and timings', 'Stay at the Premium hotel', 'Book a table through the front desk'], image: 'skyLanternEvening', width: 1400, position: '50%' },
];

export interface StoryStep {
  time: string;
  title: string;
  text: string;
  image: AssetKey;
  width: number;
  position: string;
}

export const STORY: StoryStep[] = [
  { time: '07:00', title: 'An easy start', text: 'Free Wi-Fi, a hot geyser and a quiet room. Plan your day with the front desk over breakfast.', image: 'hotel1', width: 1400, position: '50%' },
  { time: '09:30', title: 'Into the caves', text: 'Head to the Khandagiri Caves, about fifteen minutes from the Premium hotel.', image: 'khandagiri', width: 1400, position: '50%' },
  { time: '13:00', title: 'The old city', text: 'Visit the Lingaraj Temple, then explore the temples nearby.', image: 'lingaraj', width: 1400, position: '50%' },
  { time: '19:30', title: 'Dinner at Sky Lantern', text: 'Come back for dinner on the open-air terrace, then rest in an air-conditioned room.', image: 'skyLanternEvening', width: 1400, position: '50%' },
];

export const AIRPORT_STORY: StoryStep[] = [
  { time: '07:00', title: 'An easy start', text: 'Settle in, check your travel plans and confirm any requests with the front desk.', image: 'hotel1', width: 1400, position: '50%' },
  { time: '09:30', title: 'Into the caves', text: 'Plan a morning at Udayagiri and Khandagiri Caves. Check the route and opening details before you go.', image: 'khandagiri', width: 1400, position: '50%' },
  { time: '13:00', title: 'The old city', text: 'Visit Lingaraj Temple and explore the nearby historic temples. Check current visitor guidance before you travel.', image: 'lingaraj', width: 1400, position: '50%' },
  { time: '19:30', title: 'Ease into the evening', text: 'Return to The Greenstar Inn or ask the front desk about nearby dining options.', image: 'hotel1', width: 1400, position: '50%' },
];
