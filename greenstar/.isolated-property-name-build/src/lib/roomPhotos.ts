import { img, type AssetKey } from '@/data/assets';
import type { HotelMateRoom } from '@/lib/hotelmate';

export interface RoomPhoto {
  url: string;
  description: string;
  fallback: string;
}

function matchPrimaryKey(room: Pick<HotelMateRoom, 'name' | 'hourly'>, isPremium: boolean): AssetKey {
  const lower = room.name.toLowerCase();
  if (isPremium) {
    if (lower.includes('suite')) return 'premiumRoom03';
    if (lower.includes('saver')) return 'premiumRoom02';
    return 'premiumRoom01';
  }
  if (room.hourly || lower.includes('hourly')) return 'hotelHourly';
  if (lower.includes('suite')) return 'hotel3';
  if (lower.includes('deluxe')) return 'hotel4';
  if (lower.includes('saver')) return 'hotel2';
  if (lower.includes('classic')) return 'hotel1';
  return 'propAirport';
}

/** Use this room's full HotelMate gallery. Fall back to one matching local photo only when the API has no image. */
export function getRoomPhotos(
  room: Pick<HotelMateRoom, 'name' | 'hourly' | 'imageUrl' | 'imageDescription' | 'images'>,
  propertySlug?: string,
): RoomPhoto[] {
  const isPremium = propertySlug === 'the-greenstar-inn-premium';
  const fallbackUrl = img(matchPrimaryKey(room, isPremium), 1200);
  const seen = new Set<string>();
  const photos: RoomPhoto[] = [];

  const addPhoto = (url: string | null | undefined, description: string) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    photos.push({ url, description, fallback: fallbackUrl });
  };

  for (const photo of room.images) addPhoto(photo.url, photo.description || room.name);
  addPhoto(room.imageUrl, room.imageDescription || room.name);

  if (!photos.length) {
    photos.push({
      url: fallbackUrl,
      description: `${room.name} · ${isPremium ? 'The Greenstar Inn Premium' : 'The Greenstar Inn'}`,
      fallback: fallbackUrl,
    });
  }

  return photos;
}