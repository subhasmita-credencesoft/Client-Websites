import { addDaysKey, nightsBetween, todayKey } from '@domain/common/dates';
import type { PropertyService, TaxDetail } from '@domain/ports/availability.port';

export const DEFAULT_CHECK_IN = '2026-12-07';
export const DEFAULT_CHECK_OUT = '2026-12-08';
export const MAX_ADULTS = 12;
export const MAX_CHILDREN = 6;
export const MAX_ROOMS = 8;

export const clampAdults = (n: number): number => Math.min(MAX_ADULTS, Math.max(1, n));
export const clampChildren = (n: number): number => Math.min(MAX_CHILDREN, Math.max(0, n));
export const clampRooms = (n: number): number => Math.min(MAX_ROOMS, Math.max(1, n));

export function getDefaultStayRange(): { checkIn: string; checkOut: string } {
  const checkIn = todayKey();
  return { checkIn, checkOut: addDaysKey(checkIn, 1) };
}

export function resolveEffectiveDates(
  checkIn: string | null,
  checkOut: string | null,
  defaultIn = DEFAULT_CHECK_IN,
  defaultOut = DEFAULT_CHECK_OUT,
) {
  const effectiveIn = checkIn ?? defaultIn;
  const effectiveOut = checkOut && checkOut > effectiveIn ? checkOut : checkIn ? addDaysKey(checkIn, 1) : defaultOut;
  const nights = Math.max(1, nightsBetween(effectiveIn, effectiveOut));
  return { effectiveIn, effectiveOut, nights };
}

/** Resolve GST / tax percentage from the property's API tax slabs for a given per-night tariff. */
export function resolveRoomTaxPercentage(nightlyRate: number, taxDetails: readonly TaxDetail[]): { name: string; percentage: number } {
  const primary = taxDetails[0];
  if (!primary) return { name: 'Tax', percentage: 0 };
  const matchingSlab = primary.slabs.find((slab) => nightlyRate >= slab.minAmount && nightlyRate <= slab.maxAmount);
  return {
    name: primary.name || 'GST',
    percentage: matchingSlab ? matchingSlab.percentage : primary.percentage,
  };
}

export function isDistanceService(service: PropertyService): boolean {
  return Boolean(service.serviceType?.startsWith('Distance') || /\s-\s*\d+(?:\.\d+)?\s*km$/i.test(service.name));
}

export function splitPropertyServices(services: readonly PropertyService[]): {
  facilities: PropertyService[];
  distances: PropertyService[];
} {
  const facilities: PropertyService[] = [];
  const distances: PropertyService[] = [];
  for (const s of services) {
    if (isDistanceService(s)) distances.push(s);
    else facilities.push(s);
  }
  return { facilities, distances };
}

export interface BookOneQueryParams {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms?: number;
  roomId?: number;
  planCode?: string;
}

export function buildBookOneEngineUrl(baseUrl: string, params: BookOneQueryParams): string {
  const [year, month, day] = params.checkIn.split('-');
  const nights = Math.max(1, nightsBetween(params.checkIn, params.checkOut));
  const adults = clampAdults(params.adults);
  const children = clampChildren(params.children);
  const totalGuests = adults + children;

  const url = new URL(baseUrl);
  url.searchParams.set('bookingEngine', 'true');
  if (year && month && day) {
    url.searchParams.set('checkinYear', year);
    url.searchParams.set('checkinMonth', String(Number(month)));
    url.searchParams.set('checkinDay', String(Number(day)));
  }
  url.searchParams.set('nights', String(nights));
  url.searchParams.set('numAdults', String(adults));
  url.searchParams.set('Children', String(children));
  url.searchParams.set('numGuests', String(totalGuests));
  if (typeof params.rooms === 'number' && params.rooms > 0) {
    url.searchParams.set('noOfRooms', String(clampRooms(params.rooms)));
  }
  if (typeof params.roomId === 'number' && params.roomId > 0) {
    url.searchParams.set('roomId', String(params.roomId));
  }
  if (params.planCode) {
    url.searchParams.set('planCode', params.planCode);
  }
  return url.toString();
}
