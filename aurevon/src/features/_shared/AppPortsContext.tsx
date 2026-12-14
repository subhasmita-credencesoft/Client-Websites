'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { HotelProfile } from '@domain/hotel/entities';
import type { AssetResolver } from '@domain/ports/assets.port';
import type { AvailabilityPort } from '@domain/ports/availability.port';
import type { MessagingPort } from '@domain/ports/messaging.port';
import type { IntroStoragePort } from '@domain/ports/storage.port';

export interface AppPorts {
  hotel: HotelProfile;
  fullAddress: string;
  assets: AssetResolver;
  availability: AvailabilityPort;
  messaging: MessagingPort;
  introStorage: IntroStoragePort;
}

const AppPortsContext = createContext<AppPorts | null>(null);

export function AppPortsProvider({ value, children }: { value: AppPorts; children: ReactNode }) {
  return <AppPortsContext.Provider value={value}>{children}</AppPortsContext.Provider>;
}

export function useAppPorts(): AppPorts {
  const ctx = useContext(AppPortsContext);
  if (!ctx) throw new Error('useAppPorts must be used inside <AppPortsProvider>');
  return ctx;
}
