import { Highlights } from '@features/about';
import { ExperiencesRail, StorySection } from '@features/discovery';
import { GalleryPreview } from '@features/gallery';
import { RoomsSection } from '@features/rooms';
import {
  AppCtaBand,
  AppExploreSection,
  AppFaqSection,
  AppGuestFeedback,
  AppLocationSection,
  AppPackagesSection,
  AppParallaxBand,
} from '@composition/bindings/hotel-sections';
import { HomeHero } from './HomeHero';

export function HomeView() {
  return (
    <>
      <HomeHero />
      <RoomsSection pullUp showAll />
      <Highlights />
      <StorySection />
      <ExperiencesRail />
      <AppParallaxBand
        image="slide2"
        position="55%"
        eyebrow="AIIMS Road, Bhubaneswar"
        quote="Arrive in Bhubaneswar. Step into comfort."
        note="2nd Floor, Plot No-380/2465, near Biju Patnaik State Police Academy, on AIIMS Road."
      />
      <GalleryPreview />
      <AppPackagesSection showAll />
      <AppExploreSection limit={4} showAll />
      <AppGuestFeedback />
      <AppFaqSection limit={5} />
      <AppLocationSection />
      <AppCtaBand />
    </>
  );
}
