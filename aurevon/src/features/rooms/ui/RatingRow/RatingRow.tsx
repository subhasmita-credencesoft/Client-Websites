'use client';

import { useAppPorts } from '@features/_shared/AppPortsContext';
import s from './RatingRow.module.scss';

export function RatingRow() {
  const { assets, hotel } = useAppPorts();
  return (
    <div className={s.row}>
      <div className={s.score}>
        <div>
          <p>
            <strong>Guest reviews</strong>
          </p>
          <p>Read them on Google Maps</p>
        </div>
      </div>

      <div className={s.avatars} aria-hidden="true">
        {(['avatar1', 'avatar2', 'avatar3'] as const).map((key) => (
          <span key={key} style={{ backgroundImage: `url("${assets.img(key, 120)}")` }} />
        ))}
      </div>

      <a href={hotel.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.rate}>
        Read reviews
      </a>
    </div>
  );
}
