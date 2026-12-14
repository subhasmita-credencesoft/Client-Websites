import { AppCtaBand, AppPageHeader, AppParallaxBand } from '@composition/bindings/hotel-sections';
import { FacilitiesGrid, Highlights } from '@features/about';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'Facilities',
  description: 'Air conditioning, Wi-Fi, TV, housekeeping and a helpful front desk at Aurevon Grand Hotel, Bhubaneswar.',
  path: '/facilities',
});

export default function FacilitiesPage() {
  return (
    <>
      <AppPageHeader
        image="slide2"
        position="55%"
        eyebrow="Facilities"
        title="Everything you need"
        lead="Comfortable, practical and friendly, the way a city stay should be."
      />
      <FacilitiesGrid />
      <AppParallaxBand image="slide3" position="35%" eyebrow="Rest well" quote="Cool rooms, warm welcome." />
      <Highlights />
      <AppCtaBand />
    </>
  );
}
