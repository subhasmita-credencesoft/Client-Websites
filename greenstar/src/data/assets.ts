import manifest from './assets.manifest.json';

export type AssetKey = keyof typeof manifest.assets;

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
  const e = manifest.assets[key] as Entry;
  const filename = e.file ?? `${key}.${extOf(e.src)}`;
  return `/images/${filename}`;
}

/** CSS `background-image` value for an asset. */
export const bg = (key: AssetKey, width: number): string => `url("${img(key, width)}")`;
