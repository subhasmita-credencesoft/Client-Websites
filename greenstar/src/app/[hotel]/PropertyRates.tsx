'use client';

import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import s from './property.module.scss';

export function PropertyRates() {
  const { roomsUrl } = useBooking();
  return <Link className={s.rates} href={roomsUrl}>View rooms and rates</Link>;
}
