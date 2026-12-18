import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { ExploreSection } from '@/components/sections/ExploreSection';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { LocationSection } from '@/components/sections/LocationSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Where to go',
  description: 'Puri Beach, Jagannath Temple, the Lighthouse, Raghurajpur, Konark and Chilika, all within reach of Hotel Aradhya.',
};

export default function WhereToGoPage() {
  return (
    <>
      <PageHeader
        image="slide3"
        position="40%"
        eyebrow="Around Puri"
        title="Where to go"
        lead="From the sands outside your door to the Sun Temple at Konark, here are the places guests head to most. Distances are approximate."
      />
      <ExploreSection title="Our favourite places" />
      <ParallaxBand
        image="slide3"
        position="40%"
        eyebrow="Pilgrimage and coast"
        quote="Temples in the morning, the sea by evening."
      />
      <LocationSection />
      <CtaBand />
    </>
  );
}
