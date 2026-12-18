import { Hero } from '@/components/hero/Hero';
import { RoomsSection } from '@/components/sections/RoomsSection';
import { Highlights } from '@/components/sections/Highlights';
import { StorySection } from '@/components/sections/StorySection';
import { ExperiencesRail } from '@/components/sections/ExperiencesRail';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { StatsBand } from '@/components/sections/StatsBand';
import { GalleryPreview } from '@/components/gallery/GalleryPreview';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { ExploreSection } from '@/components/sections/ExploreSection';
import { GuestFeedback } from '@/components/sections/GuestFeedback';
import { FaqSection } from '@/components/sections/FaqSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { CtaBand } from '@/components/sections/CtaBand';

export default function HomePage() {
  return (
    <>
      <Hero />
      <RoomsSection pullUp showAll />
      <Highlights />
      <StorySection />
      <ExperiencesRail />
      <ParallaxBand
        image="slide2"
        position="55%"
        eyebrow="Baliapanda, Puri"
        quote="Wake up to the sound of the sea."
        note="A short walk to the sand, a short ride to the temple, and a front desk that is always awake."
      />
      <StatsBand />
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
