import type { BookingInquiry, EnquiryPayload } from '@domain/booking/entities';
import { fmtLong } from '@domain/common/dates';
import { formatINR } from '@domain/common/money';
import type { MessagingPort } from '@domain/ports/messaging.port';
import { SITE } from '@infra/config/hotel.config';

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessaging: MessagingPort = {
  buildLink: whatsappLink,
  formatRoomBooking: (hotelName: string, inquiry: BookingInquiry) => {
    const total = inquiry.adults + inquiry.children;
    const lines = [
      `Hello ${hotelName}, I would like to book the ${inquiry.roomName}.`,
      `Check-in: ${fmtLong(inquiry.checkIn)}`,
      `Check-out: ${fmtLong(inquiry.checkOut)}`,
      inquiry.rooms ? `Rooms: ${inquiry.rooms}` : null,
      `Guests: ${total} (${inquiry.adults} adult${inquiry.adults === 1 ? '' : 's'}, ${inquiry.children} child${inquiry.children === 1 ? '' : 'ren'})`,
      inquiry.ratePlanName ? `Rate plan: ${inquiry.ratePlanName}${inquiry.ratePlanCode ? ` (${inquiry.ratePlanCode})` : ''}` : null,
      typeof inquiry.pricePerNight === 'number' ? `Quoted rate: ${formatINR(inquiry.pricePerNight)}/night (plus GST)` : null,
      'Please confirm availability and proceed with the booking.',
    ];
    return lines.filter(Boolean).join('\n');
  },
  formatPackageInquiry: (hotelName: string, packageName: string) =>
    `Hello ${hotelName}, I am interested in the ${packageName} package. Please share availability and rates.`,
  formatGeneralInquiry: (hotelName: string) => `Hello ${hotelName}, I would like to enquire about a stay.`,
  formatContactEnquiry: (hotelName: string, payload: EnquiryPayload) =>
    [
      `Hello ${hotelName}, this is ${payload.name || 'a guest'}.`,
      payload.checkIn && `Check-in: ${payload.checkIn}`,
      payload.checkOut && `Check-out: ${payload.checkOut}`,
      `Guests: ${payload.guests}`,
      payload.message && `\n${payload.message}`,
    ]
      .filter(Boolean)
      .join('\n'),
};
