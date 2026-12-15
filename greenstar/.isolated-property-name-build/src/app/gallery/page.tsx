import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { CtaBand } from '@/components/sections/CtaBand';
import s from './gallery.module.scss';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos of rooms, views and details at The Greenstar Inn, Bhubaneswar.',
  alternates: { canonical: '/gallery/' },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        propertyAware
        image="slide2"
        position="55%"
        eyebrow="Gallery"
        title="A look around"
        lead="Browse the rooms, the light and the little details. Tap any photo to open it full size."
      />
      <section className={s.section}>
        <GalleryGrid filterable />
      </section>
      <CtaBand />
    </>
  );
}
