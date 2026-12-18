import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { RoomsSection } from '@/components/sections/RoomsSection';
import { FacilitiesGrid } from '@/components/sections/FacilitiesGrid';
import { CtaBand } from '@/components/sections/CtaBand';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Rooms',
  description: `Check current availability and room plans at ${SITE.name}, Puri.`,
};

export default function RoomsPage() {
  return (
    <>
      <PageHeader
        image="slide2"
        position="55%"
        eyebrow="Rooms & rates"
        title="Choose your room"
        lead="Choose your dates and guests to see available rooms and nightly rates."
      />
      <RoomsSection title="All rooms" />
      <FacilitiesGrid />
      <CtaBand />
    </>
  );
}
