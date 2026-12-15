import type { Metadata } from 'next';
import { RoomDetailsClient } from '@/components/rooms/RoomDetailsClient';

export const metadata: Metadata = {
  title: 'Room details and live rates',
  description: 'View room facilities, photos, live availability, and HotelMate rate plans for The Greenstar Inn.',
  alternates: { canonical: '/room/' },
};

export default function RoomPage() {
  return <RoomDetailsClient />;
}
