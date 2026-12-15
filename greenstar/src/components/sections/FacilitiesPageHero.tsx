'use client';

import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { ParallaxBand } from '@/components/sections/ParallaxBand';

export function FacilitiesPageHero() {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const roomImage = isPremium ? 'premiumRoom01' : 'hotel3';

  return (
    <>
      <PageHeader
        image={isPremium ? 'premiumReception' : 'propAirport'}
        position="50%"
        eyebrow={`${selectedProperty.name} · Facilities`}
        title="Facilities and room amenities"
        lead={`See the live facilities and room amenities listed for ${selectedProperty.name}.`}
      />
      <ParallaxBand image={roomImage} width={1400} eyebrow={selectedProperty.name} quote="Room to rest. A warm welcome." />
    </>
  );
}
