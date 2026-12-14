import type { AssetKey } from '@domain/ports/assets.port';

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

export const EXPERIENCES: Experience[] = [
  { slug: 'lingaraj-temple', title: 'Lingaraj Temple', tag: 'The heart of the old city', when: 'Morning · ≈ 12 km', blurb: 'An 11th-century Shiva temple in the Kalinga style, the grandest of the many temples of Bhubaneswar. A fitting first stop.', details: ['Dress modestly', 'Non-Hindus view from a platform outside', 'Ask the front desk about a cab'], image: 'lingaraj', width: 2400, position: '50%' },
  { slug: 'udayagiri-khandagiri', title: 'Udayagiri & Khandagiri', tag: 'Cave carvings on twin hills', when: 'Morning · ≈ 14 km', blurb: 'Rock-cut caves from the 2nd century BCE, with carved galleries and views over the city. Go early, before the heat.', details: ['Wear comfortable shoes', 'Carry water', 'Allow two to three hours'], image: 'udayagiri', width: 2400, position: '50%' },
  { slug: 'dhauli-shanti-stupa', title: 'Dhauli Shanti Stupa', tag: 'A peace pagoda on a hill', when: 'Sunset · ≈ 16 km', blurb: "A white stupa above the plains where Emperor Ashoka's edicts are carved in rock. Beautiful in the late afternoon light.", details: ['Go for sunset', 'Easy walk from the parking area', 'Ask us about a cab'], image: 'dhauli', width: 1400, position: '50%' },
  { slug: 'nandankanan', title: 'Nandankanan', tag: 'Zoo, safari and botanical garden', when: 'Half day · ≈ 22 km', blurb: 'A zoological park set in a forest, known for its white tigers, with a lake, a ropeway and a botanical garden.', details: ['Check closing day before you go', 'Wear sun protection', 'Plan half a day'], image: 'nandankanan', width: 1400, position: '50%' },
  { slug: 'puri-day-trip', title: 'Puri day trip', tag: 'Jagannath Temple and the beach', when: 'Full day · ≈ 65 km', blurb: 'Visit the Jagannath Temple and walk on the beach on a coastal day trip from Bhubaneswar.', details: ['Start early', 'Combine with Konark', 'Ask us to arrange a cab'], image: 'puri', width: 2400, position: '50%' },
  { slug: 'konark-sun-temple', title: 'Konark Sun Temple', tag: 'A chariot of stone', when: 'Full day · ≈ 75 km', blurb: 'A UNESCO World Heritage temple shaped like a giant chariot, with intricate carvings. Best visited with Puri.', details: ['Hire a guide on site', 'Carry water and a hat', 'Allow a full day with Puri'], image: 'konark', width: 1400, position: '50%' },
  { slug: 'odia-flavours', title: 'Odia flavours', tag: 'Eat your way through the city', when: 'Any time of day', blurb: 'Try dalma, pakhala, chhena poda and rasabali. Ask the front desk where locals eat right now.', details: ['Ask for current favourites', 'Try a traditional Odia thali', 'Confirm timings before you go'], image: 'odiaFood', width: 1200, position: '50%' },
  { slug: 'aiims-road-base', title: 'A calm base on AIIMS Road', tag: 'Near AIIMS Bhubaneswar', when: 'Day or night', blurb: 'Patrapada is a quieter part of the city, close to AIIMS Bhubaneswar and the Biju Patnaik State Police Academy, with the old city a cab ride away.', details: ['Handy for visitors to AIIMS', 'Share your arrival time when you book', 'Ask about cabs and airport transfers'], image: 'slide1', width: 1200, position: '45%' },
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
  { time: '07:00', title: 'A slow start', text: 'Ease into the day in your room, then plan your route with the front desk.', image: 'room1', width: 1400, position: '50%' },
  { time: '09:30', title: 'The temple trail', text: 'Visit Lingaraj Temple, then climb the twin hills of Udayagiri and Khandagiri for the caves.', image: 'lingaraj', width: 2400, position: '50%' },
  { time: '16:30', title: 'Sunset at Dhauli', text: 'Head to the Shanti Stupa for the late light over the plains.', image: 'dhauli', width: 2400, position: '50%' },
  { time: '19:30', title: 'Back on AIIMS Road', text: 'Finish with an Odia dinner, then return to cool air and a quiet room.', image: 'slide2', width: 1200, position: '50%' },
];
