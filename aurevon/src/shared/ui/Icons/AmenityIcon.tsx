import {
  BellIcon,
  CarIcon,
  ClockIcon,
  CrossIcon,
  FoodIcon,
  PeopleIcon,
  ShirtIcon,
  SnowIcon,
  TrainIcon,
  TvIcon,
  WifiIcon,
} from './Icons';

export type SharedAmenityIconKey =
  | 'wifi'
  | 'ac'
  | 'parking'
  | 'service'
  | 'laundry'
  | 'desk'
  | 'food'
  | 'doctor'
  | 'cab'
  | 'tv'
  | 'banquet'
  | 'rail'
  | 'care';

interface Props {
  name: SharedAmenityIconKey;
  size?: number;
  className?: string;
}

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
  }
}
