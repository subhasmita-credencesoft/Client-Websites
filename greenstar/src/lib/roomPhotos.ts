import { img, photoAlt, photoKey, type PhotoGroup } from '@/data/assets';
import photos from '@/data/hotelPhotos.json';
import type { HotelMateImage, HotelMateRoom } from '@/lib/hotelmate';

export interface RoomPhoto {
  url: string;
  description: string;
  fallback: string;
  propertyView?: boolean;
}

const airportRooms: Record<number, PhotoGroup> = {
  1372: 'classic', 1373: 'saver', 1374: 'airportSuite', 2698: 'deluxe', 3005: 'twin',
};
const premiumRooms: Record<number, PhotoGroup> = {
  1375: 'suite', 1376: 'balcony', 1489: 'premiumCommon', 3013: 'executive', 3014: 'premiumRoom',
};

function roomGroup(id: number, name: string, premium: boolean): PhotoGroup {
  const known = (premium ? premiumRooms : airportRooms)[id];
  if (known) return known;
  const type = name.toLowerCase();
  if (/\bsuites?\b|\bsuit\b/.test(type)) return premium ? 'suite' : 'airportSuite';
  if (premium) {
    if (/exec|exhu/.test(type)) return 'executive';
    if (/balcon/.test(type)) return 'balcony';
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

/**
 * Prefer live room images returned by HotelMate (`room.imageList`), falling back
 * to property images or local AVIF sets only when a room has no API images.
 */
export function getRoomPhotos(
  room: Pick<HotelMateRoom, 'id' | 'name'> & { images?: HotelMateImage[] },
  propertySlug?: string,
  propertyImages?: HotelMateImage[],
): RoomPhoto[] {
  const premium = propertySlug === 'the-greenstar-inn-premium';
  const localFallback = img(premium ? 'propPremium' : 'propAirport', 1200);
  const fallback = propertyImages?.[0]?.url || localFallback;

  if (room.images?.length) {
    return room.images.map((image, index) => ({
      url: image.url,
      description: image.description || `${room.name} view ${index + 1}`,
      fallback: localFallback,
    }));
  }

  if (propertyImages?.length) {
    return [{
      url: propertyImages[0].url,
      fallback: localFallback,
      description: propertyImages[0].description || `${room.name} exterior`,
      propertyView: true,
    }];
  }

  const group = roomGroup(room.id, room.name, premium);
  const set = photos[group];
  if (group === 'premiumCommon' || group === 'airportFront') {
    return [{ url: fallback, fallback: localFallback, description: set.label + ' exterior', propertyView: true }];
  }
  return set.files.map((_, index) => ({
    url: img(photoKey(group, index), 1400),
    description: photoAlt(photoKey(group, index)),
    fallback: localFallback,
  }));
}
