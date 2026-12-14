import { addDaysKey, todayKey } from '@domain/common/dates';
import type { AssetKey } from '@domain/ports/assets.port';
import type {
  AvailabilityPort,
  AvailabilityQuery,
  AvailabilityResponse,
  DailyRoomAvailability,
  PropertyService,
  RatePlan,
  Room,
  RoomFacility,
  TaxDetail,
} from '@domain/ports/availability.port';
import { ENV } from '@infra/config/env';

interface RawFacility {
  id?: number;
  name?: string | null;
  description?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
}

interface RawRatePlan {
  code?: string;
  name?: string;
  effectiveDate?: string;
  expiryDate?: string;
  description?: string | null;
  active?: boolean;
  amount?: number;
  roomId?: number;
  minimumLengthOfStay?: number;
  maximumLengthOfStay?: number;
  status?: string;
  restriction?: string;
  currencyCode?: string;
  minimumOccupancy?: number;
  maximumOccupancy?: number;
  extraChargePerPerson?: number;
  extraChargePerChild?: number;
  noOfChildren?: number;
}

interface RawDailyRate {
  id?: number;
  date?: string;
  price?: number;
  totalNoRooms?: number;
  noOfBooked?: number;
  noOfAvailable?: number;
  noOfOnHold?: number;
  status?: string;
  restriction?: string;
  roomRatePlans?: RawRatePlan[] | null;
}

interface RawImage {
  imageUrl?: string | null;
  url?: string | null;
}

interface RawRoom {
  id: number;
  name: string;
  description?: string | null;
  summary?: string | null;
  noOfRooms?: number;
  minimumOccupancy?: number;
  maximumOccupancy?: number;
  noOfChild?: number;
  minimumLengthOfStay?: number;
  maximumLengthOfStay?: number;
  roomOnlyPrice?: number | null;
  imageList?: Array<string | RawImage> | null;
  roomFacilities?: RawFacility[] | null;
  ratesAndAvailabilityDtos?: RawDailyRate[] | null;
}

interface RawTaxDetail {
  name?: string;
  percentage?: number;
  taxSlabsList?: Array<{ minAmount?: number; maxAmount?: number; percentage?: number }> | null;
}

interface RawPropertyService {
  id?: number | null;
  name?: string | null;
  description?: string | null;
  serviceType?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
}

interface RawPropertyAddress {
  streetNumber?: string | null;
  streetName?: string | null;
  locality?: string | null;
  city?: string | null;
  suburb?: string | null;
  state?: string | null;
  country?: string | null;
  postcode?: string | null;
}

interface RawAvailabilityPayload {
  id?: number;
  name?: string;
  shortName?: string;
  seoFriendlyName?: string | null;
  managerFirstName?: string | null;
  managerLastName?: string | null;
  plan?: string | null;
  email?: string;
  mobile?: string;
  whatsApp?: string;
  address?: RawPropertyAddress | null;
  localCurrency?: string;
  minimumRoooPrice?: number;
  businessDescription?: string | null;
  gstNumber?: string;
  taxDetails?: RawTaxDetail[] | null;
  propertyServicesList?: RawPropertyService[] | null;
  roomList?: RawRoom[] | null;
}

const ROOM_IMAGE_KEYS: readonly AssetKey[] = ['room1', 'room2', 'room3', 'room4', 'room5', 'room6'];
const ROOM_GALLERY_SETS: readonly [AssetKey, AssetKey, AssetKey][] = [
  ['interior1', 'interior2', 'interior3'],
  ['interior2', 'room1', 'interior3'],
  ['interior1', 'room1', 'interior3'],
];

const STATIC_ROUTE_FALLBACK_SLUGS = ['classic-room', 'deluxe-room', 'suite-room'] as const;

export function slugifyRoomName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function stripHtml(raw: string | null | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/p>\s*<p[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&rsquo;/gi, '’')
    .replace(/&lsquo;/gi, '‘')
    .replace(/&rdquo;/gi, '”')
    .replace(/&ldquo;/gi, '“')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractImageUrls(imageList: RawRoom['imageList']): string[] {
  if (!Array.isArray(imageList)) return [];
  const urls: string[] = [];
  for (const item of imageList) {
    if (typeof item === 'string' && item.trim()) {
      urls.push(item.trim());
    } else if (item && typeof item === 'object') {
      const candidate = item.imageUrl ?? item.url;
      if (typeof candidate === 'string' && candidate.trim()) urls.push(candidate.trim());
    }
  }
  return urls;
}

function mapRatePlan(raw: RawRatePlan, fallbackRoomId: number): RatePlan {
  return {
    code: raw.code ?? '',
    name: raw.name ?? 'Standard Rate',
    effectiveDate: raw.effectiveDate ?? '',
    expiryDate: raw.expiryDate ?? '',
    description: stripHtml(raw.description) || null,
    active: raw.active !== false,
    amount: typeof raw.amount === 'number' ? raw.amount : 0,
    roomId: typeof raw.roomId === 'number' ? raw.roomId : fallbackRoomId,
    minimumLengthOfStay: typeof raw.minimumLengthOfStay === 'number' && raw.minimumLengthOfStay > 0 ? raw.minimumLengthOfStay : 1,
    maximumLengthOfStay: typeof raw.maximumLengthOfStay === 'number' && raw.maximumLengthOfStay > 0 ? raw.maximumLengthOfStay : 365,
    status: raw.status ?? 'Open',
    restriction: raw.restriction ?? 'None',
    currencyCode: raw.currencyCode ?? 'INR',
    minimumOccupancy: typeof raw.minimumOccupancy === 'number' ? raw.minimumOccupancy : 1,
    maximumOccupancy: typeof raw.maximumOccupancy === 'number' ? raw.maximumOccupancy : 2,
    extraChargePerPerson: typeof raw.extraChargePerPerson === 'number' ? raw.extraChargePerPerson : 0,
    extraChargePerChild: typeof raw.extraChargePerChild === 'number' ? raw.extraChargePerChild : 0,
    noOfChildren: typeof raw.noOfChildren === 'number' ? raw.noOfChildren : 0,
  };
}

function mapDailyRate(raw: RawDailyRate, roomId: number): DailyRoomAvailability {
  return {
    id: raw.id ?? 0,
    date: raw.date ?? '',
    price: typeof raw.price === 'number' ? raw.price : 0,
    totalNoRooms: typeof raw.totalNoRooms === 'number' ? raw.totalNoRooms : 0,
    noOfBooked: typeof raw.noOfBooked === 'number' ? raw.noOfBooked : 0,
    noOfAvailable: typeof raw.noOfAvailable === 'number' ? raw.noOfAvailable : 0,
    noOfOnHold: typeof raw.noOfOnHold === 'number' ? raw.noOfOnHold : 0,
    status: raw.status ?? 'Open',
    restriction: raw.restriction ?? 'None',
    roomRatePlans: Array.isArray(raw.roomRatePlans)
      ? raw.roomRatePlans.map((p) => mapRatePlan(p, roomId)).filter((p) => p.active)
      : [],
  };
}

function mapFacility(raw: RawFacility): RoomFacility | null {
  const name = raw.name?.trim();
  if (!name) return null;
  return {
    id: typeof raw.id === 'number' ? raw.id : 0,
    name,
    description: (raw.description ?? name).trim(),
    logoUrl: raw.logoUrl?.trim() || null,
    imageUrl: raw.imageUrl?.trim() || null,
  };
}

function mapRoom(raw: RawRoom, index: number, currency: string, usedSlugs: Set<string>): Room {
  const baseSlug = slugifyRoomName(raw.name) || `room-${raw.id}`;
  const slug = usedSlugs.has(baseSlug) ? `${baseSlug}-${raw.id}` : baseSlug;
  usedSlugs.add(slug);

  const dailyRates = Array.isArray(raw.ratesAndAvailabilityDtos)
    ? raw.ratesAndAvailabilityDtos.map((d) => mapDailyRate(d, raw.id))
    : [];

  const ratePlans = dailyRates.find((d) => d.roomRatePlans.length > 0)?.roomRatePlans ?? [];

  const facilities = Array.isArray(raw.roomFacilities)
    ? raw.roomFacilities.map(mapFacility).filter((f): f is RoomFacility => f !== null)
    : [];

  const minOcc = typeof raw.minimumOccupancy === 'number' && raw.minimumOccupancy > 0 ? raw.minimumOccupancy : 1;
  const maxOcc = typeof raw.maximumOccupancy === 'number' && raw.maximumOccupancy > 0 ? raw.maximumOccupancy : minOcc;
  const totalRooms = typeof raw.noOfRooms === 'number' ? raw.noOfRooms : dailyRates[0]?.totalNoRooms ?? 0;

  const noOfAvailable =
    dailyRates.length > 0
      ? Math.min(...dailyRates.map((d) => (d.status.toLowerCase() === 'open' ? d.noOfAvailable : 0)))
      : totalRooms;

  const closedEntry = dailyRates.find((d) => d.status.toLowerCase() !== 'open');
  const status = closedEntry ? closedEntry.status : (dailyRates[0]?.status ?? 'Open');
  const restriction = dailyRates.find((d) => d.restriction && d.restriction !== 'None')?.restriction ?? 'None';

  const positiveDailyPrices = dailyRates.map((d) => d.price).filter((p) => p > 0);
  const nightlyAvg =
    positiveDailyPrices.length > 0
      ? Math.round(positiveDailyPrices.reduce((sum, p) => sum + p, 0) / positiveDailyPrices.length)
      : null;

  const fallbackPlanPrice = ratePlans[0]?.amount && ratePlans[0].amount > 0 ? ratePlans[0].amount : null;
  const roomOnlyPrice = typeof raw.roomOnlyPrice === 'number' && raw.roomOnlyPrice > 0 ? raw.roomOnlyPrice : (fallbackPlanPrice ?? 0);
  const price = nightlyAvg ?? fallbackPlanPrice ?? (roomOnlyPrice > 0 ? roomOnlyPrice : null);

  const description = stripHtml(raw.description) || stripHtml(raw.summary) || `${raw.name} at Aurevon Grand Hotel.`;

  const minLos = ratePlans[0]?.minimumLengthOfStay ?? (typeof raw.minimumLengthOfStay === 'number' && raw.minimumLengthOfStay > 0 ? raw.minimumLengthOfStay : 1);
  const maxLos = ratePlans[0]?.maximumLengthOfStay ?? (typeof raw.maximumLengthOfStay === 'number' && raw.maximumLengthOfStay > 0 ? raw.maximumLengthOfStay : 365);

  const facilityNames = facilities.map((f) => f.name);
  const highlights = [
    `Up to ${maxOcc} guests`,
    noOfAvailable > 0 ? `${noOfAvailable} available` : 'Unavailable',
    ...facilityNames.slice(0, 3),
  ];

  const primaryKey = ROOM_IMAGE_KEYS[index % ROOM_IMAGE_KEYS.length];
  const galleryKeys = [...ROOM_GALLERY_SETS[index % ROOM_GALLERY_SETS.length]];

  return {
    id: raw.id,
    slug,
    name: raw.name,
    description,
    summary: description,
    price,
    roomOnlyPrice,
    currency: ratePlans[0]?.currencyCode || currency,
    noOfRooms: totalRooms,
    noOfAvailable: Math.max(0, noOfAvailable),
    minimumOccupancy: minOcc,
    maximumOccupancy: maxOcc,
    guests: maxOcc,
    noOfChild: typeof raw.noOfChild === 'number' ? raw.noOfChild : 0,
    minimumLengthOfStay: minLos,
    maximumLengthOfStay: maxLos,
    status,
    restriction,
    imageKey: primaryKey,
    galleryKeys,
    imageUrls: extractImageUrls(raw.imageList),
    highlights,
    roomFacilities: facilities,
    ratePlans,
    dailyRates,
  };
}

function mapPayload(payload: RawAvailabilityPayload, query: AvailabilityQuery): AvailabilityResponse {
  const currency = payload.localCurrency || 'INR';
  const usedSlugs = new Set<string>();
  const rooms = Array.isArray(payload.roomList)
    ? payload.roomList.map((room, index) => mapRoom(room, index, currency, usedSlugs))
    : [];

  const taxDetails: TaxDetail[] = Array.isArray(payload.taxDetails)
    ? payload.taxDetails.map((t) => ({
        name: t.name ?? 'GST',
        percentage: typeof t.percentage === 'number' ? t.percentage : 0,
        slabs: Array.isArray(t.taxSlabsList)
          ? t.taxSlabsList.map((s) => ({
              minAmount: typeof s.minAmount === 'number' ? s.minAmount : 0,
              maxAmount: typeof s.maxAmount === 'number' ? s.maxAmount : Number.MAX_SAFE_INTEGER,
              percentage: typeof s.percentage === 'number' ? s.percentage : 0,
            }))
          : [],
      }))
    : [];

  const propertyServices: PropertyService[] = Array.isArray(payload.propertyServicesList)
    ? payload.propertyServicesList
        .filter((s) => typeof s.name === 'string' && s.name.trim().length > 0)
        .map((s) => ({
          id: typeof s.id === 'number' ? s.id : null,
          name: s.name!.trim(),
          description: stripHtml(s.description) || null,
          serviceType: s.serviceType ?? null,
          logoUrl: s.logoUrl?.trim() || null,
          imageUrl: s.imageUrl?.trim() || null,
        }))
    : [];

  const seoFriendlyName = payload.seoFriendlyName?.trim() || 'Aurevon-Grand-Hotel';
  const bookingEngineUrl = `https://bookone.io/${encodeURIComponent(seoFriendlyName)}?bookingEngine=true`;
  const managerName = [payload.managerFirstName?.trim(), payload.managerLastName?.trim()].filter(Boolean).join(' ');

  return {
    propertyId: payload.id ?? ENV.pmsPropertyId,
    propertyName: payload.name ?? 'Aurevon Grand Hotel',
    shortName: payload.shortName ?? 'AGHE',
    seoFriendlyName,
    bookingEngineUrl,
    managerName,
    plan: payload.plan ?? '',
    email: payload.email ?? '',
    mobile: payload.mobile ?? '',
    whatsApp: payload.whatsApp ?? '',
    address: {
      streetNumber: payload.address?.streetNumber ?? '',
      streetName: payload.address?.streetName ?? '',
      locality: payload.address?.locality ?? '',
      city: payload.address?.city ?? '',
      suburb: payload.address?.suburb ?? '',
      state: payload.address?.state ?? '',
      country: payload.address?.country ?? '',
      postcode: payload.address?.postcode ?? '',
    },
    currency,
    minimumRoomPrice: typeof payload.minimumRoooPrice === 'number' ? payload.minimumRoooPrice : 0,
    businessDescription: stripHtml(payload.businessDescription),
    gstNumber: payload.gstNumber ?? '',
    taxDetails,
    propertyServices,
    rooms,
    query,
  };
}

export function buildAvailabilityUrl(query: AvailabilityQuery): string {
  const params = new URLSearchParams({
    fromDate: query.fromDate,
    toDate: query.toDate,
    noOfRooms: String(Math.max(1, query.noOfRooms)),
    noOfPersons: String(Math.max(1, query.noOfPersons)),
  });
  return `${ENV.pmsApiBaseUrl}/checkAvailability/${ENV.pmsPropertyId}?${params.toString()}`;
}

export async function checkAvailability(query: AvailabilityQuery, signal?: AbortSignal): Promise<AvailabilityResponse> {
  const url = buildAvailabilityUrl(query);
  const res = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Availability API responded with status ${res.status}`);
  }
  const json = (await res.json()) as RawAvailabilityPayload;
  return mapPayload(json, query);
}

export const theHotelMateAdapter: AvailabilityPort = {
  checkAvailability,
};

/** Build-time slug discovery for static export (`output: 'export'`). Falls back to route slugs only if offline during build. */
export async function fetchRoomSlugsForBuild(): Promise<string[]> {
  try {
    const fromDate = todayKey();
    const toDate = addDaysKey(fromDate, 1);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const data = await checkAvailability({ fromDate, toDate, noOfRooms: 1, noOfPersons: 1 }, controller.signal);
      if (data.rooms.length > 0) return data.rooms.map((r) => r.slug);
    } finally {
      clearTimeout(timer);
    }
  } catch {
    // Offline/sandbox build fallback keeps static export route generation working cleanly.
  }
  return [...STATIC_ROUTE_FALLBACK_SLUGS];
}
