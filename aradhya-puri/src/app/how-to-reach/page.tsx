import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { HowToReach } from '@/components/sections/HowToReach';
import { LocationSection } from '@/components/sections/LocationSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'How to reach',
  description: 'Reach Hotel Aradhya, Baliapanda, Puri by air, rail or road, with tips for the last mile.',
};

export default function HowToReachPage() {
  return (
    <>
      <PageHeader
        image="front"
        position="55%"
        eyebrow="Getting here"
        title="How to reach"
        lead="By air, rail or road, Puri is closer than you think. Here is the easiest way to Baliapanda."
      />
      <HowToReach />
      <LocationSection />
      <CtaBand />
    </>
  );
}
