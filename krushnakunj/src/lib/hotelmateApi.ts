export const HOTELMATE_PROPERTY_ID = 3668;
const AVAILABILITY_ENDPOINT = `https://api.thehotelmate.co/api/thm/checkAvailability/${HOTELMATE_PROPERTY_ID}`;

/** Route aliases preserve the room URLs already used across the site while room details remain API-driven. */
const ROOM_ROUTE_ALIASES = [
  { slug: "studio", roomId: "9013" },
  { slug: "std-deluxe", roomId: "8997" },
  { slug: "std-deluxe-ac", roomId: "8999" },
  { slug: "family-ac", roomId: "8998" },
  { slug: "family", roomId: "9014" },
] as const;

export const staticRoomRouteParams = [
  ...ROOM_ROUTE_ALIASES.map(({ slug }) => ({ room: slug })),
  ...ROOM_ROUTE_ALIASES.map(({ roomId }) => ({ room: roomId })),
];

export function resolveRoomIdFromSlug(routeSegment: string): string {
  return ROOM_ROUTE_ALIASES.find((alias) => alias.slug === routeSegment)?.roomId ?? routeSegment;
}

export function buildRoomDetailPath(roomId: string | number): string {
  const normalizedId = String(roomId);
  const matchedAlias = ROOM_ROUTE_ALIASES.find((alias) => alias.roomId === normalizedId);
  return matchedAlias ? `/rooms/${matchedAlias.slug}/` : `/rooms/?roomId=${encodeURIComponent(normalizedId)}`;
}

export interface AvailabilityQuery {
  fromDate: string;
  toDate: string;
  noOfRooms: number;
  noOfPersons: number;
}

export interface HotelmateImage {
  url: string;
  name: string;
  description: string;
}

export interface HotelmateRatePlan {
  code: string;
  name: string;
  description: string;
  amount: number | null;
  currencyCode: string;
  status: string;
  active: boolean | null;
  effectiveDate: string;
  expiryDate: string;
  minimumLengthOfStay: number | null;
  maximumLengthOfStay: number | null;
  minimumOccupancy: number | null;
  maximumOccupancy: number | null;
  noOfChildren: number | null;
  extraChargePerPerson: number | null;
  extraChargePerChild: number | null;
  extraChargePerChild3To5yrs: number | null;
  restriction: string;
  daysOfWeek: string[];
}

export interface HotelmateDailyRate {
  date: string;
  price: number | null;
  availableRooms: number | null;
  totalRooms: number | null;
  bookedRooms: number | null;
  onHoldRooms: number | null;
  status: string;
  restriction: string;
  plans: HotelmateRatePlan[];
}

export interface HotelmateRoom {
  id: number;
  name: string;
  description: string;
  summary: string;
  images: HotelmateImage[];
  highlights: string[];
  amenities: string[];
  facilities: string[];
  minimumOccupancy: number | null;
  maximumOccupancy: number | null;
  maxChildren: number | null;
  minimumLengthOfStay: number | null;
  maximumLengthOfStay: number | null;
  extraChargePerPerson: number | null;
  roomCount: number | null;
  roomOnlyPrice: number | null;
  size: string;
  smoking: boolean | null;
  shared: boolean | null;
  dayTrip: boolean | null;
  roomDetails: string;
  rates: HotelmateDailyRate[];
}

export interface HotelmateService {
  id: number | null;
  name: string;
  description: string;
}

export interface HotelmateProperty {
  name: string;
  description: string;
  images: HotelmateImage[];
  services: HotelmateService[];
  rooms: HotelmateRoom[];
}

type ApiRecord = Record<string, unknown>;

function asRecord(value: unknown): ApiRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as ApiRecord) : {};
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asFiniteNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) return Number(value);
  return null;
}

function stripHtmlTags(value: unknown): string {
  return asTrimmedString(value)
    .replace(/<\/(p|div|li|br|h[1-6])\s*>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractLabelList(value: unknown): string[] {
  return asArray(value)
    .map((entry) => {
      if (typeof entry === "string") return entry.trim();
      const entryRecord = asRecord(entry);
      const entryName = asTrimmedString(entryRecord.name) || asTrimmedString(entryRecord.title);
      const entryDescription = stripHtmlTags(entryRecord.description);
      if (entryName && entryDescription && entryDescription.toLowerCase() !== entryName.toLowerCase()) {
        return `${entryName} — ${entryDescription}`;
      }
      return entryName || entryDescription;
    })
    .filter(Boolean);
}

function extractImageList(value: unknown): HotelmateImage[] {
  const seenUrls = new Set<string>();
  return asArray(value).flatMap((entry) => {
    const imageRecord = asRecord(entry);
    const imageUrl =
      asTrimmedString(imageRecord.url) ||
      asTrimmedString(imageRecord.imageUrl) ||
      asTrimmedString(imageRecord.path);
    if (!/^https?:\/\//i.test(imageUrl) || seenUrls.has(imageUrl)) return [];
    seenUrls.add(imageUrl);
    return [{ url: imageUrl, name: asTrimmedString(imageRecord.name), description: stripHtmlTags(imageRecord.description) }];
  });
}

function parseRatePlan(value: unknown): HotelmateRatePlan {
  const planRecord = asRecord(value);
  return {
    code: asTrimmedString(planRecord.code),
    name: asTrimmedString(planRecord.name) || "Rate plan",
    description: stripHtmlTags(planRecord.description),
    amount: asFiniteNumber(planRecord.amount),
    currencyCode: asTrimmedString(planRecord.currencyCode) || "INR",
    status: asTrimmedString(planRecord.status) || "Status not provided",
    active: typeof planRecord.active === "boolean" ? planRecord.active : null,
    effectiveDate: asTrimmedString(planRecord.effectiveDate),
    expiryDate: asTrimmedString(planRecord.expiryDate),
    minimumLengthOfStay: asFiniteNumber(planRecord.minimumLengthOfStay),
    maximumLengthOfStay: asFiniteNumber(planRecord.maximumLengthOfStay),
    minimumOccupancy: asFiniteNumber(planRecord.minimumOccupancy),
    maximumOccupancy: asFiniteNumber(planRecord.maximumOccupancy),
    noOfChildren: asFiniteNumber(planRecord.noOfChildren),
    extraChargePerPerson: asFiniteNumber(planRecord.extraChargePerPerson),
    extraChargePerChild: asFiniteNumber(planRecord.extraChargePerChild),
    extraChargePerChild3To5yrs: asFiniteNumber(planRecord.extraChargePerChild3To5yrs),
    restriction: asTrimmedString(planRecord.restriction),
    daysOfWeek: extractLabelList(planRecord.dayOfTheWeekList),
  };
}

function parseRoom(value: unknown): HotelmateRoom {
  const roomRecord = asRecord(value);
  const rawDailyRates = asArray(roomRecord.ratesAndAvailabilityDtos);
  const fallbackRateImages = rawDailyRates.flatMap((dayEntry) => extractImageList(asRecord(dayEntry).imageList));
  const primaryRoomImages = extractImageList(roomRecord.imageList);
  const resolvedImages = primaryRoomImages.length ? primaryRoomImages : fallbackRateImages;

  return {
    id: asFiniteNumber(roomRecord.id) ?? 0,
    name: asTrimmedString(roomRecord.name) || "Room name not provided",
    description: stripHtmlTags(roomRecord.description),
    summary: stripHtmlTags(roomRecord.summary),
    images: resolvedImages,
    highlights: extractLabelList(roomRecord.highlights),
    amenities: extractLabelList(roomRecord.amenities),
    facilities: extractLabelList(roomRecord.roomFacilities),
    minimumOccupancy: asFiniteNumber(roomRecord.minimumOccupancy),
    maximumOccupancy: asFiniteNumber(roomRecord.maximumOccupancy),
    maxChildren: asFiniteNumber(roomRecord.noOfChild),
    minimumLengthOfStay: asFiniteNumber(roomRecord.minimumLengthOfStay),
    maximumLengthOfStay: asFiniteNumber(roomRecord.maximumLengthOfStay),
    extraChargePerPerson: asFiniteNumber(roomRecord.extraChargePerPerson),
    roomCount: asFiniteNumber(roomRecord.noOfRooms),
    roomOnlyPrice: asFiniteNumber(roomRecord.roomOnlyPrice),
    size: asTrimmedString(roomRecord.size),
    smoking: typeof roomRecord.smoking === "boolean" ? roomRecord.smoking : null,
    shared: typeof roomRecord.shared === "boolean" ? roomRecord.shared : null,
    dayTrip: typeof roomRecord.dayTrip === "boolean" ? roomRecord.dayTrip : null,
    roomDetails: stripHtmlTags(roomRecord.roomDetails),
    rates: rawDailyRates.map((dayEntry) => {
      const dayRecord = asRecord(dayEntry);
      return {
        date: asTrimmedString(dayRecord.date),
        price: asFiniteNumber(dayRecord.price),
        availableRooms: asFiniteNumber(dayRecord.noOfAvailable),
        totalRooms: asFiniteNumber(dayRecord.totalNoRooms),
        bookedRooms: asFiniteNumber(dayRecord.noOfBooked),
        onHoldRooms: asFiniteNumber(dayRecord.noOfOnHold),
        status: asTrimmedString(dayRecord.status),
        restriction: asTrimmedString(dayRecord.restriction),
        plans: asArray(dayRecord.roomRatePlans).map(parseRatePlan),
      };
    }),
  };
}

function parsePropertyResponse(payload: unknown): HotelmateProperty {
  const rootRecord = asRecord(payload);
  const propertyData = asRecord(rootRecord.data ?? rootRecord.result ?? payload);
  const parsedRooms = asArray(propertyData.roomList).map(parseRoom).filter((room) => room.id > 0);
  return {
    name: asTrimmedString(propertyData.name) || "Property name not provided",
    description: stripHtmlTags(propertyData.businessDescription),
    images: extractImageList(propertyData.imageList),
    services: asArray(propertyData.propertyServicesList).map((entry) => {
      const serviceRecord = asRecord(entry);
      return {
        id: asFiniteNumber(serviceRecord.id),
        name: asTrimmedString(serviceRecord.name) || "Service not named",
        description: stripHtmlTags(serviceRecord.description),
      };
    }),
    rooms: parsedRooms,
  };
}

export function createDefaultAvailabilityQuery(referenceDate = new Date()): AvailabilityQuery {
  const checkInDate = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  const formatIsoDate = (date: Date) =>
    [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
  const fromDate = formatIsoDate(checkInDate);
  checkInDate.setDate(checkInDate.getDate() + 1);
  return { fromDate, toDate: formatIsoDate(checkInDate), noOfRooms: 1, noOfPersons: 2 };
}

export async function fetchPropertyAvailability(
  query: AvailabilityQuery,
  signal?: AbortSignal,
): Promise<HotelmateProperty> {
  const searchParams = new URLSearchParams({
    fromDate: query.fromDate,
    toDate: query.toDate,
    noOfRooms: String(query.noOfRooms),
    noOfPersons: String(query.noOfPersons),
  });
  const response = await fetch(`${AVAILABILITY_ENDPOINT}?${searchParams}`, {
    signal,
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`Room availability request failed (${response.status}).`);
  const property = parsePropertyResponse(await response.json());
  if (!property.rooms.length) throw new Error("The booking API did not return any rooms.");
  return property;
}
