import type { AssetKey } from './assets';

export type GalleryCategory = 'Hotels' | 'Around town';
export type GallerySize = 'sq' | 'tall' | 'wide';

export interface GalleryItem {
  key: AssetKey;
  thumbW: number;
  fullW: number;
  label: string;
  cat: GalleryCategory;
  size: GallerySize;
}

export const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = ['All', 'Hotels', 'Around town'];

export const GALLERY: GalleryItem[] = [
  { key: 'propPremium', thumbW: 700, fullW: 1400, label: 'The Greenstar Inn Premium', cat: 'Hotels', size: 'wide' },
  { key: 'propAirport', thumbW: 700, fullW: 1400, label: 'The Greenstar Inn, near the airport', cat: 'Hotels', size: 'tall' },
  { key: 'airportPhoto2', thumbW: 700, fullW: 1400, label: 'Guest room', cat: 'Hotels', size: 'sq' },
  { key: 'airportPhoto3', thumbW: 700, fullW: 1400, label: 'Room seating area', cat: 'Hotels', size: 'tall' },
  { key: 'airportPhoto4', thumbW: 700, fullW: 1400, label: 'Reception lounge', cat: 'Hotels', size: 'wide' },
  { key: 'hotel1', thumbW: 700, fullW: 1400, label: 'Classic Room', cat: 'Hotels', size: 'sq' },
  { key: 'khandagiri', thumbW: 700, fullW: 1400, label: 'Khandagiri Caves', cat: 'Around town', size: 'sq' },
  { key: 'hotel2', thumbW: 700, fullW: 1400, label: 'Saver Room', cat: 'Hotels', size: 'tall' },
  { key: 'lingaraj', thumbW: 700, fullW: 1400, label: 'Lingaraj Temple', cat: 'Around town', size: 'sq' },
  { key: 'hotel3', thumbW: 700, fullW: 1400, label: 'Suite Room', cat: 'Hotels', size: 'sq' },
  { key: 'dhauli', thumbW: 700, fullW: 1400, label: 'Dhauli Shanti Stupa', cat: 'Around town', size: 'wide' },
  { key: 'hotel4', thumbW: 700, fullW: 1400, label: 'Deluxe Room', cat: 'Hotels', size: 'sq' },
  { key: 'konark', thumbW: 700, fullW: 1400, label: 'Konark Sun Temple', cat: 'Around town', size: 'tall' },
  { key: 'nandankanan', thumbW: 700, fullW: 1400, label: 'Nandankanan', cat: 'Around town', size: 'sq' },
  { key: 'puri', thumbW: 700, fullW: 1400, label: 'Puri', cat: 'Around town', size: 'sq' },
  { key: 'wonderla', thumbW: 700, fullW: 1400, label: 'Wonderla', cat: 'Around town', size: 'sq' },
  { key: 'sumHospital', thumbW: 700, fullW: 1400, label: 'SUM Hospital', cat: 'Around town', size: 'wide' },
];

/** Six images for the home page mosaic. */
export const GALLERY_PREVIEW: GalleryItem[] = [GALLERY[0], GALLERY[1], GALLERY[2], GALLERY[3], GALLERY[5], GALLERY[6]];
