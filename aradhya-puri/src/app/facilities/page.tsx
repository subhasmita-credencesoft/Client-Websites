import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { FacilitiesGrid } from '@/components/sections/FacilitiesGrid';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { Highlights } from '@/components/sections/Highlights';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Facilities',
  description: 'Explore hotel services and nearby places at Hotel Aradhya, Puri.',
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        image="amenities"
        position="55%"
        eyebrow="Facilities"
        title="Everything you need"
        lead="Comfortable, practical and friendly, the way a stay near the sea should be."
      />
      <FacilitiesGrid />
      <ParallaxBand image="room6" eyebrow="Rest well" quote="Cool rooms, warm welcome." />
      <Highlights />
      <CtaBand />
    </>
  );
}
