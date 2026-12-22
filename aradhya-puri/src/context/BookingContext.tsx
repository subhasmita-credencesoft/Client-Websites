'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { bookOneUrl } from '@/lib/bookOne';
import { addDaysKey, nightsBetween, todayKey } from '@/lib/dates';

export const MAX_ADULTS = 6;
export const MAX_CHILDREN = 4;

interface BookingApi {
  /** raw selection from the search bar (null = not chosen yet) */
  checkIn: string | null;
  checkOut: string | null;
  adults: number;
  children: number;
  /** values with sensible defaults, used by the booking card */
  today: string;
  effectiveIn: string;
  effectiveOut: string;
  nights: number;
  guests: number;
  rooms: number;
  setRooms: (n: number) => void;
  bookingUrl: string;
  setDates: (checkIn: string | null, checkOut: string | null) => void;
  setAdults: (n: number) => void;
  setChildren: (n: number) => void;
}

const BookingContext = createContext<BookingApi | null>(null);

export function BookingProvider({ children: content }: { children: ReactNode }) {
  const [today, setToday] = useState('');
  useEffect(() => setToday(todayKey()), []);
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [adults, setAdultsState] = useState(1);
  const [rooms, setRoomsState] = useState(1);
  const [kids, setKids] = useState(0);

  const setDates = useCallback((i: string | null, o: string | null) => {
    setCheckIn(i);
    setCheckOut(o);
  }, []);

  const setAdults = useCallback((n: number) => {
    const next = Math.min(MAX_ADULTS, Math.max(1, n));
    setAdultsState(next);
    setRoomsState((prev) => Math.min(prev, next));
  }, []);

  const setRooms = useCallback((n: number) => {
    setRoomsState(Math.min(adults, Math.max(1, n)));
  }, [adults]);

  const setChildren = useCallback((n: number) => {
    setKids(Math.min(MAX_CHILDREN, Math.max(0, n)));
  }, []);

  const value = useMemo<BookingApi>(() => {
    const effectiveIn = checkIn ?? today;
    const effectiveOut = checkOut ?? (effectiveIn ? addDaysKey(effectiveIn, 1) : '');
    return {
      checkIn,
      checkOut,
      adults,
      children: kids,
      today,
      effectiveIn,
      effectiveOut,
      nights: effectiveIn ? Math.max(1, nightsBetween(effectiveIn, effectiveOut)) : 1,
      guests: adults + kids,
      rooms,
      setRooms,
      bookingUrl: bookOneUrl(effectiveIn, effectiveOut, adults, kids, rooms),
      setDates,
      setAdults,
      setChildren,
    };
  }, [today, checkIn, checkOut, adults, kids, rooms, setDates, setAdults, setChildren, setRooms]);

  return <BookingContext.Provider value={value}>{content}</BookingContext.Provider>;
}

export function useBooking(): BookingApi {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
}
