import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { ExploreSection } from '@/components/sections/ExploreSection';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { LocationSection } from '@/components/sections/LocationSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Where to go',
  description: 'Khandagiri Caves, Lingaraj Temple, Dhauli, Nandankanan, Wonderla, Puri and Konark, all within reach of The Greenstar Inn, Bhubaneswar.',
  alternates: { canonical: '/where-to-go/' },
};

export default function WhereToGoPage() {
  return (
    <>
      <PageHeader
        image="konark"
        position="45%"
        eyebrow="Around Bhubaneswar"
        title="Where to go"
        lead="Explore the caves, temples, Dhauli, Nandankanan, Wonderla, Puri and Konark. Route details follow your selected hotel; confirm current travel times before setting out."
      />
      <ExploreSection title="Our favourite places" />
      <ParallaxBand
        image="dhauli"
        position="55%"
        eyebrow="Temples, caves and coast"
        quote="Temples in the morning, the coast by afternoon."
      />
      <LocationSection />
      <CtaBand />
    </>
  );
}
