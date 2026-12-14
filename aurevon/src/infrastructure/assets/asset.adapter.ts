import type { AssetEntry, AssetKey, AssetResolver } from '@domain/ports/assets.port';
import { ENV } from '@infra/config/env';
import manifest from './assets.manifest.json';

const assets: Partial<Record<AssetKey, AssetEntry>> = manifest.assets;

/** Real hotel and Odisha landmark photography stored directly in /public/*.avif. */
const LOCAL_PUBLIC_ASSETS: Partial<Record<AssetKey, string>> = {
  slide1: '/aurovenonfront.avif',
  slide2: '/dininghall.avif',
  slide3: '/receptionfront.avif',
  thumbTuk: '/hotelfromt.avif',
  thumbMarket: '/dininghall.avif',
  thumbArun: '/aurovenonfront.avif',
  room1: '/room1.avif',
  room2: '/room2.avif',
  room3: '/room3.avif',
  room4: '/reception.avif',
  room5: '/dining.avif',
  room6: '/dininghall.avif',
  room7: '/hotelfromt.avif',
  room8: '/aurovenonfront.avif',
  interior1: '/room2.avif',
  interior2: '/room3.avif',
  interior3: '/room4.avif',
  lingaraj: '/places/lingaraj.avif',
  udayagiri: '/places/udayagiri.avif',
  dhauli: '/places/dhauli.avif',
  nandankanan: '/places/nandankanan.avif',
  puri: '/places/puri.avif',
  konark: '/places/konark.avif',
  odiaFood: '/places/odia-food.avif',
};

export function img(key: AssetKey, width: number): string {
  const local = LOCAL_PUBLIC_ASSETS[key];
  if (local) return local;
  if (ENV.useLocalAssets) return `/images/${key}-${width}.webp`;
  const entry = assets[key];
  if (!entry) return '';
  return `${manifest.proxy}${encodeURIComponent(manifest.cdn + entry.file)}&w=${width}&q=85`;
}

export const bg = (key: AssetKey, width: number): string => `url("${img(key, width)}")`;

export const assetResolver: AssetResolver = { img, bg };
