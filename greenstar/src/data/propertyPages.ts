import { PROPERTIES } from './site';
import type { AssetKey } from './assets';

export const propertyPages = PROPERTIES.map((hotel, index) => {
  const premium = index === 1;
  const location = premium ? 'SUM Hospital' : 'Bhubaneswar Airport';
  const title = premium ? 'The Greenstar Inn Premium near SUM Hospital, Bhubaneswar' : 'The Greenstar Inn near Bhubaneswar Airport';
  const image: AssetKey = premium ? 'propPremium' : 'airportFront:2';
  const description = premium
    ? 'Stay near SUM Hospital in Shampur, Bhubaneswar. View Premium hotel rooms, check-in and check-out times, directions and direct reservations.'
    : 'Stay in Forest Park, about 1 km from Biju Patnaik International Airport. Check room availability, guest policy and directions to The Greenstar Inn.';
  const questions = [
    { q: 'Where is ' + hotel.name + '?', a: hotel.line1 + ', ' + hotel.line2 + ', Bhubaneswar, Odisha ' + hotel.pin + ', India.' },
    { q: 'What are the check-in and check-out times at ' + hotel.name + '?', a: 'Check-in is at ' + hotel.checkIn + ' and check-out is at ' + hotel.checkOut + ' local time in Bhubaneswar.' },
    { q: 'How can I book a room at ' + hotel.name + '?', a: 'Check live rates for your dates or contact reservations at ' + hotel.phone + ' or ' + hotel.email + '.' },
  ];
  return { hotel, location, title, image, description, questions, path: '/' + hotel.slug + '/' };
});
