import { pageMetadata } from '@/lib/pageMetadata';
import { PageHeader } from '@/components/layout/PageHeader';
import { HowToReach } from '@/components/sections/HowToReach';
import { LocationSection } from '@/components/sections/LocationSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata = pageMetadata(
  '/how-to-reach/',
  'Directions to both hotels',
  'Reach The Greenstar Inn, Bhubaneswar by rail, air or road. By the airport and near SUM Hospital.',
);

export default function HowToReachPage() {
  return (
    <>
      <PageHeader
        propertyAware
        image="slide2"
        position="55%"
        eyebrow="Getting here"
        title="How to reach"
        lead="Find The Greenstar Inn in Forest Park or The Greenstar Inn Premium on SUM Hospital Road."
      />
      <HowToReach />
      <LocationSection />
      <CtaBand />
    </>
  );
}
