'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { availabilityUrl, readAvailability, type Inventory } from '@/data/rooms';
import { useBooking } from './BookingContext';

interface State extends Inventory {
  loading: boolean;
  error: boolean;
  retry: () => void;
}
const Availability = createContext<State | null>(null);

export function AvailabilityProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const enabled = path === '/' || /^\/(rooms|facilities|packages|experiences|about|reviews)(\/|$)/.test(path);
  const { effectiveIn: from, effectiveOut: to, adults, children: kids, rooms } = useBooking();
  const [revision, refresh] = useState(0);
  const [result, setResult] = useState<{ key: string; data?: Inventory; error: boolean }>({ key: '', error: false });
  const key = [from, to, adults, kids, rooms, revision].join('/');
  const retry = () => refresh(n => n + 1);

  useEffect(() => {
    if (!enabled) return;
    const timer = window.setInterval(() => { if (!document.hidden) retry(); }, 120000);
    const resume = () => { if (!document.hidden) retry(); };
    document.addEventListener('visibilitychange', resume);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', resume);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !from || !to) return;
    const stay = { from, to, adults, children: kids, rooms };
    const controller = new AbortController();
    let disposed = false;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    const debounce = window.setTimeout(async () => {
      try {
        const response = await fetch(availabilityUrl(stay), {
          signal: controller.signal, credentials: 'omit', cache: 'no-store',
        });
        if (!response.ok) throw new Error('Availability request failed');
        const data = readAvailability(await response.json(), stay);
        if (!disposed) setResult({ key, data, error: false });
      } catch {
        if (!disposed) setResult(previous => ({ key, data: previous.data, error: true }));
      } finally {
        clearTimeout(timeout);
      }
    }, 220);
    return () => {
      disposed = true;
      clearTimeout(debounce);
      clearTimeout(timeout);
      controller.abort();
    };
  }, [enabled, key, from, to, adults, kids, rooms]);

  const loading = key !== result.key;
  const error = !loading && result.error;
  const data = result.data ?? { rooms: [], services: [] };
  // Keep date inputs mounted during refresh without presenting an older quote.
  const current = loading || error ? {
    services: [],
    rooms: data.rooms.map(room => ({ ...room, available: null, plans: [], status: loading ? 'Checking availability…' : 'Availability unknown' })),
  } : data;
  return <Availability.Provider value={{ ...current, loading, error, retry }}>{children}</Availability.Provider>;
}

export function useAvailability() {
  const state = useContext(Availability);
  if (!state) throw new Error('AvailabilityProvider missing');
  return state;
}

export function InventoryStatus({ services = false }: { services?: boolean }) {
  const state = useAvailability();
  if (state.error) return <p role="alert">Unable to load hotel details. <button type="button" onClick={state.retry}><u>Try again</u></button></p>;
  if (state.loading) return <p role="status">Checking availability…</p>;
  if (services && !state.services.length) return <p>No hotel services listed.</p>;
  if (!services && !state.rooms.length) return <p>No rooms returned. Try different dates or fewer guests.</p>;
  return null;
}
