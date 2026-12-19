import { PROPERTIES, SITE } from './site';

export interface Faq {
  q: string;
  a: string;
}

/** Based on thegreenstarinn.com and public listings. Confirm policies with the front desk before publishing. */
export const FAQS: Faq[] = [
  { q: 'How many hotels are there?', a: 'Two in Bhubaneswar: The Greenstar Inn at Plot No. 223/8, Forest Park, near Biju Patnaik International Airport, and The Greenstar Inn Premium at Plot No. 789/1328, near SUM Hospital Road, Durga Madhab Nagar, Shampur.' },
  { q: 'Which hotel is closer to the airport?', a: 'The Greenstar Inn is about 1 km from Biju Patnaik International Airport. The Premium hotel is near SUM Hospital Road.' },
  { q: 'Which hotel is closer to SUM Hospital?', a: 'The Greenstar Inn Premium is on SUM Hospital Road in Durga Madhab Nagar, Shampur.' },
  { q: 'How far is the railway station?', a: 'The Greenstar Inn Premium is about 9 km from Bhubaneswar railway station. Please check a map for the current route and travel time.' },
  { q: 'What are the room rates?', a: 'Room rates change by date and room type. Select either hotel on the rooms page to see current HotelMate rates and availability.' },
  { q: 'What facilities do you offer?', a: 'Free, fast Wi-Fi, free car parking, an in-house restaurant, air-conditioned rooms with satellite and cable TV, a coffee machine, a kitchen, a geyser, power backup, card payment, CCTV and fire extinguishers.' },
  { q: 'Is there a restaurant?', a: 'Yes. Both hotels have an in-house restaurant, and The Greenstar Inn Premium has The Sky Lantern, an open-air restaurant.' },
  { q: 'Is parking free?', a: 'Yes, free car parking is available at the hotels.' },
  { q: 'Are you couple friendly?', a: 'The hotel website lists both hotels as couple friendly. Please carry valid ID for every guest.' },
  { q: 'Do you accept foreign guests?', a: 'The Greenstar Inn near the airport is listed for Indian nationals only. Please contact The Greenstar Inn Premium directly about its guest requirements.' },
  { q: 'What are the check-in and check-out times?', a: 'Both hotels check in from 12:00 PM. Check-out is 11:00 AM at The Greenstar Inn near the airport and 10:00 AM at The Greenstar Inn Premium.' },
  { q: 'How do I book?', a: `Select your hotel and use Book Now to open its direct booking engine, or call The Greenstar Inn near the airport at ${SITE.phone} or The Greenstar Inn Premium at ${PROPERTIES[1].phone}. For corporate bookings call ${SITE.phone2}.` },
  { q: 'What is your cancellation policy?', a: 'Check the cancellation and refund terms for your selected rate before booking. Contact the hotel directly if you need to change a reservation.' },
];
