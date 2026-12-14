import { AppCtaBand, AppPageHeader } from '@composition/bindings/hotel-sections';
import { FacilitiesGrid } from '@features/about';
import { RoomsSection } from '@features/rooms';
import { SITE } from '@infra/config/hotel.config';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'Rooms',
  description: `Live room availability and rates at ${SITE.name}, Bhubaneswar. Book direct.`,
  path: '/rooms',
});

export default function RoomsPage() {
  return (
    <>
      <AppPageHeader
        image="slide2"
        position="55%"
        eyebrow="Rooms & live rates"
        title="Choose your room"
        lead="Select your dates, rooms and guests to view real-time availability, rate plans and room facilities at Aurevon Grand Hotel."
      />
      <RoomsSection title="Available rooms" />
      <FacilitiesGrid />
      <AppCtaBand />
    </>
  );
}
