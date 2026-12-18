import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Packages',
  description: 'Compare available room rate plans at Hotel Aradhya, Puri.',
};

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        image="room3"
        position="40%"
        eyebrow="Room plans"
        title="Compare rate plans"
        lead="Choose dates and guests to see base rates before taxes and extra guest charges."
      />
      <PackagesSection heading={false} />
      <FaqSection limit={4} />
      <CtaBand />
    </>
  );
}
