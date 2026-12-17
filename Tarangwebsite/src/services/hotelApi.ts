import { Room, AmenityItem } from '@/types';
import {
  ApiRoom,
  ApiRatePlan,
  ApiTaxSlab,
  HotelApiResponse,
  AvailabilityQueryParams,
} from '@/types/hotelApi';

// Configuration from Environment Variables with resilient defaults
export const HOTEL_API_CONFIG = {
  baseUrl:
    process.env.NEXT_PUBLIC_HOTEL_API_BASE_URL ||
    'https://api.thehotelmate.co/api/thm/checkAvailability',
  propertyId: process.env.NEXT_PUBLIC_HOTEL_PROPERTY_ID || '2668',
  bookingEngineUrl:
    process.env.NEXT_PUBLIC_BOOKING_ENGINE_URL ||
    'https://bookone.io/Tarangan-Resort?bookingEngine=True',
};

// Date utilities for dynamic checking
export function getTodayDateString(): string {
  const now = new Date();
  return formatDateToYYYYMMDD(now);
}

export function getTomorrowDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return formatDateToYYYYMMDD(tomorrow);
}

export function formatDateToYYYYMMDD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Convert room names to URL slugs
export function slugifyRoomName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Helper to strip HTML tags for clean short descriptions
export function stripHtml(html: string): string {
  if (!html) return '';
  return html
    .replace(/<[^>]*>?/gm, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .trim();
}

// Map facility names to UI icons
function mapFacilityToIcon(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('wifi') || lower.includes('internet')) return 'Wifi';
  if (lower.includes('tv') || lower.includes('television')) return 'Tv';
  if (lower.includes('geyser') || lower.includes('hot water')) return 'ShowerHead';
  if (lower.includes('service') || lower.includes('dine')) return 'Coffee';
  if (lower.includes('sanitizer') || lower.includes('safe') || lower.includes('security')) return 'ShieldCheck';
  if (lower.includes('pool') || lower.includes('swim')) return 'Waves';
  if (lower.includes('air') || lower.includes('ac')) return 'Wind';
  if (lower.includes('park')) return 'Car';
  return 'Sparkles';
}

// Infer category from room name
function inferCategory(name: string): 'Cottage' | 'Deluxe' | 'Suite' | 'Family' | 'Pod' | string {
  const lower = name.toLowerCase();
  if (lower.includes('suite')) return 'Suite';
  if (lower.includes('pod')) return 'Pod';
  if (lower.includes('four bed') || lower.includes('family') || lower.includes('vista four')) return 'Family';
  if (lower.includes('mud') || lower.includes('cottage')) return 'Cottage';
  return 'Deluxe';
}

// Infer bed type from room name and occupancy
function inferBedType(name: string, maxOccupancy: number): string {
  const lower = name.toLowerCase();
  if (lower.includes('four beds') || lower.includes('4 bed')) {
    return '4 Premium Individual / Double Beds';
  }
  if (lower.includes('suite')) {
    return '1 King Size Bed + Living Lounge Sofa Bed';
  }
  if (lower.includes('pod')) {
    return '1 Queen Size Bed';
  }
  if (maxOccupancy >= 4) {
    return '2 King Size Beds';
  }
  return '1 King Size Bed + Extra Mattress on request';
}

// Helper to safely parse positive numbers from API payloads
function safeNumber(val: unknown, fallback: number): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const parsed = Number(val);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

// Helper to safely read non-empty strings
function safeString(val: unknown, fallback = ''): string {
  return typeof val === 'string' ? val : fallback;
}

// Helper to format and safely encode image URLs from CDN
export function formatImageUrl(url?: string | null): string {
  if (typeof url !== 'string') return '/images/facilities/pool-day.jpg';
  const trimmed = url.trim();
  if (!trimmed) return '/images/facilities/pool-day.jpg';
  if (
    !trimmed.startsWith('https://') &&
    !trimmed.startsWith('http://') &&
    !trimmed.startsWith('/')
  ) {
    return '/images/facilities/pool-day.jpg';
  }
  try {
    return encodeURI(decodeURI(trimmed));
  } catch {
    return trimmed;
  }
}

// Compute applicable GST percentage from API tax slabs (e.g., 5% <= 7500, 18% > 7500)
export function getGstPercentageForAmount(
  perNightAmount: number,
  taxSlabs?: ApiTaxSlab[]
): number {
  const amount = Number.isFinite(perNightAmount) && perNightAmount > 0 ? perNightAmount : 0;
  if (Array.isArray(taxSlabs) && taxSlabs.length > 0) {
    const matched = taxSlabs.find(
      (s) =>
        s &&
        Number.isFinite(s.minAmount) &&
        Number.isFinite(s.maxAmount) &&
        amount >= s.minAmount &&
        amount <= s.maxAmount
    );
    if (matched && Number.isFinite(matched.percentage)) {
      return matched.percentage;
    }
  }
  return amount > 7500 ? 18 : 5;
}

// Transform raw API room into typed frontend Room
export function transformApiRoomToRoom(
  apiRoom: ApiRoom,
  propertyContext?: HotelApiResponse | null
): Room {
  const roomName = safeString(apiRoom?.name, 'Deluxe Room').trim() || 'Deluxe Room';
  const roomId = apiRoom?.id != null ? String(apiRoom.id) : slugifyRoomName(roomName) || 'room';
  const numericId = safeNumber(apiRoom?.id, 1);
  const slug = slugifyRoomName(roomName) || roomId;
  const rawDescription = safeString(apiRoom?.description, '');
  const plainDesc = stripHtml(rawDescription);
  const rateDto = Array.isArray(apiRoom?.ratesAndAvailabilityDtos)
    ? apiRoom.ratesAndAvailabilityDtos[0]
    : undefined;
  const rawPrice =
    safeNumber(apiRoom?.roomOnlyPrice, 0) ||
    safeNumber(rateDto?.price, 0) ||
    4000;
  const price = rawPrice > 0 ? rawPrice : 4000;
  const originalPrice = Math.round(price * 1.18);

  // Extract images and safely encode special characters/spaces
  const images = (Array.isArray(apiRoom?.imageList) ? apiRoom.imageList : [])
    .filter((img) => img && typeof img.url === 'string' && img.url.trim().length > 0)
    .map((img) => formatImageUrl(img.url))
    .filter((url): url is string => Boolean(url && url.length > 5));

  // High quality fallback image if empty
  const finalImages = images.length > 0 ? images : ['/images/facilities/pool-day.jpg'];

  // Map facilities to amenities safely
  const validFacilities = (Array.isArray(apiRoom?.roomFacilities) ? apiRoom.roomFacilities : [])
    .filter((fac) => fac && typeof fac.name === 'string' && fac.name.trim().length > 0);

  const amenities: AmenityItem[] = validFacilities.map((fac) => ({
    icon: mapFacilityToIcon(fac.name),
    label: fac.name.trim(),
    imageUrl: fac.imageUrl ? formatImageUrl(fac.imageUrl) : undefined,
    description: safeString(fac.description, fac.name),
  }));

  // Ensure baseline amenities
  if (!amenities.some((a) => a.icon === 'Wifi')) {
    amenities.unshift({ icon: 'Wifi', label: 'Free High-Speed Wi-Fi' });
  }

  const maxGuests = Math.max(1, safeNumber(apiRoom?.maximumOccupancy, 3));
  const minGuests = Math.max(1, safeNumber(apiRoom?.minimumOccupancy, 1));
  const noOfChild = Math.max(0, safeNumber(apiRoom?.noOfChild, 0));
  const noOfRooms = Math.max(1, safeNumber(apiRoom?.noOfRooms, 2));
  const totalNoRooms = Math.max(noOfRooms, safeNumber(rateDto?.totalNoRooms, noOfRooms));
  const minStay = Math.max(1, safeNumber(apiRoom?.minimumLengthOfStay, 1));
  const maxStay = Math.max(minStay, safeNumber(apiRoom?.maximumLengthOfStay, 999));

  const category = inferCategory(roomName);
  const bedType = inferBedType(roomName, maxGuests);

  // Dynamic subtitle & features
  const features = validFacilities.map((f) => f.name.trim());
  if (features.length === 0) {
    features.push('Air Conditioning', 'Private Bathroom', 'High-Speed Wi-Fi', 'Room Service');
  }

  // Normalize all room rate plans from API
  const rawRatePlans = Array.isArray(rateDto?.roomRatePlans) ? rateDto.roomRatePlans : [];
  const ratePlans: ApiRatePlan[] = rawRatePlans
    .filter((plan) => plan && typeof plan === 'object' && plan.active !== false)
    .map((plan) => ({
      ...plan,
      code: safeString(plan.code, 'STD'),
      name: safeString(plan.name, 'Standard Plan'),
      amount: safeNumber(plan.amount, price),
      currencyCode: safeString(plan.currencyCode, 'INR'),
      minimumOccupancy: safeNumber(plan.minimumOccupancy, 1),
      maximumOccupancy: safeNumber(plan.maximumOccupancy, maxGuests),
      minimumLengthOfStay: safeNumber(plan.minimumLengthOfStay, minStay),
      maximumLengthOfStay: safeNumber(plan.maximumLengthOfStay, maxStay),
      extraChargePerPerson: safeNumber(plan.extraChargePerPerson, 0),
      extraChargePerChild: safeNumber(plan.extraChargePerChild, 0),
      status: safeString(plan.status, 'Open'),
    }));

  const taxSlabs = Array.isArray(propertyContext?.taxDetails?.[0]?.taxSlabsList)
    ? propertyContext?.taxDetails?.[0]?.taxSlabsList
    : undefined;

  const propertyServices = Array.isArray(propertyContext?.propertyServicesList)
    ? propertyContext.propertyServicesList.filter(
        (srv) => srv && typeof srv.name === 'string' && srv.name.trim().length > 0
      )
    : [];

  return {
    id: roomId,
    slug,
    title: roomName,
    subtitle: `${category} style accommodation with ${amenities.slice(0, 3).map((a) => a.label).join(', ')}`,
    category,
    price,
    originalPrice,
    rating: 4.8,
    reviewsCount: 45 + (Math.abs(numericId) % 30),
    sizeSqFt: maxGuests >= 5 ? 460 : maxGuests >= 4 ? 400 : 320,
    maxGuests,
    minGuests,
    maxAdults: Math.max(1, maxGuests - noOfChild),
    maxChildren: noOfChild || 1,
    bedType,
    view: 'Garden & Nature Surroundings',
    shortDescription: plainDesc || 'Spacious and comfortable stay experience with modern amenities.',
    fullDescription: rawDescription || `<p>${plainDesc || 'Spacious and comfortable stay experience with modern amenities.'}</p>`,
    images: finalImages,
    features,
    amenities,
    isFeatured: true,
    inventoryCount: totalNoRooms,
    noOfAvailable: rateDto?.noOfAvailable != null ? safeNumber(rateDto.noOfAvailable, totalNoRooms) : totalNoRooms,
    noOfBooked: rateDto?.noOfBooked != null ? safeNumber(rateDto.noOfBooked, 0) : 0,
    noOfOnHold: rateDto?.noOfOnHold != null ? safeNumber(rateDto.noOfOnHold, 0) : 0,
    availabilityStatus: safeString(rateDto?.status, 'Open'),
    restriction: safeString(rateDto?.restriction, 'None'),
    availabilityDate: safeString(rateDto?.date, ''),
    minStay,
    maxStay,
    extraChargePerPerson:
      apiRoom?.extraChargePerPerson != null
        ? safeNumber(apiRoom.extraChargePerPerson, 0)
        : ratePlans[0]?.extraChargePerPerson || 0,
    businessProductName: safeString(apiRoom?.businessProductName, 'Room'),
    ratePlans,
    taxSlabs,
    propertyServices,
    rawApiData: apiRoom,
  };
}

// In-memory client request deduplication & short-lived cache to avoid redundant fetches across Footer/pages
const clientResponseCache = new Map<string, { timestamp: number; data: HotelApiResponse | null }>();
const inflightRequests = new Map<string, Promise<HotelApiResponse | null>>();
const CACHE_TTL_MS = 30_000;

// Fetch raw API response
export async function fetchRawAvailability(
  params?: AvailabilityQueryParams
): Promise<HotelApiResponse | null> {
  const propertyId = params?.propertyId || HOTEL_API_CONFIG.propertyId;
  const fromDate = params?.fromDate || getTodayDateString();
  const toDate = params?.toDate || getTomorrowDateString();
  const noOfRooms = params?.noOfRooms || 1;
  const noOfPersons = params?.noOfPersons || 1;

  const url = `${HOTEL_API_CONFIG.baseUrl}/${propertyId}?fromDate=${encodeURIComponent(
    fromDate
  )}&toDate=${encodeURIComponent(toDate)}&noOfRooms=${noOfRooms}&noOfPersons=${noOfPersons}`;

  const isClient = typeof window !== 'undefined';

  if (isClient) {
    const cached = clientResponseCache.get(url);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS && cached.data) {
      return cached.data;
    }
    const inflight = inflightRequests.get(url);
    if (inflight) {
      return inflight;
    }
  }

  const executeFetch = async (): Promise<HotelApiResponse | null> => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

    try {
      const fetchOptions: RequestInit = {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        ...(isClient ? { cache: 'no-store' } : {}),
        ...(controller ? { signal: controller.signal } : {}),
      };

      const res = await fetch(url, fetchOptions);

      if (!res.ok) {
        console.warn(`Hotel API returned status ${res.status} for ${url}`);
        return null;
      }

      const data: HotelApiResponse = await res.json();
      if (!data || typeof data !== 'object') {
        return null;
      }
      if (isClient) {
        clientResponseCache.set(url, { timestamp: Date.now(), data });
      }
      return data;
    } catch (err) {
      console.warn(`Failed to fetch from Hotel API (${url}):`, err);
      return null;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      if (isClient) {
        inflightRequests.delete(url);
      }
    }
  };

  const promise = executeFetch();
  if (isClient) {
    inflightRequests.set(url, promise);
  }
  return promise;
}

// Main fetch function returning normalized Room[]
export async function fetchAvailableRooms(
  params?: AvailabilityQueryParams
): Promise<Room[]> {
  try {
    const data = await fetchRawAvailability(params);
    if (data && Array.isArray(data.roomList) && data.roomList.length > 0) {
      const transformed: Room[] = [];
      for (const rawRoom of data.roomList) {
        if (!rawRoom || typeof rawRoom !== 'object') continue;
        try {
          transformed.push(transformApiRoomToRoom(rawRoom, data));
        } catch (itemErr) {
          console.warn('Skipping malformed room entry from Hotel API:', itemErr);
        }
      }
      return transformed;
    }
  } catch (err) {
    console.warn('Error in fetchAvailableRooms:', err);
  }

  return [];
}

// Dynamic Booking Engine URL generator matching BookOne query parameters
export function generateBookingEngineUrl(options?: {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  rooms?: number;
  roomId?: string;
  ratePlanCode?: string;
}): string {
  const baseUrl = HOTEL_API_CONFIG.bookingEngineUrl;
  try {
    const url = new URL(baseUrl);

    const parseIsoParts = (dateStr?: string): [string, string, string] | null => {
      if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
      const [y, m, d] = dateStr.split('-');
      return [y, String(parseInt(m, 10)), String(parseInt(d, 10))];
    };

    const inParts = parseIsoParts(options?.checkIn);
    const outParts = parseIsoParts(options?.checkOut);

    if (inParts) {
      url.searchParams.set('checkinDay', inParts[2]);
      url.searchParams.set('checkinMonth', inParts[1]);
      url.searchParams.set('checkinYear', inParts[0]);
    }

    if (outParts && options?.checkOut) {
      url.searchParams.set('checkoutDay', outParts[2]);
      url.searchParams.set('checkoutMonth', outParts[1]);
      url.searchParams.set('checkoutYear', outParts[0]);
      url.searchParams.set('checkOut', options.checkOut);
      url.searchParams.set('toDate', options.checkOut);
      url.searchParams.set('date_to', options.checkOut);
    }

    let nights = 1;
    if (options?.checkIn && options?.checkOut) {
      const d1 = new Date(`${options.checkIn}T00:00:00`);
      const d2 = new Date(`${options.checkOut}T00:00:00`);
      const t1 = d1.getTime();
      const t2 = d2.getTime();
      if (Number.isFinite(t1) && Number.isFinite(t2)) {
        const diff = Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
        if (diff > 0) nights = diff;
      }
    }

    const numAdults =
      typeof options?.adults === 'number' && Number.isFinite(options.adults) && options.adults > 0
        ? Math.floor(options.adults)
        : 1;
    const numChildren =
      typeof options?.children === 'number' && Number.isFinite(options.children) && options.children >= 0
        ? Math.floor(options.children)
        : 0;
    const numGuests = numAdults + numChildren;
    const numRooms =
      typeof options?.rooms === 'number' && Number.isFinite(options.rooms) && options.rooms > 0
        ? Math.floor(options.rooms)
        : 1;

    if (options?.checkIn || options?.checkOut || options?.adults !== undefined) {
      url.searchParams.set('nights', String(nights));
      url.searchParams.set('numGuests', String(numGuests));
      url.searchParams.set('numAdults', String(numAdults));
      url.searchParams.set('Children', String(numChildren));
      url.searchParams.set('rooms', String(numRooms));
    }

    if (options?.roomId) {
      url.searchParams.set('room', options.roomId);
    }
    if (options?.ratePlanCode) {
      url.searchParams.set('ratePlanCode', options.ratePlanCode);
    }

    return url.toString();
  } catch {
    return baseUrl;
  }
}
