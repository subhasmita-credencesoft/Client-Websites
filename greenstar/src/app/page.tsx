import { Hero } from '@/components/hero/Hero';
import { HomeRoomsShowcase } from '@/components/sections/HomeRoomsShowcase';
import { Highlights } from '@/components/sections/Highlights';
import { StorySection } from '@/components/sections/StorySection';
import { ExperiencesRail } from '@/components/sections/ExperiencesRail';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { GalleryPreview } from '@/components/gallery/GalleryPreview';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { ExploreSection } from '@/components/sections/ExploreSection';
import { GuestFeedback } from '@/components/sections/GuestFeedback';
import { FaqSection } from '@/components/sections/FaqSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeRoomsShowcase />
      <Highlights />
      <StorySection />
      <ExperiencesRail />
      <ParallaxBand
        image="slide2"
        position="55%"
        eyebrow="Airport · SUM Hospital, Bhubaneswar"
        quote="Find your place to stay. Step into comfort."
        note="Choose the Airport Road hotel or the Premium hotel near SUM Hospital."
      />
      <GalleryPreview />
      <PackagesSection showAll />
      <ExploreSection limit={4} showAll />
      <GuestFeedback />
      <FaqSection limit={5} />
      <LocationSection />
      <CtaBand />
    </>
  );
}
