import photos from './hotelPhotos.json';
import manifest from './assets.manifest.json';

export type PhotoGroup = keyof typeof photos;
type PhotoKey = `${PhotoGroup}:${number}`;
export type AssetKey = keyof typeof manifest.assets | PhotoKey;

const covers: Partial<Record<keyof typeof manifest.assets, PhotoKey>> = {
  propAirport: 'airportFront:0', airportPhoto2: 'classic:1', airportPhoto3: 'airportFront:3',
  airportPhoto4: 'airportFront:4', hotel1: 'classic:0', hotel2: 'saver:0', hotel3: 'twin:0',
  hotel4: 'deluxe:0', hotelHourly: 'airportFront:1',
  slide1: 'deluxe:2', slide2: 'twin:1', slide3: 'classic:2',
  propPremium: 'premiumCommon:0', premiumHeroOpening: 'premiumCommon:0',
  premiumRoom01: 'premiumRoom:0', premiumRoom02: 'executive:0', premiumRoom03: 'suite:0',
  premiumReception: 'premiumCommon:1', premiumLift: 'premiumCommon:2', premiumHall: 'premiumCommon:3',
};

export function photoKey(group: PhotoGroup, index: number): PhotoKey {
  return `${group}:${index}`;
}

interface Entry {
  src: string;
  file?: string;
}

const extOf = (src: string) => (src.match(/\.(jpe?g|png|webp)$/i)?.[1] ?? 'jpg').toLowerCase();

/**
 * Resolve a locally bundled image. The width argument remains part of the public
 * helper signature because visual components request different display sizes.
 */
export function img(key: AssetKey, _width: number): string {
  const asset = key as keyof typeof manifest.assets;
  const local = key.includes(':') ? key : covers[asset];
  if (local) {
    const [group, index] = local.split(':');
    const path = photos[group as PhotoGroup].files[Number(index)];
    return '/images/greenstar-avif/' + path.split('/').map(encodeURIComponent).join('/');
  }
  const e = manifest.assets[asset] as Entry;
  const filename = e.file ?? `${key}.${extOf(e.src)}`;
  return `/images/${filename}`;
}

/** CSS `background-image` value for an asset. */
export const bg = (key: AssetKey, width: number): string => `url("${img(key, width)}")`;
