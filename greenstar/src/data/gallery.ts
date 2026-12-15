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

const PREMIUM_GALLERY_KEYS = new Set<AssetKey>([
  'propPremium', 'premiumRoom01', 'premiumRoom02', 'premiumRoom03', 'premiumReception',
  'premiumLift', 'premiumHall', 'skyLanternDay', 'skyLanternEvening',
]);

export function galleryForProperty(items: GalleryItem[], propertySlug: string): GalleryItem[] {
  const premium = propertySlug === 'the-greenstar-inn-premium';
  return items.filter((item) => item.cat === 'Around town' || PREMIUM_GALLERY_KEYS.has(item.key) === premium);
}

export const GALLERY: GalleryItem[] = [
  { key: 'propPremium', thumbW: 700, fullW: 1400, label: 'The Greenstar Inn Premium exterior', cat: 'Hotels', size: 'wide' },
  { key: 'premiumRoom01', thumbW: 700, fullW: 1400, label: 'Premium guest room', cat: 'Hotels', size: 'wide' },
  { key: 'premiumRoom02', thumbW: 700, fullW: 1400, label: 'Premium guest room, alternate view', cat: 'Hotels', size: 'wide' },
  { key: 'premiumRoom03', thumbW: 700, fullW: 1400, label: 'Premium guest room with tea service', cat: 'Hotels', size: 'tall' },
  { key: 'premiumReception', thumbW: 700, fullW: 1400, label: 'Premium reception', cat: 'Hotels', size: 'wide' },
  { key: 'premiumLift', thumbW: 700, fullW: 1400, label: 'Premium lobby and lift', cat: 'Hotels', size: 'wide' },
  { key: 'premiumHall', thumbW: 700, fullW: 1400, label: 'Premium lobby and staircase', cat: 'Hotels', size: 'wide' },
  { key: 'skyLanternDay', thumbW: 700, fullW: 1400, label: 'Sky Lantern restaurant', cat: 'Hotels', size: 'wide' },
  { key: 'skyLanternEvening', thumbW: 700, fullW: 1400, label: 'Sky Lantern restaurant in the evening', cat: 'Hotels', size: 'wide' },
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

/** Six images for the home page mosaic, balanced across both hotel locations. */
export const GALLERY_PREVIEW: GalleryItem[] = [GALLERY[0], GALLERY[1], GALLERY[4], GALLERY[7], GALLERY[9], GALLERY[10]];
