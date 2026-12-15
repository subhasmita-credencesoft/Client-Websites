import { img, type AssetKey } from '@/data/assets';
import type { HotelMateRoom } from '@/lib/hotelmate';

export interface RoomPhoto {
  url: string;
  description: string;
  fallback: string;
}

const ROOM_GALLERY_POOL: Array<{ key: AssetKey; description: string }> = [
  { key: 'airportPhoto2', description: 'Guest bedroom' },
  { key: 'airportPhoto3', description: 'Room seating area' },
  { key: 'airportPhoto4', description: 'Reception lounge' },
  { key: 'hotel1', description: 'Classic Room interior' },
  { key: 'hotel2', description: 'Saver Room interior' },
  { key: 'hotel3', description: 'Suite Room interior' },
  { key: 'hotel4', description: 'Deluxe Room interior' },
  { key: 'propAirport', description: 'The Greenstar Inn, Airport Road' },
];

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

/**
 * Returns a complete, deduplicated list of photos for any room:
 * HotelMate's live photos first, followed by local property/interior photos
 * so every room card and detail page always displays a rich multi-photo gallery.
 */
export function getRoomPhotos(
  room: Pick<HotelMateRoom, 'name' | 'hourly' | 'imageUrl' | 'imageDescription' | 'images'>,
  propertySlug?: string,
): RoomPhoto[] {
  const isPremium = propertySlug === 'the-greenstar-inn-premium';
  const fallbackKey = matchPrimaryKey(room, isPremium);
  const fallbackUrl = img(fallbackKey, 1200);
  const seen = new Set<string>();
  const out: RoomPhoto[] = [];
  const galleryPool = isPremium
    ? [
      { key: 'premiumRoom01' as const, description: 'Premium guest room' },
      { key: 'premiumRoom02' as const, description: 'Premium guest room, alternate view' },
      { key: 'premiumRoom03' as const, description: 'Premium guest room with tea service' },
      { key: 'premiumReception' as const, description: 'Premium reception' },
      { key: 'premiumLift' as const, description: 'Premium lobby and lift' },
      { key: 'premiumHall' as const, description: 'Premium lobby and staircase' },
      { key: 'propPremium' as const, description: 'The Greenstar Inn Premium exterior' },
    ]
    : ROOM_GALLERY_POOL;

  const push = (url: string | null | undefined, description: string) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    out.push({ url, description, fallback: fallbackUrl });
  };

  for (const item of room.images) {
    push(item.url, item.description || room.name);
  }
  if (room.imageUrl) {
    push(room.imageUrl, room.imageDescription || room.name);
  }

  // Always include the matched local room photo and curated interiors
  push(fallbackUrl, `${room.name} · The Greenstar Inn`);
  for (const entry of galleryPool) {
    if (out.length >= 6) break;
    push(img(entry.key, 1200), `${room.name} · ${entry.description}`);
  }

  return out;
}
