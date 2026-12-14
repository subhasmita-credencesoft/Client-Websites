import type { BookingInquiry, EnquiryPayload } from '@domain/booking/entities';

export interface MessagingPort {
  buildLink: (message: string) => string;
  formatRoomBooking: (hotelName: string, inquiry: BookingInquiry) => string;
  formatPackageInquiry: (hotelName: string, packageName: string) => string;
  formatGeneralInquiry: (hotelName: string) => string;
  formatContactEnquiry: (hotelName: string, payload: EnquiryPayload) => string;
}
