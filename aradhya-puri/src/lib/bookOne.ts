import { SITE } from '@/data/site';
import { nightsBetween } from './dates';

/** BookOne expects split dates plus three aliases for the ISO departure date. */
export function bookOneUrl(checkIn: string, checkOut: string, adults: number, children: number, rooms = 1): string {
  if (!checkIn || !checkOut) return SITE.bookingUrl;
  const nights = nightsBetween(checkIn, checkOut);
  if (!nights) return SITE.bookingUrl;

  const [checkinYear, checkinMonth, checkinDay] = checkIn.split('-');
  const [checkoutYear, checkoutMonth, checkoutDay] = checkOut.split('-');
  const url = new URL(SITE.bookingUrl);
  url.search = new URLSearchParams({
    checkinDay,
    checkinMonth,
    checkinYear,
    checkoutDay,
    checkoutMonth,
    checkoutYear,
    checkOut,
    toDate: checkOut,
    date_to: checkOut,
    nights: String(nights),
    numGuests: String(adults + children),
    numAdults: String(adults),
    Children: String(children),
    rooms: String(rooms),
  }).toString();
  return url.href;
}
