'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { addDaysKey, nightsBetween, todayKey } from '@/lib/dates';
import { bookingEngineLink, isPropertySlug, parsePropertyPath, PROPERTIES, propertyHref } from '@/data/site';

const LEGACY_PROPERTY_STORAGE_KEY = 'greenstar-selected-property';
export const MAX_ADULTS = 6;
export const MAX_CHILDREN = 4;
export const MAX_ROOMS = 10;

function validDateKey(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function readBookingParams(params: URLSearchParams, fallback: {
  checkIn: string | null; checkOut: string | null; roomCount: number; adults: number; children: number;
}) {
  const count = (key: string, alias: string, min: number, max: number) => {
    const raw = params.get(key) ?? params.get(alias);
    if (!raw || !/^\d+$/.test(raw)) return undefined;
    const n = Number(raw);
    return Number.isSafeInteger(n) && n >= min ? Math.min(n, max) : undefined;
  };
  const today = todayKey();
  const parts = ['checkinYear', 'checkinMonth', 'checkinDay'].map(key => params.get(key)?.padStart(2, '0'));
  const start = params.get('fromDate') ?? (parts.every(Boolean) ? parts.join('-') : null);
  const fromDate = validDateKey(start) && start >= today ? start : fallback.checkIn ?? today;
  const end = params.get('toDate');
  const nights = count('nights', 'nights', 1, 3650);
  const toDate = validDateKey(end) && end > fromDate ? end
    : !start && !nights && fallback.checkOut && fallback.checkOut > fromDate
      ? fallback.checkOut : addDaysKey(fromDate, nights ?? 1);
  const total = count('noOfPersons', 'numGuests', 1, MAX_ADULTS + MAX_CHILDREN);
  const children = count('noOfChildren', 'Children', 0, MAX_CHILDREN);
  const adults = count('noOfAdults', 'numAdults', 1, MAX_ADULTS)
    ?? (total ? Math.min(MAX_ADULTS, Math.max(1, total - (children ?? 0))) : fallback.adults);
  const kids = children ?? (total ? Math.min(MAX_CHILDREN, Math.max(0, total - adults)) : fallback.children);
  const noOfRooms = count('noOfRooms', 'numRooms', 1, MAX_ROOMS) ?? fallback.roomCount;
  return { fromDate, toDate, noOfRooms, noOfPersons: adults + kids, adults, kids };
}

export function guestSplit(total: number, currentChildren: number) {
  const adults = Math.min(MAX_ADULTS, Math.max(1, total - currentChildren));
  return { adults, children: total - adults };
}

interface BookingApi {
  ready: boolean;
  isPropertyScoped: boolean;
  bookUrl: string;
  roomsUrl: string;
  hrefFor: (href: string) => string;
  setGuests: (total: number) => void;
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
  const [today, setToday] = useState('');
  useEffect(() => {
    const refresh = () => setToday(todayKey());
    refresh();
    const timer = window.setInterval(refresh, 30000);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [adults, setAdultsState] = useState(2);
  const [kids, setKids] = useState(0);
  const [roomCount, setRoomCountState] = useState(1);
  const pathname = usePathname();
  const router = useRouter();
  const { property: pathProperty, section, isPropertyScoped } = useMemo(() => parsePropertyPath(pathname), [pathname]);
  const propertySlug = pathProperty?.slug ?? PROPERTIES[0].slug;

  useEffect(() => {
    try { window.localStorage.removeItem(LEGACY_PROPERTY_STORAGE_KEY); } catch { /* ignore storage errors */ }

    const params = new URLSearchParams(window.location.search);
    const initialSearch = readBookingParams(params, {
      checkIn: null, checkOut: null, adults: 2, children: 0, roomCount: 1,
    });
    if (params.has('fromDate') || params.has('checkinYear') || params.has('toDate') || params.has('nights')) {
      setCheckIn(initialSearch.fromDate);
      setCheckOut(initialSearch.toDate);
    }
    setRoomCountState(initialSearch.noOfRooms);
    setAdultsState(initialSearch.adults);
    setKids(initialSearch.kids);
  }, []);

  // Preserve legacy ?property=<slug> links by redirecting to the canonical property route.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('property');
    if (!requested || !isPropertySlug(requested)) return;
    if (isPropertyScoped && requested === propertySlug) {
      params.delete('property');
      const query = params.toString();
      window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
      return;
    }
    params.delete('property');
    const query = params.toString();
    const targetPath = propertyHref(requested, section);
    router.replace(`${targetPath}${query ? `?${query}` : ''}${window.location.hash}`);
  }, [isPropertyScoped, propertySlug, router, section]);

  const setDates = useCallback((i: string | null, o: string | null) => {
    if (i && (!validDateKey(i) || i < todayKey())) return;
    setCheckIn(i);
    setCheckOut(i && validDateKey(o) && o > i ? o : null);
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
    if (!isPropertySlug(slug)) return;
    if (isPropertyScoped && slug === propertySlug) return;
    const params = new URLSearchParams(window.location.search);
    params.delete('property');
    // Room IDs are property-specific; switching properties on /room/ lands on the target property's rooms list.
    const nextSection = section === '/room' && slug !== propertySlug ? '/rooms' : section;
    if (nextSection !== '/room') params.delete('id');
    const query = params.toString();
    const target = `${propertyHref(slug, nextSection)}${query ? `?${query}` : ''}${window.location.hash}`;
    router.push(target);
  }, [isPropertyScoped, propertySlug, router, section]);

  const hrefFor = useCallback((href: string) => {
    if (!isPropertyScoped) return href;
    return propertyHref(propertySlug, href);
  }, [isPropertyScoped, propertySlug]);

  const value = useMemo<BookingApi>(() => {
    const effectiveIn = checkIn && checkIn >= today ? checkIn : today;
    const effectiveOut = effectiveIn && checkOut && checkOut > effectiveIn ? checkOut
      : effectiveIn ? addDaysKey(effectiveIn, 1) : '';
    const params = {
      fromDate: effectiveIn, toDate: effectiveOut, noOfRooms: roomCount,
      noOfPersons: adults + kids, noOfAdults: adults, noOfChildren: kids,
    };
    const query = new URLSearchParams();
    if (today) Object.entries(params).forEach(([key, val]) => query.set(key, String(val)));
    const roomsBase = propertyHref(propertySlug, '/rooms');
    return {
      ready: Boolean(today),
      isPropertyScoped,
      bookUrl: bookingEngineLink(today ? params : undefined, propertySlug),
      roomsUrl: query.toString() ? `${roomsBase}?${query.toString()}` : roomsBase,
      hrefFor,
      setGuests(total) {
        if (!Number.isInteger(total) || total < 1 || total > MAX_ADULTS + MAX_CHILDREN) return;
        const split = guestSplit(total, kids);
        setAdults(split.adults);
        setChildren(split.children);
      },
      checkIn: checkIn && checkIn >= today ? checkIn : null,
      checkOut: checkOut && checkOut > effectiveIn ? checkOut : null,
      propertySlug,
      adults,
      children: kids,
      roomCount,
      effectiveIn,
      effectiveOut,
      nights: today ? Math.max(1, nightsBetween(effectiveIn, effectiveOut)) : 1,
      guests: adults + kids,
      setDates,
      setAdults,
      setChildren,
      setRoomCount,
      setProperty,
    };
  }, [today, isPropertyScoped, checkIn, checkOut, adults, kids, roomCount, propertySlug, hrefFor, setDates, setAdults, setChildren, setRoomCount, setProperty]);

  return <BookingContext.Provider value={value}>{content}</BookingContext.Provider>;
}

export function useBooking(): BookingApi {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
}
