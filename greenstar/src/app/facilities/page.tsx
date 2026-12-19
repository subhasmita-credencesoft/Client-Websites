import { pageMetadata } from '@/lib/pageMetadata';
import { FacilitiesGrid } from '@/components/sections/FacilitiesGrid';
import { FacilitiesPageHero } from '@/components/sections/FacilitiesPageHero';
import { Highlights } from '@/components/sections/Highlights';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata = pageMetadata(
  '/facilities/',
  'Hotel facilities',
  'Free Wi-Fi, free parking, in-house restaurant, AC rooms, power backup and CCTV at The Greenstar Inn, Bhubaneswar.',
);

export default function FacilitiesPage() {
  return (
    <>
      <FacilitiesPageHero />
      <FacilitiesGrid />
      <Highlights />
      <CtaBand />
    </>
  );
}
