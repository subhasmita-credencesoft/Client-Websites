import type { AssetKey } from './assets';
import { addDaysKey, fromKey, nightsBetween } from '@/lib/dates';
import { availabilityApiUrl, hotelId } from '@/lib/environment';

export const HOTEL_ID = hotelId;

// Only static export paths and local photo assignments live here. New IDs use the shared detail page.
export const roomRoutes: Record<number, { slug: string; photo: AssetKey }> = {
  8961: { slug: 'deluxe-room', photo: 'room2' },
  8962: { slug: 'family-room', photo: 'room3' },
  8963: { slug: 'sea-view-deluxe', photo: 'room1' },
};

export interface Stay {
  from: string;
  to: string;
  adults: number;
  children: number;
  rooms: number;
}

export function availabilityUrl(stay: Stay) {
  const url = new URL(availabilityApiUrl);
  url.pathname = `${url.pathname.replace(/\/+$/, '')}/${HOTEL_ID}`;
  const query = {
    fromDate: stay.from,
    toDate: stay.to,
    noOfRooms: String(stay.rooms),
    noOfPersons: String(stay.adults + stay.children),
  };
  for (const [key, value] of Object.entries(query)) url.searchParams.set(key, value);
  return url.href;
}

export interface Service { name: string; description: string }
type Feature = string | { name: string; description?: string };
interface Rules {
  status?: string;
  stopSellOBE?: boolean;
  restriction?: string;
  minimumLengthOfStay?: number;
  maximumLengthOfStay?: number;
  maximumOccupancy?: number;
}
interface Rate extends Rules {
  code: string;
  name: string;
  amount: number;
  active?: boolean;
  currencyCode?: string;
  effectiveDate?: string;
  expiryDate?: string;
  dayOfTheWeekList?: string[];
  description?: string;
  minimumOccupancy?: number;
  extraChargePerPerson?: number;
  extraChargePerChild?: number;
  propertyServicesList?: Feature[];
}
interface Night extends Rules {
  date: string;
  noOfAvailable: number;
  roomRatePlans?: Rate[];
}
interface RoomRecord extends Rules {
  id: number;
  name: string;
  description?: string;
  size?: string;
  amenities?: Feature[];
  roomFacilities?: Feature[];
  ratesAndAvailabilityDtos?: Night[];
}
interface ResponseData {
  id: number;
  roomList: RoomRecord[] | null;
  propertyServicesList?: Feature[];
}

function plain(value?: string) {
  if (typeof value !== 'string') return '';
  const text = value.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  return text.replace(/\s+/g, ' ').trim();
}

function features(...groups: (Feature[] | undefined)[]): Service[] {
  const unique = new Map<string, Service>();
  for (const group of groups) {
    if (!Array.isArray(group)) continue;
    for (const item of group) {
      const name = plain(typeof item === 'string' ? item : item?.name);
      const description = typeof item === 'string' ? '' : plain(item?.description);
      if (name) unique.set(name.toLowerCase(), { name, description: description === name ? '' : description });
    }
  }
  return Array.from(unique.values());
}

function eligible(rule: Rules, stay: Stay, nights: number) {
  return !rule.stopSellOBE
    && (!rule.status || rule.status.toLowerCase() === 'open')
    && (!rule.restriction || rule.restriction.toLowerCase() === 'none')
    && (!rule.minimumLengthOfStay || rule.minimumLengthOfStay <= nights)
    && (!rule.maximumLengthOfStay || rule.maximumLengthOfStay >= nights)
    && (!rule.maximumOccupancy || rule.maximumOccupancy * stay.rooms >= stay.adults + stay.children);
}

function offers(record: RoomRecord, stay: Stay) {
  const count = nightsBetween(stay.from, stay.to);
  const byDate = new Map((record.ratesAndAvailabilityDtos ?? []).map(day => [day.date, day]));
  const missing = { available: null, plans: [] };
  if (!count || count > byDate.size) return missing;
  const days: Night[] = [];
  for (let i = 0; i < count; i++) {
    const day = byDate.get(addDaysKey(stay.from, i));
    if (!day || !Number.isInteger(day.noOfAvailable)) return missing;
    days.push(day);
  }
  const available = Math.max(0, Math.min(...days.map(day => day.noOfAvailable)));
  if (available < stay.rooms || !eligible(record, stay, count) || days.some(day => !eligible(day, stay, count))) {
    return { available, plans: [] };
  }

  const rates = days.map(day => {
    const weekday = fromKey(day.date).toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    return new Map((day.roomRatePlans ?? []).filter(rate =>
      rate.code && rate.active !== false && eligible(rate, stay, count)
      && Number.isFinite(rate.amount) && rate.amount >= 0
      && (!rate.currencyCode || rate.currencyCode === 'INR')
      && (!rate.effectiveDate || rate.effectiveDate <= day.date)
      && (!rate.expiryDate || rate.expiryDate >= day.date)
      && (!rate.dayOfTheWeekList?.length || rate.dayOfTheWeekList.includes(weekday))
    ).map(rate => [rate.code, rate]));
  });

  const plans = Array.from(rates[0].values()).flatMap(first => {
    const nightly = rates.map(map => map.get(first.code)).filter((rate): rate is Rate => !!rate);
    if (nightly.length !== count) return [];
    const breakdown = nightly.map((rate, i) => ({
      date: days[i].date,
      base: rate.amount,
      extraAdult: rate.extraChargePerPerson,
      extraChild: rate.extraChargePerChild,
      included: rate.minimumOccupancy,
    }));
    return [{
      code: first.code,
      name: plain(first.name) || first.code,
      description: plain(first.description),
      services: features(first.propertyServicesList),
      breakdown,
      total: breakdown.reduce((sum, night) => sum + night.base * stay.rooms, 0),
    }];
  }).sort((a, b) => a.total - b.total);
  return { available, plans };
}

export function readAvailability(data: ResponseData, stay: Stay) {
  if (data?.id !== HOTEL_ID || (data.roomList !== null && !Array.isArray(data.roomList))) {
    throw new Error('Unexpected availability response');
  }
  const services = features(data.propertyServicesList);
  const rooms = (data.roomList ?? []).filter(r => Number.isInteger(r.id) && plain(r.name)).map(record => {
    const route = roomRoutes[record.id];
    const { available, plans } = offers(record, stay);
    const capacity = record.maximumOccupancy || null;
    const status = capacity && capacity * stay.rooms < stay.adults + stay.children
      ? 'Exceeds guest capacity'
      : available === null ? 'Rates not published'
      : available < stay.rooms ? (available === 0 ? 'Sold out' : 'Not enough rooms')
      : !plans.length ? 'No eligible plan'
      : `${available} room${available === 1 ? '' : 's'} available`;
    return {
      id: record.id, name: plain(record.name), description: plain(record.description),
      capacity, size: plain(record.size), status, plans, available,
      href: route ? `/rooms/${route.slug}/` : `/rooms/detail/?id=${record.id}`,
      imageKey: route?.photo ?? 'lobby' as AssetKey,
      facilities: features(record.roomFacilities, record.amenities),
    };
  });
  return { rooms, services };
}

export type Inventory = ReturnType<typeof readAvailability>;
export type Room = Inventory['rooms'][number];
