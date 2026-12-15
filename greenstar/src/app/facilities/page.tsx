import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { FacilitiesGrid } from '@/components/sections/FacilitiesGrid';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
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
      <PageHeader
        image="hotel3"
        position="50%"
        eyebrow="Facilities"
        title="Everything you need"
        lead="Comfortable, practical and friendly, the way a city stay should be."
      />
      <FacilitiesGrid />
      <ParallaxBand image="hotel3" width={1400} eyebrow="Rest well" quote="Cool rooms, warm welcome." />
      <Highlights />
      <CtaBand />
    </>
  );
}
