import React from 'react';
import HeroCinematic from '@/components/home/HeroCinematic';
import FeaturedRooms from '@/components/home/FeaturedRooms';
import AboutSection from '@/components/home/AboutSection';
import FacilitiesGrid from '@/components/home/FacilitiesGrid';
import DiningSpotlight from '@/components/home/DiningSpotlight';
import ExperiencesShowcase from '@/components/home/ExperiencesShowcase';
import ReviewsSlider from '@/components/home/ReviewsSlider';
import LocationSection from '@/components/home/LocationSection';
import QuickBookingBanner from '@/components/home/QuickBookingBanner';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { fetchAvailableRooms } from '@/services/hotelApi';

export default async function HomePage() {
  const initialRooms = await fetchAvailableRooms();

  return (
    <>
      <ErrorBoundary sectionName="HeroCinematic">
        <HeroCinematic />
      </ErrorBoundary>
      <ErrorBoundary sectionName="FeaturedRooms">
        <FeaturedRooms initialRooms={initialRooms} />
      </ErrorBoundary>
      <AboutSection />
      <FacilitiesGrid />
      <DiningSpotlight />
      <ExperiencesShowcase />
      <ErrorBoundary sectionName="ReviewsSlider">
        <ReviewsSlider />
      </ErrorBoundary>
      <LocationSection />
      <QuickBookingBanner />
    </>
  );
}
