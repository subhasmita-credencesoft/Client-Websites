'use client';

import { useBooking } from '@/context/BookingContext';

export function BookNow({ className }: { className: string }) {
  const { bookingUrl } = useBooking();
  return (
    <a
      className={className}
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book Now on BookOne (opens in a new tab)"
    >
      Book Now
    </a>
  );
}
