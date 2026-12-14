'use client';

import type { AmenityIcon as AmenityIconName } from '@domain/hotel/amenities';
import type { RoomFacility } from '@domain/ports/availability.port';
import { AmenityIcon } from '@shared/ui/Icons/AmenityIcon';
import s from './Amenities.module.scss';

function mapFacilityIcon(name: string): AmenityIconName {
  const lower = name.toLowerCase();
  if (lower.includes('air') || lower.includes('ac')) return 'ac';
  if (lower.includes('wifi') || lower.includes('wi-fi')) return 'wifi';
  if (lower.includes('tv')) return 'tv';
  if (lower.includes('parking') || lower.includes('cab')) return 'cab';
  if (lower.includes('bath') || lower.includes('service') || lower.includes('housekeeping')) return 'service';
  return 'desk';
}

export function Amenities({ facilities }: { facilities: readonly RoomFacility[] }) {
  if (facilities.length === 0) {
    return <p className={s.empty}>No room-specific facilities listed in the current API response.</p>;
  }

  return (
    <ul className={s.grid}>
      {facilities.map((facility, idx) => (
        <li key={facility.id || `${facility.name}-${idx}`} className={s.item}>
          {facility.logoUrl ? (
            <img src={facility.logoUrl} alt="" className={s.iconImg} width={24} height={24} loading="lazy" />
          ) : (
            <AmenityIcon name={mapFacilityIcon(facility.name)} size={26} />
          )}
          <span>{facility.name}</span>
        </li>
      ))}
    </ul>
  );
}
