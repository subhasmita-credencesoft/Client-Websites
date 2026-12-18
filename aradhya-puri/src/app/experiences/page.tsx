import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { ExperienceRows } from '@/components/sections/ExperienceRows';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { StorySection } from '@/components/sections/StorySection';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Experiences',
  description: 'Sunrise at Puri Beach, Jagannath darshan, Konark, Chilika, Raghurajpur and Odia food: things to do from Hotel Aradhya.',
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        image="slide1"
        position="62%"
        eyebrow="Things to do"
        title="Experience Puri"
        lead="Eight ways to spend your days: sacred, scenic and delicious. Ask the front desk to arrange any of them."
      />
      <ExperienceRows />
      <StorySection />
      <ParallaxBand image="slide2" position="55%" eyebrow="Plan it with us" quote="Tell us what you love. We will plan the rest." />
      <PackagesSection showAll />
      <CtaBand />
    </>
  );
}
