import { AppCtaBand, AppFaqSection, AppPackagesSection, AppPageHeader } from '@composition/bindings/hotel-sections';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'Packages',
  description: 'Business, family, long-stay and group stays at Aurevon Grand Hotel, Bhubaneswar. Book direct on BookOne.',
  path: '/packages',
});

export default function PackagesPage() {
  return (
    <>
      <AppPageHeader
        image="slide3"
        position="22%"
        eyebrow="Stay packages"
        title="Stays for every trip"
        lead="A work trip, a family visit, a long stay or an event: tell us your dates and we will find the best rate."
      />
      <AppPackagesSection heading={false} />
      <AppFaqSection limit={4} />
      <AppCtaBand />
    </>
  );
}
