import {
  AppCtaBand,
  AppExploreSection,
  AppLocationSection,
  AppPageHeader,
  AppParallaxBand,
} from '@composition/bindings/hotel-sections';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'Where to go',
  description: 'Lingaraj Temple, Udayagiri and Khandagiri Caves, Dhauli, Nandankanan, Puri and Konark, all within reach of Aurevon Grand Hotel, Bhubaneswar.',
  path: '/where-to-go',
});

export default function WhereToGoPage() {
  return (
    <>
      <AppPageHeader
        image="lingaraj"
        position="48%"
        eyebrow="Around Bhubaneswar"
        title="Where to go"
        lead="From the old-city temples and ancient caves to Dhauli, Puri and Konark, here is where guests head most. Distances are rough estimates by road."
      />
      <AppExploreSection title="Our favourite places" />
      <AppParallaxBand
        image="konark"
        position="50%"
        eyebrow="Temples, caves and coast"
        quote="Temples in the morning, the coast by afternoon."
      />
      <AppLocationSection />
      <AppCtaBand />
    </>
  );
}
