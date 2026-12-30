'use client';

import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import { useBooking } from '@/context/BookingContext';
import s from './not-found.module.scss';

export default function NotFound() {
  const booking = useBooking();
  return (
    <div className={s.wrap}>
      <PageHeader propertyAware image="slide1" position="62%" eyebrow="404" title="Page not found" lead="We could not find the page you were looking for." />
      <div className={s.actions}>
        <Link href={booking.hrefFor('/')} className={s.home}>
          Back to home
        </Link>
        <Link href={booking.hrefFor('/rooms')} className={s.rooms}>
          Browse rooms
        </Link>
      </div>
    </div>
  );
}
