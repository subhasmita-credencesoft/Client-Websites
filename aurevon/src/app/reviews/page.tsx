import { AppCtaBand, AppGuestFeedback, AppPageHeader, AppPlatformRatings } from '@composition/bindings/hotel-sections';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'Reviews',
  description: 'Find guest reviews and contact details for Aurevon Grand Hotel, Bhubaneswar.',
  path: '/reviews',
});

export default function ReviewsPage() {
  return (
    <>
      <AppPageHeader
        image="slide1"
        position="62%"
        eyebrow="Guest reviews"
        title="Read what guests say"
        lead="Read guest reviews on Google Maps, or call the front desk for current rates."
      />
      <AppPlatformRatings />
      <AppGuestFeedback />
      <AppCtaBand />
    </>
  );
}
