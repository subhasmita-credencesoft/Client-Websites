import {
  AppCtaBand,
  AppExperienceRows,
  AppPackagesSection,
  AppPageHeader,
  AppParallaxBand,
} from '@composition/bindings/hotel-sections';
import { StorySection } from '@features/discovery';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'Experiences',
  description: 'Temples, caves, Dhauli, Puri, Konark and Odia food: things to do from Aurevon Grand Hotel, Bhubaneswar.',
  path: '/experiences',
});

export default function ExperiencesPage() {
  return (
    <>
      <AppPageHeader
        image="slide1"
        position="62%"
        eyebrow="Things to do"
        title="Experience Bhubaneswar"
        lead="Eight ways to spend your time: sacred, scenic and delicious. Ask the front desk to help you plan any of them."
      />
      <AppExperienceRows />
      <StorySection />
      <AppParallaxBand image="slide2" position="55%" eyebrow="Plan it with us" quote="Tell us what you love. We will plan the rest." />
      <AppPackagesSection showAll />
      <AppCtaBand />
    </>
  );
}
