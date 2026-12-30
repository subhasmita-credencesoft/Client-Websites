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
  premiumRoom01: 'premiumRoom:0', premiumRoom02: 'executive:0', premiumRoom03: 'suite:0',
  premiumReception: 'premiumCommon:1', premiumLift: 'premiumCommon:2', premiumHall: 'premiumCommon:3',
};

export function photoKey(group: PhotoGroup, index: number): PhotoKey {
  return `${group}:${index}`;
}

export function thumbnail(url: string) {
  return url.replace(/^\/images\//, '/images/thumbs/');
}

export function img(key: AssetKey, width: number): string {
  const asset = key as keyof typeof manifest.assets;
  const local = key.includes(':') ? key : covers[asset];
  if (local) {
    const [group, index] = local.split(':');
    const path = photos[group as PhotoGroup].files[Number(index)];
    const prefix = width <= 560 && path.endsWith('.avif') ? '/images/thumbs/' : '/images/';
    return prefix + 'greenstar-avif/' + path.split('/').map(encodeURIComponent).join('/');
  }
  const file = manifest.assets[asset];
  const prefix = width <= 560 && !file.includes('/') ? '/images/thumbs/' : '/images/';
  return prefix + file;
}

/** CSS `background-image` value for an asset. */
export const bg = (key: AssetKey, width: number): string => `url("${img(key, width)}")`;

const landmarks: Record<string, string> = {
  skyLanternDay: 'Sky Lantern in daylight', skyLanternEvening: 'Sky Lantern in the evening',
  sumHospital: 'SUM Hospital', khandagiri: 'Khandagiri caves', lingaraj: 'Lingaraj Temple',
  nandankanan: 'Nandankanan Zoological Park', wonderla: 'Wonderla amusement park',
  dhauli: 'Dhauli Peace Pagoda', puri: 'Puri', konark: 'Konark Sun Temple', logo: 'The Greenstar Inn',
  propPremium: 'The Greenstar Inn Premium exterior',
  premiumHeroOpening: 'The Greenstar Inn Premium exterior and lawn',
  brandDining: 'Sky Lantern dining room at The Greenstar Inn',
  brandPremiumEvening: 'Evening exterior view of The Greenstar Inn Premium',
};

export function photoAlt(key: AssetKey): string {
  const local = key.includes(':') ? key : covers[key as keyof typeof manifest.assets];
  if (!local) return landmarks[key] || 'The Greenstar Inn, Bhubaneswar';
  const [name, number] = local.split(':');
  const group = name as PhotoGroup;
  const i = Number(number);
  const label = photos[group].label;
  if (group === 'airportFront') {
    return ['Entrance sign', 'Front entrance', 'Green hotel facade', 'Reception desk', 'Guest corridor', 'Hallway'][i] + ' at The Greenstar Inn Airport';
  }
  if (group === 'premiumCommon') {
    return (['Hotel exterior', 'Reception desk', 'Lobby', 'Lift'][i] || (i === 9 || i === 13 ? 'Lobby seating' : 'Lobby and reception')) + ' at The Greenstar Inn Premium';
  }
  const bathroomStart: Partial<Record<PhotoGroup, number>> = { deluxe: 5, twin: 15, premiumRoom: 10, executive: 5, suite: 6 };
  const view = i >= (bathroomStart[group] ?? Infinity) ? 'bathroom'
    : group === 'conference' ? 'meeting table' : group === 'suite' && i === 5 ? 'entrance'
    : group === 'airportSuite' ? 'double bed with gold tree mural' : 'bedroom';
  const hotel = ['premiumRoom', 'executive', 'suite', 'balcony', 'conference'].includes(group) ? 'Premium' : 'Airport';
  return `${label} ${view} at The Greenstar Inn ${hotel}, view ${i + 1}`;
}
