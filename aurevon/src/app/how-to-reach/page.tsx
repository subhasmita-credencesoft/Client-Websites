import { AppCtaBand, AppHowToReach, AppLocationSection, AppPageHeader } from '@composition/bindings/hotel-sections';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'How to reach',
  description: 'Reach Aurevon Grand Hotel, Bhubaneswar by rail, air or road. On AIIMS Road, Patrapada.',
  path: '/how-to-reach',
});

export default function HowToReachPage() {
  return (
    <>
      <AppPageHeader
        image="slide2"
        position="55%"
        eyebrow="Getting here"
        title="How to reach"
        lead="Bhubaneswar Railway Station and Biju Patnaik International Airport are across the city. Here is the easiest way to reach us on AIIMS Road, Patrapada."
      />
      <AppHowToReach />
      <AppLocationSection />
      <AppCtaBand />
    </>
  );
}
