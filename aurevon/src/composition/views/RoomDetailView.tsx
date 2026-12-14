'use client';

import { BookingCard } from '@features/booking';
import { RoomDetail } from '@features/rooms';

export function RoomDetailView({ slug }: { slug: string }) {
  return <RoomDetail slug={slug} renderBooking={(room) => <BookingCard room={room} />} />;
}
