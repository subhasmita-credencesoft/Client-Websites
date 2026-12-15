import { SITE } from './site';

export interface Faq {
  q: string;
  a: string;
}

/** Based on thegreenstarinn.com and public listings. Confirm policies with the front desk before publishing. */
export const FAQS: Faq[] = [
  { q: 'How many hotels are there?', a: 'Two in Bhubaneswar: The Greenstar Inn, near Biju Patnaik International Airport (Bhimpur, Unit-6), and The Greenstar Inn Premium, near SUM Hospital (Shampur).' },
  { q: 'Which hotel is closer to the airport?', a: 'The Greenstar Inn is about 500 m (3 minutes) from the airport. The Premium hotel is about 7.5 km (around 19 minutes) away.' },
  { q: 'Which hotel is closer to SUM Hospital?', a: 'The Greenstar Inn Premium is about 500 m (3 minutes) from SUM Hospital and close to SOA University.' },
  { q: 'How far is the railway station?', a: 'About 3.9 km (12 minutes) from The Greenstar Inn and about 8.5 km (20 minutes) from the Premium hotel, according to the hotel website.' },
  { q: 'What are the room rates?', a: 'Room rates change by date and room type. The Airport Road rooms page loads current rates from our HotelMate inventory. Contact the front desk for rates at The Greenstar Inn Premium near SUM Hospital.' },
  { q: 'What facilities do you offer?', a: 'Free, fast Wi-Fi, free car parking, an in-house restaurant, air-conditioned rooms with satellite and cable TV, a coffee machine, a kitchen, a geyser, power backup, card payment, CCTV and fire extinguishers.' },
  { q: 'Is there a restaurant?', a: 'Yes. Both hotels have an in-house restaurant, and The Greenstar Inn Premium has The Sky Lantern, an open-air restaurant.' },
  { q: 'Is parking free?', a: 'Yes, free car parking is available at the hotels.' },
  { q: 'Are you couple friendly?', a: 'The hotel website lists both hotels as couple friendly. Please carry valid ID for every guest.' },
  { q: 'Do you accept foreign guests?', a: 'Some listings mark The Greenstar Inn near the airport as for Indian nationals only. Please call the front desk to confirm before you book.' },
  { q: 'What are the check-in and check-out times?', a: 'Please confirm check-in and check-out times when you book. Early check-in and late check-out depend on availability and may be charged.' },
  { q: 'How do I book?', a: `Use Book Now to open The Greenstar Inn’s direct booking engine, or call ${SITE.phone}. For corporate bookings call ${SITE.phone2}.` },
  { q: 'What is your cancellation policy?', a: 'Please read the Refunds & Cancellation Policy on the hotel website and confirm the terms with the front desk when you book.' },
];
