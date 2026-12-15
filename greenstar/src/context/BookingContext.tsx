'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { addDaysKey, nightsBetween, todayKey } from '@/lib/dates';
import { PROPERTIES } from '@/data/site';
const PROPERTY_STORAGE_KEY = 'greenstar-selected-property';
export const MAX_ADULTS = 6;
export const MAX_CHILDREN = 4;
export const MAX_ROOMS = 10;

function validDateKey(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

interface BookingApi {
  propertySlug: string;
  /** raw selection from the search bar (null = not chosen yet) */
  checkIn: string | null;
  checkOut: string | null;
  adults: number;
  children: number;
  roomCount: number;
  /** values with sensible defaults, used by the booking card */
  effectiveIn: string;
  effectiveOut: string;
  nights: number;
  guests: number;
  setDates: (checkIn: string | null, checkOut: string | null) => void;
  setAdults: (n: number) => void;
  setChildren: (n: number) => void;
  setRoomCount: (n: number) => void;
  setProperty: (slug: string) => void;
}

const BookingContext = createContext<BookingApi | null>(null);

export function BookingProvider({ children: content }: { children: ReactNode }) {
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [adults, setAdultsState] = useState(2);
  const [kids, setKids] = useState(0);
  const [roomCount, setRoomCountState] = useState(1);
  const [propertySlug, setPropertySlug] = useState(PROPERTIES[0].slug);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('property');
    let saved: string | null = null;
    try { saved = window.localStorage.getItem(PROPERTY_STORAGE_KEY); } catch { /* Storage can be disabled in private browsing. */ }
    const initial = requested && PROPERTIES.some((property) => property.slug === requested)
      ? requested
      : saved;
    if (initial && PROPERTIES.some((property) => property.slug === initial)) setPropertySlug(initial);

    const fromDate = params.get('fromDate');
    const toDate = params.get('toDate');
    if (validDateKey(fromDate) && validDateKey(toDate) && toDate > fromDate) {
      setCheckIn(fromDate);
      setCheckOut(toDate);
    }

    const requestedRooms = Number(params.get('noOfRooms'));
    if (Number.isInteger(requestedRooms) && requestedRooms >= 1) {
      setRoomCountState(Math.min(MAX_ROOMS, requestedRooms));
    }

    const requestedPersons = Number(params.get('noOfPersons'));
    if (Number.isInteger(requestedPersons) && requestedPersons >= 1) {
      const total = Math.min(MAX_ADULTS + MAX_CHILDREN, requestedPersons);
      setAdultsState(Math.min(MAX_ADULTS, total));
      setKids(Math.max(0, total - MAX_ADULTS));
    }
  }, []);

  const setDates = useCallback((i: string | null, o: string | null) => {
    setCheckIn(i);
    setCheckOut(o);
  }, []);

  const setAdults = useCallback((n: number) => {
    setAdultsState(Math.min(MAX_ADULTS, Math.max(1, n)));
  }, []);

  const setChildren = useCallback((n: number) => {
    setKids(Math.min(MAX_CHILDREN, Math.max(0, n)));
  }, []);

  const setRoomCount = useCallback((n: number) => {
    setRoomCountState(Math.min(MAX_ROOMS, Math.max(1, n)));
  }, []);

  const setProperty = useCallback((slug: string) => {
    if (PROPERTIES.some((property) => property.slug === slug)) {
      setPropertySlug(slug);
      try { window.localStorage.setItem(PROPERTY_STORAGE_KEY, slug); } catch { /* Keep the in-page selection usable without storage. */ }
      const url = new URL(window.location.href);
      if (url.searchParams.has('property')) {
        if (slug === PROPERTIES[0].slug) url.searchParams.delete('property');
        else url.searchParams.set('property', slug);
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
    }
  }, []);

  const value = useMemo<BookingApi>(() => {
    const effectiveIn = checkIn ?? todayKey();
    const effectiveOut = checkOut ?? addDaysKey(effectiveIn, 1);
    return {
      checkIn,
      checkOut,
      propertySlug,
      adults,
      children: kids,
      roomCount,
      effectiveIn,
      effectiveOut,
      nights: Math.max(1, nightsBetween(effectiveIn, effectiveOut)),
      guests: adults + kids,
      setDates,
      setAdults,
      setChildren,
      setRoomCount,
      setProperty,
    };
  }, [checkIn, checkOut, adults, kids, roomCount, propertySlug, setDates, setAdults, setChildren, setRoomCount, setProperty]);

  return <BookingContext.Provider value={value}>{content}</BookingContext.Provider>;
}

export function useBooking(): BookingApi {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
}
