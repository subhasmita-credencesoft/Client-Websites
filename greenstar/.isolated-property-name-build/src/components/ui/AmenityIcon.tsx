import type { AmenityIcon as AmenityKey } from '@/data/site';
import type { HighlightIcon } from '@/data/content';
import {
  BellIcon,
  BoltIcon,
  CardIcon,
  CoffeeIcon,
  CarIcon,
  ClockIcon,
  CrossIcon,
  FoodIcon,
  PeopleIcon,
  ShieldIcon,
  ShirtIcon,
  SnowIcon,
  TrainIcon,
  TvIcon,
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
    case 'cab':
      return <CarIcon {...p} />;
    case 'service':
      return <BellIcon {...p} />;
    case 'laundry':
      return <ShirtIcon {...p} />;
    case 'desk':
      return <ClockIcon {...p} />;
    case 'food':
      return <FoodIcon {...p} />;
    case 'doctor':
    case 'care':
      return <CrossIcon {...p} />;
    case 'tv':
      return <TvIcon {...p} />;
    case 'banquet':
      return <PeopleIcon {...p} />;
    case 'rail':
      return <TrainIcon {...p} />;
    case 'power':
      return <BoltIcon {...p} />;
    case 'card':
      return <CardIcon {...p} />;
    case 'coffee':
      return <CoffeeIcon {...p} />;
    case 'safety':
      return <ShieldIcon {...p} />;
  }
}
