import Image from 'next/image';
import { img, type AssetKey } from '@/data/assets';

interface Props {
  asset: AssetKey;
  portrait?: AssetKey;
  position?: string;
  critical?: boolean;
  eager?: boolean;
}

/** The parent controls the responsive crop. Each photo has one static AVIF file. */
export function CoverPhoto({ asset, portrait, position = '50%', critical, eager }: Props) {
  const photo = (
    <Image
      alt=""
      fill
      unoptimized
      draggable={false}
      src={img(asset)}
      loading={critical || eager ? 'eager' : 'lazy'}
      fetchPriority={critical ? 'high' : eager ? 'low' : 'auto'}
      style={{ objectFit: 'cover', objectPosition: `center ${position}`, pointerEvents: 'none' }}
    />
  );
  if (!portrait) return photo;
  return (
    <picture>
      <source media="(orientation: portrait)" srcSet={img(portrait)} />
      {photo}
    </picture>
  );
}
