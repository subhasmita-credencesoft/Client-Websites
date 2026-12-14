export const ASSET_KEYS = [
  'slide1',
  'slide2',
  'slide3',
  'cloud',
  'thumbTuk',
  'thumbMarket',
  'thumbArun',
  'room1',
  'room2',
  'room3',
  'room4',
  'room5',
  'room6',
  'room7',
  'room8',
  'interior1',
  'interior2',
  'interior3',
  'avatar1',
  'avatar2',
  'avatar3',
  'lingaraj',
  'udayagiri',
  'dhauli',
  'nandankanan',
  'puri',
  'konark',
  'odiaFood',
] as const;

export type AssetKey = (typeof ASSET_KEYS)[number];

export interface AssetEntry {
  file: string;
  widths: number[];
}

export interface AssetResolver {
  img: (key: AssetKey, width: number) => string;
  bg: (key: AssetKey, width: number) => string;
}
