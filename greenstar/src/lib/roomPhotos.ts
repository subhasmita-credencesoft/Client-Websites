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

function matchPrimaryKey(room: Pick<HotelMateRoom, 'name' | 'hourly'>): AssetKey {
  const lower = room.name.toLowerCase();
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
export function getRoomPhotos(room: Pick<HotelMateRoom, 'name' | 'hourly' | 'imageUrl' | 'imageDescription' | 'images'>): RoomPhoto[] {
  const fallbackKey = matchPrimaryKey(room);
  const fallbackUrl = img(fallbackKey, 1200);
  const seen = new Set<string>();
  const out: RoomPhoto[] = [];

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
  for (const entry of ROOM_GALLERY_POOL) {
    if (out.length >= 6) break;
    push(img(entry.key, 1200), `${room.name} · ${entry.description}`);
  }

  return out;
}
