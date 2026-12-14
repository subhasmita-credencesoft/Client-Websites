export interface TransitRoute {
  icon: 'rail' | 'air' | 'road';
  title: string;
  lead: string;
  text: string;
}

export const TRANSIT_ROUTES: readonly TransitRoute[] = [
  {
    icon: 'rail',
    title: 'By rail',
    lead: 'Bhubaneswar Railway Station, across the city',
    text: 'Bhubaneswar is a major station on the Howrah to Chennai line. Take a cab or auto to AIIMS Road, and allow extra time at peak hours.',
  },
  {
    icon: 'air',
    title: 'By air',
    lead: 'Biju Patnaik International Airport',
    text: 'The airport is across the city, a cab ride of roughly 30 to 45 minutes. Check current flight schedules with your airline, and ask us about a cab.',
  },
  {
    icon: 'road',
    title: 'By road',
    lead: 'AIIMS Road, Patrapada',
    text: 'Take AIIMS Road and look for the Biju Patnaik State Police Academy. We are at 2nd Floor, Plot No-380/2465. Please ask about parking when you book.',
  },
];

export const TRANSIT_TIPS: readonly string[] = [
  'Share your train or flight time when you book and ask about pick-up options.',
  'Look for the Biju Patnaik State Police Academy on AIIMS Road, then 2nd Floor, Plot No-380/2465.',
  'Open the map link for turn-by-turn directions.',
];
