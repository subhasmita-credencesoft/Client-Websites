export interface BookingInquiry {
  roomName: string;
  checkIn: string;
  checkOut: string;
  rooms?: number;
  adults: number;
  children: number;
  ratePlanName?: string;
  ratePlanCode?: string;
  pricePerNight?: number | null;
}

export interface EnquiryPayload {
  name: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
}
