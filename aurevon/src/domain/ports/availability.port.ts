import type { AssetKey } from './assets.port';

export interface AvailabilityQuery {
  fromDate: string;
  toDate: string;
  noOfRooms: number;
  noOfPersons: number;
}

export interface RoomFacility {
  id: number;
  name: string;
  description: string;
  logoUrl: string | null;
  imageUrl: string | null;
}

export interface RatePlan {
  code: string;
  name: string;
  effectiveDate: string;
  expiryDate: string;
  description: string | null;
  active: boolean;
  amount: number;
  roomId: number;
  minimumLengthOfStay: number;
  maximumLengthOfStay: number;
  status: string;
  restriction: string;
  currencyCode: string;
  minimumOccupancy: number;
  maximumOccupancy: number;
  extraChargePerPerson: number;
  extraChargePerChild: number;
  noOfChildren: number;
}

export interface DailyRoomAvailability {
  id: number;
  date: string;
  price: number;
  totalNoRooms: number;
  noOfBooked: number;
  noOfAvailable: number;
  noOfOnHold: number;
  status: string;
  restriction: string;
  roomRatePlans: RatePlan[];
}

export interface TaxSlab {
  minAmount: number;
  maxAmount: number;
  percentage: number;
}

export interface TaxDetail {
  name: string;
  percentage: number;
  slabs: TaxSlab[];
}

export interface PropertyService {
  id: number | null;
  name: string;
  description: string | null;
  serviceType: string | null;
  logoUrl: string | null;
  imageUrl: string | null;
}

export interface Room {
  id: number;
  slug: string;
  name: string;
  description: string;
  summary: string;
  price: number | null;
  roomOnlyPrice: number;
  currency: string;
  noOfRooms: number;
  noOfAvailable: number;
  minimumOccupancy: number;
  maximumOccupancy: number;
  guests: number;
  noOfChild: number;
  minimumLengthOfStay: number;
  maximumLengthOfStay: number;
  status: string;
  restriction: string;
  imageKey: AssetKey;
  galleryKeys: AssetKey[];
  imageUrls: string[];
  highlights: string[];
  roomFacilities: RoomFacility[];
  ratePlans: RatePlan[];
  dailyRates: DailyRoomAvailability[];
}

export interface PropertyAddress {
  streetNumber: string;
  streetName: string;
  locality: string;
  city: string;
  suburb: string;
  state: string;
  country: string;
  postcode: string;
}

export interface AvailabilityResponse {
  propertyId: number;
  propertyName: string;
  shortName: string;
  seoFriendlyName: string;
  bookingEngineUrl: string;
  managerName: string;
  plan: string;
  email: string;
  mobile: string;
  whatsApp: string;
  address: PropertyAddress;
  currency: string;
  minimumRoomPrice: number;
  businessDescription: string;
  gstNumber: string;
  taxDetails: TaxDetail[];
  propertyServices: PropertyService[];
  rooms: Room[];
  query: AvailabilityQuery;
}

export interface AvailabilityPort {
  checkAvailability: (query: AvailabilityQuery, signal?: AbortSignal) => Promise<AvailabilityResponse>;
}
