import {
  AppAboutStory,
  AppCtaBand,
  AppGuestFeedback,
  AppPageHeader,
  AppParallaxBand,
} from '@composition/bindings/hotel-sections';
import { Highlights } from '@features/about';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'About',
  description: 'About Aurevon Grand Hotel, a comfortable hotel on AIIMS Road, Patrapada, Bhubaneswar.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <AppPageHeader
        image="slide1"
        position="62%"
        eyebrow="About us"
        title="Our story"
        lead="A comfortable stay on AIIMS Road, with the temple city within reach."
      />
      <AppAboutStory />
      <AppParallaxBand image="slide3" position="40%" eyebrow="What we believe" quote="Good rooms, fair prices and a genuine welcome." />
      <Highlights />
      <AppGuestFeedback />
      <AppCtaBand />
    </>
  );
}
