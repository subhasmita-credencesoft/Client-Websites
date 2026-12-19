import { pageMetadata } from '@/lib/pageMetadata';
import { RoomDetailsClient } from '@/components/rooms/RoomDetailsClient';

export const metadata = pageMetadata(
  '/room/',
  'Room details and live rates',
  'View room facilities, photos, live availability, and HotelMate rate plans for either Greenstar hotel in Bhubaneswar.',
);

export default function RoomPage() {
  return <RoomDetailsClient />;
}
