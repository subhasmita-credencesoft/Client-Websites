import type { AssetKey } from '@domain/ports/assets.port';

export type GalleryCategory = 'Views' | 'Rooms' | 'Interiors';
export type GallerySize = 'sq' | 'tall' | 'wide';

export interface GalleryItem {
  key: AssetKey;
  thumbW: number;
  fullW: number;
  label: string;
  cat: GalleryCategory;
  size: GallerySize;
}

export const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = ['All', 'Views', 'Rooms', 'Interiors'];

export const GALLERY: GalleryItem[] = [
  { key: 'slide1', thumbW: 1200, fullW: 2400, label: 'Aurevon Grand Hotel', cat: 'Views', size: 'wide' },
  { key: 'room1', thumbW: 700, fullW: 1400, label: 'Grand Room', cat: 'Rooms', size: 'tall' },
  { key: 'room2', thumbW: 700, fullW: 1400, label: 'Deluxe bedroom', cat: 'Rooms', size: 'sq' },
  { key: 'interior3', thumbW: 500, fullW: 1000, label: 'En-suite bathroom', cat: 'Interiors', size: 'sq' },
  { key: 'room7', thumbW: 700, fullW: 1400, label: 'Hotel facade', cat: 'Views', size: 'tall' },
  { key: 'room3', thumbW: 700, fullW: 1400, label: 'Room with HD TV', cat: 'Rooms', size: 'sq' },
  { key: 'room4', thumbW: 700, fullW: 1400, label: 'Reception desk', cat: 'Interiors', size: 'sq' },
  { key: 'slide2', thumbW: 1200, fullW: 2400, label: 'Restaurant & dining hall', cat: 'Interiors', size: 'wide' },
  { key: 'room5', thumbW: 700, fullW: 1400, label: 'Lounge seating', cat: 'Interiors', size: 'sq' },
  { key: 'slide3', thumbW: 1200, fullW: 2400, label: 'Front desk welcome', cat: 'Interiors', size: 'wide' },
];

export const GALLERY_PREVIEW: GalleryItem[] = [GALLERY[0], GALLERY[1], GALLERY[2], GALLERY[4], GALLERY[5], GALLERY[7]];
