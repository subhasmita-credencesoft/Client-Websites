'use client';

import { InventoryStatus, useAvailability } from '@/context/AvailabilityContext';
import { CheckIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './FacilitiesGrid.module.scss';

export function FacilitiesGrid() {
  const { services } = useAvailability();
  return (
    <section className={s.section} aria-labelledby="facilities-title">
      <SectionHeading
        id="facilities-title"
        eyebrow="Facilities"
        title="Hotel services &amp; nearby places"
        lead="Services and location details supplied by the hotel."
      />

      <InventoryStatus services />
      <div className={s.grid}>
        {services.map((item, i) => (
          <Reveal key={item.name} delay={(i % 3) * 90}>
            <article className={s.card}>
              <span className={s.icon}>
                <CheckIcon size={26} />
              </span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </article>
          </Reveal>
        ))}
      </div>


    </section>
  );
}
