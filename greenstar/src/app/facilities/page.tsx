import type { Metadata } from 'next';
import { FacilitiesGrid } from '@/components/sections/FacilitiesGrid';
import { FacilitiesPageHero } from '@/components/sections/FacilitiesPageHero';
import { Highlights } from '@/components/sections/Highlights';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Facilities',
  description: 'Free Wi-Fi, free parking, in-house restaurant, AC rooms, power backup and CCTV at The Greenstar Inn, Bhubaneswar.',
  alternates: { canonical: '/facilities/' },
};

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
