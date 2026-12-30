'use client';

import { getProperty, PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { Reveal } from '@/components/ui/Reveal';
import { PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './LocationSection.module.scss';

export function LocationSection() {
  const booking = useBooking();
  const selectedProperty = getProperty(booking.propertySlug);
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;

  return (
    <section className={s.section} aria-labelledby="location-title">
      <Reveal>
        <div className={s.panel}>
          <div>
            <p className={s.eyebrow}>Find us</p>
            <h2 id="location-title" className={s.title}>
              {selectedProperty.name}
            </h2>
            <p className={s.address}>
              <strong>Address:</strong> {selectedProperty.line1}, {selectedProperty.line2}, Bhubaneswar, Odisha {selectedProperty.pin}
            </p>

            <ul className={s.points}>
              <li>
                {isPremium
                  ? 'Near SUM Hospital, with casual eateries within a 5-minute walk.'
                  : 'In Forest Park, about 1 km from Biju Patnaik International Airport.'}
              </li>
              <li>Check-in {selectedProperty.checkIn} · Check-out {selectedProperty.checkOut}.</li>
              <li>Free parking and free Wi-Fi on site.</li>
            </ul>

            <div className={s.actions}>
              <a href={selectedProperty.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.primary}>
                <PinIcon size={16} /> Google Maps
              </a>
              <a href={selectedProperty.phoneHref} className={s.secondary}>
                <PhoneIcon size={16} /> {selectedProperty.phone}
              </a>
            </div>
          </div>

          <div className={s.map} aria-hidden="true">
            <span className={s.pin}>
              <PinIcon size={28} />
            </span>
            <p>{selectedProperty.name}</p>
            <small>{selectedProperty.area} · Bhubaneswar {selectedProperty.pin}</small>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
