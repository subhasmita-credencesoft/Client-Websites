import type { AssetKey } from './assets';

export type GalleryCategory = 'Views' | 'Rooms' | 'Interiors';
export type GallerySize = 'sq' | 'tall' | 'wide';

export interface GalleryItem {
  key: AssetKey;
  label: string;
  cat: GalleryCategory;
  size: GallerySize;
}

export const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = ['All', 'Views', 'Rooms', 'Interiors'];

export const GALLERY: GalleryItem[] = [
  { key: 'slide1', label: 'Hotel entrance', cat: 'Views', size: 'wide' },
  { key: 'room1', label: 'Sea view room', cat: 'Rooms', size: 'tall' },
  { key: 'room2', label: 'Deluxe interior', cat: 'Rooms', size: 'sq' },
  { key: 'interior1', label: 'Reception', cat: 'Interiors', size: 'sq' },
  { key: 'slide3', label: 'Hotel by night', cat: 'Views', size: 'tall' },
  { key: 'room3', label: 'Family room', cat: 'Rooms', size: 'sq' },
  { key: 'interior2', label: 'Hotel corridor', cat: 'Interiors', size: 'sq' },
  { key: 'front', label: 'Hotel exterior', cat: 'Views', size: 'wide' },
  { key: 'room4', label: 'Guest room', cat: 'Rooms', size: 'sq' },
  { key: 'room5', label: 'Bed linens', cat: 'Rooms', size: 'tall' },
  { key: 'interior3', label: 'Tea and coffee', cat: 'Interiors', size: 'sq' },
  { key: 'room6', label: 'Room lighting', cat: 'Rooms', size: 'sq' },
  { key: 'room7', label: 'Room interior', cat: 'Rooms', size: 'sq' },
  { key: 'room8', label: 'Bedside lighting', cat: 'Rooms', size: 'wide' },
];

/** Six images for the home page mosaic. */
export const GALLERY_PREVIEW: GalleryItem[] = [GALLERY[0], GALLERY[1], GALLERY[2], GALLERY[4], GALLERY[5], GALLERY[7]];
