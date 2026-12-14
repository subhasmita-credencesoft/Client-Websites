'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { AvailabilityResponse, Room, TaxDetail } from '@domain/ports/availability.port';
import {
  DEFAULT_CHECK_IN,
  DEFAULT_CHECK_OUT,
  MAX_ADULTS,
  MAX_CHILDREN,
  MAX_ROOMS,
  clampAdults,
  clampChildren,
  clampRooms,
  getDefaultStayRange,
  resolveEffectiveDates,
} from '@domain/booking/rules';
import { useAppPorts } from '@features/_shared/AppPortsContext';

export { MAX_ADULTS, MAX_CHILDREN, MAX_ROOMS };

export type AvailabilityStatus = 'loading' | 'ready' | 'error';

interface BookingApi {
  checkIn: string | null;
  checkOut: string | null;
  roomsCount: number;
  adults: number;
  children: number;
  guestsTouched: boolean;
  effectiveIn: string;
  effectiveOut: string;
  nights: number;
  guests: number;
  availability: AvailabilityResponse | null;
  rooms: Room[];
  taxDetails: TaxDetail[];
  availabilityStatus: AvailabilityStatus;
  isRefreshing: boolean;
  availabilityError: string | null;
  setDates: (checkIn: string | null, checkOut: string | null) => void;
  setRoomsCount: (n: number) => void;
  setAdults: (n: number) => void;
  setChildren: (n: number) => void;
  refreshAvailability: () => void;
}

const BookingContext = createContext<BookingApi | null>(null);

export function BookingProvider({ children: content }: { children: ReactNode }) {
  const { availability: availabilityPort } = useAppPorts();
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [defaultRange, setDefaultRange] = useState({ checkIn: DEFAULT_CHECK_IN, checkOut: DEFAULT_CHECK_OUT });
  const [mounted, setMounted] = useState(false);

  const [roomsCount, setRoomsState] = useState(1);
  const [adults, setAdultsState] = useState(1);
  const [kids, setKids] = useState(0);
  const [guestsTouched, setGuestsTouched] = useState(false);

  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [availabilityStatus, setAvailabilityStatus] = useState<AvailabilityStatus>('loading');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    setDefaultRange(getDefaultStayRange());
    setMounted(true);
  }, []);

  const setDates = useCallback((i: string | null, o: string | null) => {
    setCheckIn(i);
    setCheckOut(o);
  }, []);

  const setRoomsCount = useCallback((n: number) => {
    setRoomsState(clampRooms(n));
    setGuestsTouched(true);
  }, []);

  const setAdults = useCallback((n: number) => {
    setAdultsState(clampAdults(n));
    setGuestsTouched(true);
  }, []);

  const setChildren = useCallback((n: number) => {
    setKids(clampChildren(n));
    setGuestsTouched(true);
  }, []);

  const refreshAvailability = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  const { effectiveIn, effectiveOut, nights } = useMemo(
    () => resolveEffectiveDates(checkIn, checkOut, defaultRange.checkIn, defaultRange.checkOut),
    [checkIn, checkOut, defaultRange],
  );

  const guests = adults + kids;

  useEffect(() => {
    if (!mounted) return;
    const controller = new AbortController();

    if (hasLoadedRef.current) {
      setIsRefreshing(true);
    } else {
      setAvailabilityStatus('loading');
    }
    setAvailabilityError(null);

    availabilityPort
      .checkAvailability(
        {
          fromDate: effectiveIn,
          toDate: effectiveOut,
          noOfRooms: roomsCount,
          noOfPersons: guests,
        },
        controller.signal,
      )
      .then((snapshot) => {
        if (controller.signal.aborted) return;
        hasLoadedRef.current = true;
        setAvailability(snapshot);
        setAvailabilityStatus('ready');
        setIsRefreshing(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Unable to fetch room availability';
        setAvailabilityError(message);
        setIsRefreshing(false);
        if (!hasLoadedRef.current) setAvailabilityStatus('error');
      });

    return () => controller.abort();
  }, [mounted, availabilityPort, effectiveIn, effectiveOut, roomsCount, guests, reloadTick]);

  const value = useMemo<BookingApi>(
    () => ({
      checkIn,
      checkOut,
      roomsCount,
      adults,
      children: kids,
      guestsTouched,
      effectiveIn,
      effectiveOut,
      nights,
      guests,
      availability,
      rooms: availability?.rooms ?? [],
      taxDetails: availability?.taxDetails ?? [],
      availabilityStatus,
      isRefreshing,
      availabilityError,
      setDates,
      setRoomsCount,
      setAdults,
      setChildren,
      refreshAvailability,
    }),
    [
      checkIn,
      checkOut,
      roomsCount,
      adults,
      kids,
      guestsTouched,
      effectiveIn,
      effectiveOut,
      nights,
      guests,
      availability,
      availabilityStatus,
      isRefreshing,
      availabilityError,
      setDates,
      setRoomsCount,
      setAdults,
      setChildren,
      refreshAvailability,
    ],
  );

  return <BookingContext.Provider value={value}>{content}</BookingContext.Provider>;
}

export function useBooking(): BookingApi {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
}
