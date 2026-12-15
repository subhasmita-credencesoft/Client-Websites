import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PlatformRatings } from '@/components/sections/PlatformRatings';
import { GuestFeedback } from '@/components/sections/GuestFeedback';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Reviews',
  description: 'Guest ratings for The Greenstar Inn and The Greenstar Inn Premium, Bhubaneswar, from Google, MakeMyTrip, Agoda, Booking.com, Goibibo and Tripadvisor.',
  alternates: { canonical: '/reviews/' },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        propertyAware
        image="slide1"
        position="62%"
        eyebrow="Guest reviews"
        title="Honest ratings"
        lead="Real scores from the platforms guests use, for both of our hotels."
      />
      <PlatformRatings />
      <GuestFeedback />
      <CtaBand />
    </>
  );
}
