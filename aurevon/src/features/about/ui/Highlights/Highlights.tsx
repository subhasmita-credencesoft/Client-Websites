'use client';

import { splitPropertyServices } from '@domain/booking/rules';
import type { AmenityIcon as AmenityIconName } from '@domain/hotel/amenities';
import { useBooking } from '@features/booking';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { AmenityIcon } from '@shared/ui/Icons/AmenityIcon';
import s from './Highlights.module.scss';

function mapIcon(name: string): AmenityIconName {
  const lower = name.toLowerCase();
  if (lower.includes('air')) return 'ac';
  if (lower.includes('tv')) return 'tv';
  if (lower.includes('parking')) return 'cab';
  if (lower.includes('housekeeping')) return 'service';
  return 'desk';
}

export function Highlights() {
  const { availability, availabilityStatus } = useBooking();
  const { facilities } = splitPropertyServices(availability?.propertyServices ?? []);
  const items = facilities.slice(0, 4);

  return (
    <section className={s.section} aria-labelledby="why-title">
      <Reveal>
        <p className={s.eyebrow}>Property Amenities</p>
        <h2 id="why-title" className={s.title}>
          Designed for a comfortable stay
        </h2>
      </Reveal>

      <div className={s.grid}>
        {availabilityStatus === 'loading'
          ? [0, 1, 2, 3].map((k) => <div key={k} className={s.skeleton} aria-hidden="true" />)
          : items.map((item, i) => (
              <Reveal key={item.id ?? `${item.name}-${i}`} delay={i * 90}>
                <div className={s.card}>
                  <span className={s.icon}>
                    {item.logoUrl ? (
                      <img src={item.logoUrl} alt="" width={32} height={32} loading="lazy" />
                    ) : (
                      <AmenityIcon name={mapIcon(item.name)} size={26} />
                    )}
                  </span>
                  <h3>{item.name}</h3>
                  <p>{item.description || item.serviceType || 'Available for all guests.'}</p>
                </div>
              </Reveal>
            ))}
      </div>
    </section>
  );
}
