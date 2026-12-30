'use client';

import { HIGHLIGHTS } from '@/data/content';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { AmenityIcon } from '@/components/ui/AmenityIcon';
import { Reveal } from '@/components/ui/Reveal';
import s from './Highlights.module.scss';

export function Highlights() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const highlights = !scoped
    ? HIGHLIGHTS
    : isPremium
      ? [
        { icon: 'care' as const, title: 'Near SUM Hospital', text: 'The Premium property is on SUM Hospital Road, with eateries within a short walk.' },
        { icon: 'food' as const, title: 'Sky Lantern', text: 'An open-air restaurant is listed at this property. Confirm current service and timings with the front desk.' },
        { icon: 'ac' as const, title: 'Check-in and check-out', text: `Check in from ${selectedProperty.checkIn}; check out by ${selectedProperty.checkOut}.` },
        { icon: 'parking' as const, title: 'Hotel facilities', text: 'See the live HotelMate facilities list for this property on the Facilities page.' },
      ]
      : [
        { icon: 'cab' as const, title: 'By the airport', text: 'The Greenstar Inn is about 1 km from Biju Patnaik International Airport.' },
        { icon: 'care' as const, title: 'Guest policy', text: 'This property is listed for Indian nationals only.' },
        { icon: 'ac' as const, title: 'Check-in and check-out', text: `Check in from ${selectedProperty.checkIn}; check out by ${selectedProperty.checkOut}.` },
        { icon: 'parking' as const, title: 'Hotel facilities', text: 'See the live HotelMate facilities list for this property on the Facilities page.' },
      ];

  return (
    <section className={s.section} aria-labelledby="why-title">
      <Reveal>
        <p className={s.eyebrow}>{scoped ? `Why stay at ${selectedProperty.name}` : 'Why stay with Greenstar'}</p>
        <h2 id="why-title" className={s.title}>
          Simple, comfortable and well placed
        </h2>
      </Reveal>

      <div className={s.grid}>
        {highlights.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <div className={s.card}>
              <span className={s.icon}>
                <AmenityIcon name={item.icon} size={26} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
