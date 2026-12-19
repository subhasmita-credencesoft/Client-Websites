import { pageMetadata } from '@/lib/pageMetadata';
import { PageHeader } from '@/components/layout/PageHeader';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata = pageMetadata(
  '/packages/',
  'Stay packages',
  'Business, family, long-stay and group stays at The Greenstar Inn, Bhubaneswar. Ask the front desk for current rates.',
);

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        propertyAware
        image="propPremium"
        position="50%"
        eyebrow="Stay packages"
        title="Stays for every trip"
        lead="A work trip, a family visit, a long stay or an event: tell us your dates and we will find the best rate."
      />
      <PackagesSection heading={false} />
      <FaqSection limit={4} />
      <CtaBand />
    </>
  );
}
