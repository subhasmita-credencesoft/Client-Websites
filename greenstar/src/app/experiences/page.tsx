import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { ExperienceRows } from '@/components/sections/ExperienceRows';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { StorySection } from '@/components/sections/StorySection';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Experiences',
  description: 'Caves, temples, Wonderla, Puri, Konark and dinner at Sky Lantern: things to do from The Greenstar Inn, Bhubaneswar.',
  alternates: { canonical: '/experiences/' },
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        image="khandagiri"
        position="45%"
        eyebrow="Things to do"
        title="Experience Bhubaneswar"
        lead="Explore Bhubaneswar’s caves, temples, parks and coast. Ask your selected hotel for current travel routes and dining details."
      />
      <ExperienceRows />
      <StorySection />
      <ParallaxBand image="slide2" position="55%" eyebrow="Plan it with us" quote="Tell us what you love. We will plan the rest." />
      <PackagesSection showAll />
      <CtaBand />
    </>
  );
}
