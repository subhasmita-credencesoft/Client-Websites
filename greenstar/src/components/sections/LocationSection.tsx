'use client';

import { getProperty, PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { Reveal } from '@/components/ui/Reveal';
import { PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './LocationSection.module.scss';

export function LocationSection() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = getProperty(booking.propertySlug);
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const items = scoped ? [selectedProperty] : PROPERTIES;

  return (
    <section className={s.section} aria-labelledby="location-title">
      <Reveal>
        <div className={s.panel}>
          <div>
            <p className={s.eyebrow}>Find us</p>
            <h2 id="location-title" className={s.title}>
              {scoped ? selectedProperty.name : 'Two hotels, one welcome'}
            </h2>
            {items.map((p) => (
              <p key={p.slug} className={s.address}>
                <strong>{p.name}:</strong> {p.line1}, {p.line2}, Bhubaneswar, Odisha {p.pin}
              </p>
            ))}

            <ul className={s.points}>
              {scoped ? (
                <>
                  <li>
                    {isPremium
                      ? 'Near SUM Hospital, with casual eateries within a 5-minute walk.'
                      : 'In Forest Park, about 1 km from Biju Patnaik International Airport.'}
                  </li>
                  <li>Check-in {selectedProperty.checkIn} · Check-out {selectedProperty.checkOut}.</li>
                  <li>Free parking and free Wi-Fi on site.</li>
                </>
              ) : (
                <>
                  <li>The Greenstar Inn: about 1 km from Biju Patnaik International Airport.</li>
                  <li>The Greenstar Inn Premium: near SUM Hospital, with casual eateries within a 5-minute walk.</li>
                  <li>Free parking at both hotels.</li>
                </>
              )}
            </ul>

            <div className={s.actions}>
              {items.map((p, i) => (
                <a key={p.slug} href={p.mapsUrl} target="_blank" rel="noopener noreferrer" className={i === 0 ? s.primary : s.secondary}>
                  <PinIcon size={16} /> {scoped ? 'Google Maps' : p.short}
                </a>
              ))}
              {items.map((p) => (
                <a key={`${p.slug}-tel`} href={p.phoneHref} className={s.secondary}>
                  <PhoneIcon size={16} /> {scoped ? p.phone : `${p.short}: ${p.phone}`}
                </a>
              ))}
            </div>
          </div>

          <div className={s.map} aria-hidden="true">
            <span className={s.pin}>
              <PinIcon size={28} />
            </span>
            <p>{scoped ? selectedProperty.name : 'The Greenstar Inn'}</p>
            <small>{scoped ? `${selectedProperty.area} · Bhubaneswar ${selectedProperty.pin}` : 'Airport · SUM Hospital, Bhubaneswar'}</small>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
