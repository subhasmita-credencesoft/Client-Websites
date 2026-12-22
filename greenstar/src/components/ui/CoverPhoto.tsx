import { img, photoAlt, type AssetKey } from '@/data/assets';

type Props = {
  asset: AssetKey;
  position?: string;
  eager?: boolean;
  width?: number;
};

export function CoverPhoto({ asset, position = 'center', eager = false, width = 1200 }: Props) {
  return (
    <img
      src={img(asset, width)}
      alt={photoAlt(asset)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', objectPosition: position, borderRadius: 'inherit',
        pointerEvents: 'none', zIndex: -1,
      }}
    />
  );
}
