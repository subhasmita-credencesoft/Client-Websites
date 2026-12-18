import type { AmenityIcon as AmenityKey } from '@/data/site';
import type { HighlightIcon } from '@/data/content';
import {
  BellIcon,
  CarIcon,
  ClockIcon,
  SmileIcon,
  ShirtIcon,
  SnowIcon,
  SparkIcon,
  WalletIcon,
  WavesIcon,
  WifiIcon,
} from './Icons';

interface Props {
  name: AmenityKey | HighlightIcon;
  size?: number;
  className?: string;
}

/** Maps data keys (amenities / highlights) to their icon component. */
export function AmenityIcon({ name, size = 24, className }: Props) {
  const p = { size, className };
  switch (name) {
    case 'wifi':
      return <WifiIcon {...p} />;
    case 'ac':
      return <SnowIcon {...p} />;
    case 'parking':
      return <CarIcon {...p} />;
    case 'service':
      return <BellIcon {...p} />;
    case 'laundry':
      return <ShirtIcon {...p} />;
    case 'desk':
      return <ClockIcon {...p} />;
    case 'waves':
      return <WavesIcon {...p} />;
    case 'wallet':
      return <WalletIcon {...p} />;
    case 'smile':
      return <SmileIcon {...p} />;
    case 'comfort':
      return <SparkIcon {...p} />;
  }
}
