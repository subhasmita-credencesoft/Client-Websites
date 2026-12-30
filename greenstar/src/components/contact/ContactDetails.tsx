'use client';

import { getProperty, SITE } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './ContactDetails.module.scss';

export function ContactDetails() {
  const booking = useBooking();
  const selectedProperty = getProperty(booking.propertySlug);
  return (
    <div className={s.wrap}>
      <a href={selectedProperty.phoneHref} className={s.card}>
        <span className={s.icon}>
          <PhoneIcon size={22} />
        </span>
        <div>
          <h3>{selectedProperty.name} bookings</h3>
          <p>{selectedProperty.phone}</p>
        </div>
      </a>

      <a href={SITE.phone2Href} className={s.card}>
        <span className={s.icon}>
          <PhoneIcon size={22} />
        </span>
        <div>
          <h3>{SITE.phone2Label}</h3>
          <p>{SITE.phone2}</p>
        </div>
      </a>

      <a href={selectedProperty.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.card}>
        <span className={s.icon}>
          <PinIcon size={22} />
        </span>
        <div>
          <h3>{selectedProperty.name}</h3>
          <p>
            {selectedProperty.line1}, {selectedProperty.line2}, Bhubaneswar, Odisha {selectedProperty.pin}<br />
            Check-in {selectedProperty.checkIn} · Check-out {selectedProperty.checkOut}<br />
            Call {selectedProperty.phone}<br />
            {selectedProperty.email}
          </p>
        </div>
      </a>

      <a href={`mailto:${selectedProperty.email}`} className={s.card}>
        <span className={s.icon}>
          <MailIcon size={22} />
        </span>
        <div>
          <h3>Email</h3>
          <p>{selectedProperty.email}</p>
        </div>
      </a>

      <div className={s.card}>
        <span className={s.icon}>
          <ClockIcon size={22} />
        </span>
        <div>
          <h3>Check-in &amp; Check-out</h3>
          <p>Check-in starts at {selectedProperty.checkIn}. Check-out is at {selectedProperty.checkOut} at {selectedProperty.name}.</p>
        </div>
      </div>
    </div>
  );
}
