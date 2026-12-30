'use client';

import { getProperty, PROPERTIES, SITE } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './ContactDetails.module.scss';

export function ContactDetails() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = getProperty(booking.propertySlug);
  const items = scoped ? [selectedProperty] : PROPERTIES;

  return (
    <div className={s.wrap}>
      {items.map((property) => (
        <a key={`${property.slug}-phone`} href={property.phoneHref} className={s.card}>
          <span className={s.icon}>
            <PhoneIcon size={22} />
          </span>
          <div>
            <h3>{property.name} bookings</h3>
            <p>{property.phone}</p>
          </div>
        </a>
      ))}

      <a href={SITE.phone2Href} className={s.card}>
        <span className={s.icon}>
          <PhoneIcon size={22} />
        </span>
        <div>
          <h3>{SITE.phone2Label}</h3>
          <p>{SITE.phone2}</p>
        </div>
      </a>

      {items.map((p) => (
        <a key={p.slug} href={p.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.card}>
          <span className={s.icon}>
            <PinIcon size={22} />
          </span>
          <div>
            <h3>{p.name}</h3>
            <p>
              {p.line1}, {p.line2}, Bhubaneswar, Odisha {p.pin}<br />
              Check-in {p.checkIn} · Check-out {p.checkOut}<br />
              Call {p.phone}<br />
              {p.email}
            </p>
          </div>
        </a>
      ))}

      <a href={`mailto:${scoped ? selectedProperty.email : SITE.email}`} className={s.card}>
        <span className={s.icon}>
          <MailIcon size={22} />
        </span>
        <div>
          <h3>Email</h3>
          <p>{scoped ? selectedProperty.email : SITE.email}</p>
        </div>
      </a>

      <div className={s.card}>
        <span className={s.icon}>
          <ClockIcon size={22} />
        </span>
        <div>
          <h3>Check-in &amp; Check-out</h3>
          <p>
            {scoped
              ? `Check-in starts at ${selectedProperty.checkIn}. Check-out is at ${selectedProperty.checkOut} at ${selectedProperty.name}.`
              : 'Check-in starts at 12:00 PM. Check-out is 11:00 AM at The Greenstar Inn and 10:00 AM at The Greenstar Inn Premium.'}
          </p>
        </div>
      </div>
    </div>
  );
}
