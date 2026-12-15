import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { AboutStory } from '@/components/sections/AboutStory';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { Highlights } from '@/components/sections/Highlights';
import { GuestFeedback } from '@/components/sections/GuestFeedback';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'About',
  description: 'About The Greenstar Inn, two budget-friendly hotels in Bhubaneswar, by the airport and near SUM Hospital.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        propertyAware
        image="slide1"
        position="62%"
        eyebrow="About us"
        title="Our story"
        lead="Two hotels, one simple promise: a comfortable, fairly priced stay in Bhubaneswar."
      />
      <AboutStory />
      <ParallaxBand image="slide3" position="40%" eyebrow="What we believe" quote="Good rooms, fair prices and a genuine welcome." />
      <Highlights />
      <GuestFeedback />
      <CtaBand />
    </>
  );
}
