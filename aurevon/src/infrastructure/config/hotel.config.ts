import type { HotelProfile } from '@domain/hotel/entities';
import { ENV } from './env';

/**
 * Single source of truth for static shell/SEO hotel facts.
 * VERIFIED (Google Business Profile & HotelMate PMS #3665): Aurevon Grand Hotel (Category: Hotel),
 * 2nd Floor, Plot No-380/2465, AIIMS Rd, Patrapada, Bhubaneswar, Odisha 751019,
 * Plus Code: 6QQH+P6 Bhubaneswar, Odisha (20.2392967, 85.7780751), near Biju Patnaik State Police Academy.
 * Contact & booking engine verified from PMS API: +91 83399 99800 / aurevongrandhotels@gmail.com.
 */
export const SITE: HotelProfile = {
  name: 'Aurevon Grand Hotel',
  shortName: 'Aurevon',
  tagline: 'A grand, comfortable stay on AIIMS Road, Bhubaneswar',
  description:
    'Aurevon Grand Hotel is a comfortable hotel at 2nd Floor, Plot No-380/2465, near Biju Patnaik State Police Academy, AIIMS Road, Patrapada, Bhubaneswar, Odisha 751019, with easy access to the temple city and AIIMS Bhubaneswar.',
  url: ENV.siteUrl,
  logoUrl: '/logo.avif',
  phone: '+91 83399 99800',
  phoneHref: 'tel:+918339999800',
  whatsappNumber: '918339999800',
  email: 'aurevongrandhotels@gmail.com',
  bookingEngineUrl: 'https://bookone.io/Aurevon-Grand-Hotel?bookingEngine=true',
  address: {
    line1: '2nd Floor, Plot No-380/2465',
    line2: 'Near Biju Patnaik State Police Academy, AIIMS Road',
    area: 'Patrapada',
    city: 'Bhubaneswar',
    state: 'Odisha',
    pin: '751019',
  },
  plusCode: '6QQH+P6 Bhubaneswar, Odisha',
  geo: {
    lat: 20.2392967,
    lng: 85.7780751,
  },
  mapsUrl:
    'https://www.google.com/maps/place/Aurevon+Grand+Hotel/@20.2392967,85.7780751,17z/data=!3m1!4b1!4m6!3m5!1s0x3a19a713ba69e871:0x8bc6450d5acab5f5!8m2!3d20.2392967!4d85.7780751!16s%2Fg%2F11_0pwc0hn',
};

export const FULL_ADDRESS = `${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.area}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.pin}`;
