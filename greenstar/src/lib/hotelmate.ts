const AVAILABILITY_ENDPOINT = 'https://api.thehotelmate.co/api/thm/checkAvailability';

type Value = string | number | null | undefined;
interface RawPlan {
  code?: string | null; name?: string | null; amount?: Value; status?: string | null; currencyCode?: string | null;
  effectiveDate?: string | null; expiryDate?: string | null; description?: string | null; restriction?: string | null;
  extraChargePerPerson?: Value; extraChargePerChild?: Value; minimumOccupancy?: Value; maximumOccupancy?: Value;
  extraChargePerChild3To5yrs?: Value; childAgeLimit?: Value; noOfChildren?: Value;
  minimumLengthOfStay?: Value; maximumLengthOfStay?: Value; dayOfTheWeekList?: string[] | null;
  propertyServicesList?: Array<{ name?: string | null }> | null; active?: boolean | null;
}
interface RawNight {
  date?: string | null; noOfAvailable?: Value; status?: string | null; price?: Value; roomRatePlans?: RawPlan[] | null;
  ratePlanCode?: string | null; ratePlanName?: string | null; description?: string | null; restriction?: string | null;
}
interface RawRoom {
  id?: number; name?: string | null; description?: string | null; roomOnlyPrice?: Value;
  minimumOccupancy?: Value; maximumOccupancy?: Value; noOfRooms?: Value; noOfChild?: Value;
  extraChargePerPerson?: Value; minimumLengthOfStay?: Value; maximumLengthOfStay?: Value;
  alias?: string | null; businessProductName?: string | null; badge?: string | null; summary?: string | null;
  highlights?: Array<string | { name?: string | null }> | null; featured?: boolean | null; dayTrip?: boolean | null; shared?: boolean | null;
  size?: string | number | null; smoking?: boolean | string | null;
  imageUrl?: string | null;
  imageList?: Array<{ url?: string | null; description?: string | null }> | null;
  roomFacilities?: Array<{ name?: string | null }> | null; amenities?: Array<string | { name?: string | null }> | null;
  ratesAndAvailabilityDtos?: RawNight[] | null;
}
interface RawAvailability {
  name?: string | null;
  roomList?: RawRoom[] | null;
  propertyServicesList?: Array<{ name?: string | null }> | null;
}
interface Search { fromDate: string; toDate: string; noOfRooms: number; noOfPersons: number }

export interface HotelMateNightRate { date: string; amount: number | null; status: string; available: number | null }
export interface HotelMateRatePlan {
  code: string; name: string; currency: string; status: string; description: string; effectiveDate: string | null;
  expiryDate: string | null; restriction: string; extraChargePerPerson: number | null; extraChargePerChild: number | null;
  minimumOccupancy: number | null; maximumOccupancy: number | null; nightlyRates: HotelMateNightRate[];
  availableForStay: boolean; total: number | null; averagePerNight: number | null;
  extraChargePerChild3To5yrs: number | null; childAgeLimit: number | null; noOfChildren: number | null;
  minimumLengthOfStay: number | null; maximumLengthOfStay: number | null; weekdays: string[]; services: string[]; active: boolean | null;
}
export interface HotelMateRoom {
  id: number; name: string; description: string; price: number | null; available: number | null; availabilityStatus: string | null;
  minimumOccupancy: number; maximumOccupancy: number | null; inventory: number | null; children: number | null;
  roomSize: number | string | null; smoking: boolean | string | null; imageUrl: string | null; imageDescription: string;
  images: Array<{ url: string; description: string }>; amenities: string[]; ratePlans: HotelMateRatePlan[]; hourly: boolean;
  alias: string; businessProductName: string; badge: string; summary: string; highlights: string[]; featured: boolean;
  dayTrip: boolean; shared: boolean; extraChargePerPerson: number | null; minimumLengthOfStay: number | null; maximumLengthOfStay: number | null;
}
export interface HotelMateAvailability { property: string; fromDate: string; toDate: string; rooms: HotelMateRoom[]; services: string[] }

function plainText(value: Value) {
  return String(value ?? '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/\s+/g, ' ').trim();
}

function number(value: Value): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() && Number.isFinite(Number(value))) return Number(value);
  return null;
}

function normalizeImageUrl(raw: string | null | undefined): string | null {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) return trimmed;
  return null;
}

function mapRoom(room: RawRoom, search: Search, nights: number): HotelMateRoom {
  const rates = (room.ratesAndAvailabilityDtos ?? [])
    .filter((rate) => rate.date)
    .map((rate) => ({ ...rate, dateKey: rate.date!.slice(0, 10) }));
  const stayRates = rates.filter((rate) => rate.dateKey >= search.fromDate && rate.dateKey < search.toDate);
  const coveredStay = nights > 0 && stayRates.length === nights;
  const plans = new Map<string, Omit<HotelMateRatePlan, 'nightlyRates' | 'availableForStay' | 'total' | 'averagePerNight'> & { nightlyRates: HotelMateNightRate[] }>();

  for (const rate of stayRates) {
    const rawPlans = rate.roomRatePlans?.length
      ? rate.roomRatePlans
      : rate.price !== null && rate.price !== undefined
        ? [{
          code: rate.ratePlanCode,
          name: rate.ratePlanName || 'Room rate',
          amount: rate.price,
          status: rate.status,
          description: rate.description,
          restriction: rate.restriction,
        }]
        : [];
    for (const rawPlan of rawPlans) {
      const name = plainText(rawPlan.name) || 'Room rate';
      const code = plainText(rawPlan.code) || name;
      const key = `${code}:${name}`;
      const plan = plans.get(key) ?? {
        code, name, currency: plainText(rawPlan.currencyCode) || 'INR', status: plainText(rawPlan.status) || 'Unknown',
        description: plainText(rawPlan.description), effectiveDate: rawPlan.effectiveDate ?? null, expiryDate: rawPlan.expiryDate ?? null,
        restriction: plainText(rawPlan.restriction), extraChargePerPerson: number(rawPlan.extraChargePerPerson),
        extraChargePerChild: number(rawPlan.extraChargePerChild), minimumOccupancy: number(rawPlan.minimumOccupancy),
        maximumOccupancy: number(rawPlan.maximumOccupancy), nightlyRates: [],
        extraChargePerChild3To5yrs: number(rawPlan.extraChargePerChild3To5yrs), childAgeLimit: number(rawPlan.childAgeLimit),
        noOfChildren: number(rawPlan.noOfChildren), minimumLengthOfStay: number(rawPlan.minimumLengthOfStay),
        maximumLengthOfStay: number(rawPlan.maximumLengthOfStay), weekdays: rawPlan.dayOfTheWeekList ?? [],
        services: (rawPlan.propertyServicesList ?? []).map((service) => plainText(service.name)).filter(Boolean), active: rawPlan.active ?? null,
      };
      plan.nightlyRates.push({ date: rate.dateKey, amount: number(rawPlan.amount), status: plainText(rawPlan.status) || 'Unknown', available: number(rate.noOfAvailable) });
      if (plan.status.toLowerCase() !== 'closed' && rawPlan.status?.toLowerCase() === 'closed') plan.status = 'Closed';
      plans.set(key, plan);
    }
  }

  const ratePlans: HotelMateRatePlan[] = [...plans.values()].map((plan) => {
    const nightlyRates = plan.nightlyRates.sort((a, b) => a.date.localeCompare(b.date));
    const complete = nights > 0 && nightlyRates.length === nights && nightlyRates.every((night) => night.amount !== null && night.status.toLowerCase() !== 'closed');
    const roomsInStock = coveredStay && stayRates.every((rate) => (number(rate.noOfAvailable) ?? 0) >= search.noOfRooms);
    const availableForStay = complete && roomsInStock && !stayRates.some((rate) => rate.status?.toLowerCase() === 'closed');
    const total = complete ? nightlyRates.reduce((sum, night) => sum + (night.amount ?? 0), 0) : null;
    return { ...plan, nightlyRates, availableForStay, total, averagePerNight: total === null || nights <= 0 ? null : total / nights };
  });

  const available = stayRates.map((rate) => number(rate.noOfAvailable)).filter((value): value is number => value !== null);
  const listedImages = (room.imageList ?? [])
    .map((image) => ({ url: normalizeImageUrl(image.url), description: plainText(image.description) }))
    .filter((image): image is { url: string; description: string } => Boolean(image.url));
  const fallbackPrimary = normalizeImageUrl(room.imageUrl);
  const images = listedImages.length
    ? listedImages
    : fallbackPrimary
      ? [{ url: fallbackPrimary, description: plainText(room.name) }]
      : [];
  const amenities = [
    ...(room.roomFacilities ?? []).map((facility) => plainText(facility.name)),
    ...(room.amenities ?? []).map((amenity) => plainText(typeof amenity === 'string' ? amenity : amenity.name)),
  ].filter(Boolean);
  const highlights = (room.highlights ?? []).map((item) => plainText(typeof item === 'string' ? item : item.name)).filter(Boolean);
  const firstNight = stayRates.find((rate) => rate.dateKey === search.fromDate);
  const prices = ratePlans.map((plan) => plan.averagePerNight).filter((value): value is number => value !== null);
  const closed = stayRates.some((rate) => rate.status?.toLowerCase() === 'closed');

  return {
    id: room.id ?? 0,
    name: plainText(room.name),
    description: plainText(room.description),
    price: prices.length ? Math.min(...prices) : number(firstNight?.price) ?? number(room.roomOnlyPrice),
    available: coveredStay && available.length === nights ? Math.min(...available) : null,
    availabilityStatus: closed ? 'Closed' : coveredStay ? firstNight?.status ?? null : null,
    minimumOccupancy: number(room.minimumOccupancy) ?? 1,
    maximumOccupancy: number(room.maximumOccupancy),
    children: number(room.noOfChild),
    roomSize: room.size ?? null,
    smoking: room.smoking ?? null,
    inventory: number(room.noOfRooms),
    imageUrl: images[0]?.url ?? null,
    imageDescription: images[0]?.description ?? '',
    images,
    amenities: [...new Set(amenities)],
    ratePlans,
    hourly: /hourly/i.test(room.name ?? ''),
    alias: plainText(room.alias),
    businessProductName: plainText(room.businessProductName),
    badge: plainText(room.badge),
    summary: plainText(room.summary),
    highlights,
    featured: room.featured ?? false,
    dayTrip: room.dayTrip ?? false,
    shared: room.shared ?? false,
    extraChargePerPerson: number(room.extraChargePerPerson),
    minimumLengthOfStay: number(room.minimumLengthOfStay),
    maximumLengthOfStay: number(room.maximumLengthOfStay),
  };
}

export async function fetchHotelMateAvailability(search: Search, signal: AbortSignal, propertyId: number): Promise<HotelMateAvailability> {
  const url = new URL(`${AVAILABILITY_ENDPOINT}/${propertyId}`);
  url.search = new URLSearchParams({
    fromDate: search.fromDate,
    toDate: search.toDate,
    noOfRooms: String(search.noOfRooms),
    noOfPersons: String(search.noOfPersons),
  }).toString();

  const response = await fetch(url, { signal, cache: 'no-store' });
  const body = await response.text();
  if (!response.ok) throw new Error(`HotelMate availability returned HTTP ${response.status}.`);

  let raw: RawAvailability;
  try { raw = JSON.parse(body) as RawAvailability; } catch {
    throw new Error('HotelMate returned an unreadable response.');
  }
  if (!Array.isArray(raw.roomList)) throw new Error('HotelMate response did not include a room list.');

  const nights = Math.round((Date.parse(`${search.toDate}T00:00:00Z`) - Date.parse(`${search.fromDate}T00:00:00Z`)) / 86400000);
  if (nights <= 0) throw new Error('Check-out date must be after check-in date.');
  return {
    property: plainText(raw.name) || 'The Greenstar Inn',
    fromDate: search.fromDate,
    toDate: search.toDate,
    rooms: raw.roomList.map((room) => mapRoom(room, search, nights)),
    services: (raw.propertyServicesList ?? []).map((service) => plainText(service.name)).filter(Boolean),
  };
}
