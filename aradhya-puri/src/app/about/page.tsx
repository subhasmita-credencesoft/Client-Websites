import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { AboutStory } from '@/components/sections/AboutStory';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { Highlights } from '@/components/sections/Highlights';
import { StatsBand } from '@/components/sections/StatsBand';
import { GuestFeedback } from '@/components/sections/GuestFeedback';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'About',
  description: 'The story of Hotel Aradhya, a friendly budget hotel at Baliapanda, Puri, welcoming guests since 2017.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        image="entrance"
        position="62%"
        eyebrow="About us"
        title="Our story"
        lead="A friendly stay behind the Lighthouse, a few minutes from the sea."
      />
      <AboutStory />
      <ParallaxBand image="slide3" position="40%" eyebrow="What we believe" quote="Good rooms, fair prices and a genuine welcome." />
      <Highlights />
      <StatsBand />
      <GuestFeedback />
      <CtaBand />
    </>
  );
}
