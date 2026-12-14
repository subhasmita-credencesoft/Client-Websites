export type AmenityIcon =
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
  | 'banquet';

export type HighlightIcon = 'rail' | 'ac' | 'care' | 'cab';

export interface Amenity {
  icon: AmenityIcon;
  label: string;
}
