import photos from './hotelPhotos.json';
import { photoKey, type PhotoGroup } from './assets';
import type { AssetKey } from './assets';

export type GalleryCategory = 'Hotels' | 'Around town';
export type GallerySize = 'sq' | 'tall' | 'wide';

export interface GalleryItem {
  key: AssetKey;
  property?: string;
  thumbW: number;
  fullW: number;
  label: string;
  cat: GalleryCategory;
  size: GallerySize;
}

export const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = ['All', 'Hotels', 'Around town'];

export function galleryForProperty(items: GalleryItem[], propertySlug: string): GalleryItem[] {
  const property = propertySlug === 'the-greenstar-inn-premium' ? 'premium' : 'airport';
  return items.filter((item) => item.cat === 'Around town' || item.property === property);
}

const groups = Object.keys(photos) as PhotoGroup[];
const hotelItems = groups.flatMap((group) => {
  const set = photos[group];
  return set.files.map((_, index): GalleryItem => ({
    key: photoKey(group, index), property: set.property,
    label: set.label + ' · ' + (index + 1),
    thumbW: 700, fullW: 1400, cat: 'Hotels', size: index % 3 === 0 ? 'wide' : 'sq',
  }));
});

// Show each category's cover before additional angles.
export const GALLERY: GalleryItem[] = [
  ...hotelItems.filter((item) => item.key.endsWith(':0')),
  ...hotelItems.filter((item) => !item.key.endsWith(':0')),
  { key: 'khandagiri', thumbW: 700, fullW: 1400, label: 'Khandagiri Caves', cat: 'Around town', size: 'sq' },
  { key: 'lingaraj', thumbW: 700, fullW: 1400, label: 'Lingaraj Temple', cat: 'Around town', size: 'sq' },
  { key: 'dhauli', thumbW: 700, fullW: 1400, label: 'Dhauli Shanti Stupa', cat: 'Around town', size: 'wide' },
  { key: 'konark', thumbW: 700, fullW: 1400, label: 'Konark Sun Temple', cat: 'Around town', size: 'tall' },
  { key: 'nandankanan', thumbW: 700, fullW: 1400, label: 'Nandankanan', cat: 'Around town', size: 'sq' },
  { key: 'puri', thumbW: 700, fullW: 1400, label: 'Puri', cat: 'Around town', size: 'sq' },
  { key: 'wonderla', thumbW: 700, fullW: 1400, label: 'Wonderla', cat: 'Around town', size: 'sq' },
  { key: 'sumHospital', thumbW: 700, fullW: 1400, label: 'SUM Hospital', cat: 'Around town', size: 'wide' },
];
