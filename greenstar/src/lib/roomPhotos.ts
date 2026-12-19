import { img, photoKey, type PhotoGroup } from '@/data/assets';
import photos from '@/data/hotelPhotos.json';
import type { HotelMateRoom } from '@/lib/hotelmate';

export interface RoomPhoto {
  url: string;
  description: string;
  fallback: string;
}

function roomGroup(name: string, premium: boolean): PhotoGroup {
  const type = name.toLowerCase();
  if (/\bsuites?\b|\bsuit\b/.test(type)) return premium ? 'suite' : 'airportSuite';
  if (premium) {
    if (/exec|exhu/.test(type)) return 'executive';
    if (/balcon|delux/.test(type)) return 'balcony';
    if (/conference|meeting/.test(type)) return 'conference';
    if (type.includes('premium')) return 'premiumRoom';
    return 'premiumCommon';
  }
  if (type.includes('twin')) return 'twin';
  if (type.includes('classic')) return 'classic';
  if (type.includes('saver')) return 'saver';
  if (type.includes('delux')) return 'deluxe';
  return 'airportFront';
}

// Never substitute another room category when a hotel has no matching photos.
export function getRoomPhotos(room: Pick<HotelMateRoom, 'name'>, propertySlug?: string): RoomPhoto[] {
  const premium = propertySlug === 'the-greenstar-inn-premium';
  const group = roomGroup(room.name, premium);
  const set = photos[group];
  const fallback = img(premium ? 'propPremium' : 'propAirport', 1200);
  return set.files.map((_, index) => ({
    url: img(photoKey(group, index), 1400),
    description: `${set.label} · ${index + 1} of ${set.files.length}`,
    fallback,
  }));
}
