import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { HowToReach } from '@/components/sections/HowToReach';
import { LocationSection } from '@/components/sections/LocationSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'How to reach',
  description: 'Reach The Greenstar Inn, Bhubaneswar by rail, air or road. By the airport and near SUM Hospital.',
  alternates: { canonical: '/how-to-reach/' },
};

export default function HowToReachPage() {
  return (
    <>
      <PageHeader
        image="slide2"
        position="55%"
        eyebrow="Getting here"
        title="How to reach"
        lead="500 m from the airport and a short drive from the railway station. Here is the easiest way to reach us."
      />
      <HowToReach />
      <LocationSection />
      <CtaBand />
    </>
  );
}
