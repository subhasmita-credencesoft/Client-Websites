import type { Room } from '@features/rooms/domain/room.types';

export function findRoomBySlug(rooms: readonly Room[], slug: string): Room | undefined {
  const normalized = slug.toLowerCase().trim();
  return rooms.find((r) => r.slug === normalized || String(r.id) === normalized);
}

export function getSimilarRoomsFromList(rooms: readonly Room[], slug: string, count = 4): Room[] {
  const i = rooms.findIndex((r) => r.slug === slug);
  if (i === -1) return rooms.slice(0, count);
  const rotated = [...rooms.slice(i + 1), ...rooms.slice(0, i)];
  return rotated.slice(0, count);
}

export function roomAbout(room: Room): string {
  return room.description;
}
