import Image from 'next/image';
import { SITE } from '@/data/site';

/** Decorative beside the visible hotel name. Keep the artwork's intrinsic aspect ratio. */
export function HotelLogo({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      src={SITE.logo}
      width={913}
      height={868}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      unoptimized
    />
  );
}
