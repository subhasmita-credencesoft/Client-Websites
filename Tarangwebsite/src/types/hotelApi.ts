// The Hotel Mate API Response Interfaces

export interface ApiRoomFacility {
  id: number;
  organisationId?: number;
  name: string;
  description?: string;
  imageUrl?: string;
  logoUrl?: string;
}

export interface ApiImage {
  id?: number | null;
  name?: string;
  url: string;
  description?: string;
  mainImage?: boolean;
}

export interface ApiRatePlan {
  code: string;
  name: string;
  effectiveDate?: string;
  expiryDate?: string;
  description?: string | null;
  active?: boolean;
  amount: number;
  roomId?: number;
  currencyCode?: string;
  minimumOccupancy?: number;
  maximumOccupancy?: number;
  extraChargePerPerson?: number;
  extraChargePerChild?: number;
  extraChargePerChild3To5yrs?: number;
  noOfChildren?: number;
  minimumLengthOfStay?: number;
  maximumLengthOfStay?: number;
  status?: string;
}

export interface ApiRateDto {
  id: number;
  price: number;
  totalNoRooms: number;
  noOfBooked: number;
  noOfAvailable: number;
  noOfOnHold: number;
  date: string;
  roomName: string;
  propertyName: string;
  roomId: number;
  propertyId: number;
  status: string;
  restriction?: string | null;
  roomRatePlans?: ApiRatePlan[];
}

export interface ApiTaxSlab {
  minAmount: number;
  maxAmount: number;
  percentage: number;
}

export interface ApiTaxDetail {
  name: string;
  percentage: number;
  country?: string;
  state?: string;
  taxableAmount?: number;
  taxAmount?: number;
  taxSlabsList?: ApiTaxSlab[];
}

export interface ApiPropertyService {
  id?: number | null;
  organisationId?: number;
  name: string;
  description?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
  businessType?: string;
  serviceType?: string;
}

export interface ApiRoom {
  id: number;
  name: string;
  description: string;
  propertyId: number;
  amenities?: any[];
  roomOnlyPrice: number;
  totalPriceServices?: number | null;
  totalPriceAmenities?: number | null;
  totalPriceRoom?: number | null;
  pricePerNight?: number | null;
  minimumOccupancy: number;
  maximumOccupancy: number;
  minimumLengthOfStay?: number;
  maximumLengthOfStay?: number;
  noOfChild?: number;
  extraChargePerPerson?: number | null;
  noOfRooms: number;
  businessProductName?: string | null;
  roomDetails?: string | null;
  imageList: ApiImage[];
  ratesAndAvailabilityDtos?: ApiRateDto[];
  roomFacilities?: ApiRoomFacility[];
  shared?: boolean;
  featured?: boolean;
}

export interface HotelApiResponse {
  id: number;
  name: string;
  shortName?: string;
  email?: string;
  slogan?: string;
  mobile?: string;
  whatsApp?: string;
  address?: any;
  propertyStatus?: string;
  seoFriendlyName?: string;
  roomList: ApiRoom[];
  taxDetails?: ApiTaxDetail[];
  propertyServicesList?: ApiPropertyService[];
  minimumOccupancy?: number;
  maximumOccupancy?: number;
  minimumRoooPrice?: number;
}

export interface AvailabilityQueryParams {
  fromDate?: string;
  toDate?: string;
  noOfRooms?: number;
  noOfPersons?: number;
  propertyId?: string | number;
}
