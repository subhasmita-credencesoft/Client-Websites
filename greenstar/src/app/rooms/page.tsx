import type { Metadata } from 'next';
import { RoomsHero } from '@/components/rooms/RoomsHero';
import { LiveRooms } from '@/components/rooms/LiveRooms';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { FacilitiesGrid } from '@/components/sections/FacilitiesGrid';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Rooms',
  description: 'Switch between The Greenstar Inn near Bhubaneswar Airport and The Greenstar Inn Premium near SUM Hospital. View live room types, facilities, rates and availability for either hotel.',
  alternates: { canonical: '/rooms/' },
};

export default function RoomsPage() {
  return (
    <>
      <RoomsHero />
      <LiveRooms />
      <ParallaxBand
        image="hotel3"
        width={1400}
        eyebrow="Two locations · Bhubaneswar"
        quote="Five minutes from the runway. Moments from SUM Hospital."
        note="Free Wi-Fi, free parking, air-conditioned rooms and an in-house restaurant at both hotels."
      />
      <FacilitiesGrid />
      <CtaBand />
    </>
  );
}
