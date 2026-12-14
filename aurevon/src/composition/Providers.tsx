'use client';

import type { ReactNode } from 'react';
import { AppPortsProvider, type AppPorts } from '@features/_shared';
import { BookingProvider } from '@features/booking';
import { assetResolver } from '@infra/assets/asset.adapter';
import { FULL_ADDRESS, SITE } from '@infra/config/hotel.config';
import { whatsappMessaging } from '@infra/messaging/whatsapp.adapter';
import { theHotelMateAdapter } from '@infra/pms/thehotelmate.adapter';
import { introStorageAdapter } from '@infra/storage/intro-session.adapter';
import { FlightProvider } from '@shared/motion/FlightContext';

const PORTS: AppPorts = {
  hotel: SITE,
  fullAddress: FULL_ADDRESS,
  assets: assetResolver,
  availability: theHotelMateAdapter,
  messaging: whatsappMessaging,
  introStorage: introStorageAdapter,
};

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppPortsProvider value={PORTS}>
      <BookingProvider>
        <FlightProvider>{children}</FlightProvider>
      </BookingProvider>
    </AppPortsProvider>
  );
}
