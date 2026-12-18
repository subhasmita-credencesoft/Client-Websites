import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PlatformRatings } from '@/components/sections/PlatformRatings';
import { GuestFeedback } from '@/components/sections/GuestFeedback';
import { StatsBand } from '@/components/sections/StatsBand';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Reviews',
  description: 'Guest ratings for Hotel Aradhya, Puri, from Google, Justdial and Trivago.',
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        image="lobby"
        position="62%"
        eyebrow="Guest reviews"
        title="Kind words, honest ratings"
        lead="Real scores from the platforms guests use. We read every review and keep improving."
      />
      <PlatformRatings />
      <GuestFeedback />
      <StatsBand />
      <CtaBand />
    </>
  );
}
