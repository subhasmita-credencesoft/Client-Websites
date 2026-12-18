import manifest from './assets.manifest.json';

export type AssetKey = keyof typeof manifest;
export const img = (key: AssetKey): string => manifest[key];
export const bg = (key: AssetKey): string => `url("${img(key)}")`;

export const roomPhotos: Partial<Record<AssetKey, AssetKey[]>> = {
  room1: ['room1_1', 'room1_2', 'room1_3'],
  room2: ['room2_1', 'room2_2', 'room2_3'],
  room3: ['room3_1', 'room3_2', 'room3_3'],
  room4: ['room4_1', 'room4_2', 'room4_3'],
  room5: ['room5_1', 'room5_2', 'room5_3'],
  room6: ['room6_1', 'room6_2', 'room6_3'],
  room7: ['room7_1', 'room7_2', 'room7_3'],
  room8: ['room8_1', 'room8_2', 'room8_3'],
};
