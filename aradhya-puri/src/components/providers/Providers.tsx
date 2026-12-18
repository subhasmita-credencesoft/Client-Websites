'use client';

import type { ReactNode } from 'react';
import { BookingProvider } from '@/context/BookingContext';
import { AvailabilityProvider } from '@/context/AvailabilityContext';
import { FlightProvider } from '@/context/FlightContext';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      <AvailabilityProvider>
        <FlightProvider>{children}</FlightProvider>
      </AvailabilityProvider>
    </BookingProvider>
  );
}
