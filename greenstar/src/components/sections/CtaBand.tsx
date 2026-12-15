'use client';

import Link from 'next/link';
import { bg } from '@/data/assets';
import { PROPERTIES, bookingEngineLink } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { Reveal } from '@/components/ui/Reveal';
import { PhoneIcon } from '@/components/ui/Icons';
import s from './CtaBand.module.scss';

export function CtaBand() {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const bookingUrl = bookingEngineLink({
    fromDate: booking.effectiveIn,
    toDate: booking.effectiveOut,
    noOfRooms: booking.roomCount,
    noOfPersons: booking.guests,
    noOfAdults: booking.adults,
    noOfChildren: booking.children,
  }, selectedProperty.slug);
  return (
    <section className={s.section}>
      <Reveal>
        <div className={s.band} style={{ backgroundImage: bg(selectedProperty.slug === PROPERTIES[1].slug ? 'premiumRoom01' : 'hotel1', 1200) }}>
          <div className={s.overlay} />
          <div className={s.content}>
            <h2>Plan your stay in Bhubaneswar</h2>
            <p>Call the front desk, WhatsApp or send an enquiry. We will confirm availability and the best rate for your dates.</p>
            <div className={s.actions}>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={s.call}>
                Book now
              </a>
              <a href={selectedProperty.phoneHref} className={s.call}>
                <PhoneIcon size={16} /> {selectedProperty.phone}
              </a>
              <Link href="/contact" className={s.ghost}>
                Send an enquiry
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
