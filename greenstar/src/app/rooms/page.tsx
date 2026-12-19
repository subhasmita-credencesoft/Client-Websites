import { pageMetadata } from '@/lib/pageMetadata';
import { RoomsHero } from '@/components/rooms/RoomsHero';
import { LiveRooms } from '@/components/rooms/LiveRooms';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { FacilitiesGrid } from '@/components/sections/FacilitiesGrid';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata = pageMetadata(
  '/rooms/',
  'Rooms and live rates',
  'Compare rooms near Bhubaneswar Airport and SUM Hospital. Select dates and guests to see live availability and rates at both Greenstar hotels.',
);

export default function RoomsPage() {
  return (
    <>
      <RoomsHero />
      <LiveRooms />
      <ParallaxBand
        image="hotel3"
        width={1400}
        eyebrow="Two locations · Bhubaneswar"
        quote="Choose the stay that brings you closer to what matters."
        note="Free Wi-Fi, free parking, air-conditioned rooms and an in-house restaurant at both hotels."
      />
      <FacilitiesGrid />
      <CtaBand />
    </>
  );
}
