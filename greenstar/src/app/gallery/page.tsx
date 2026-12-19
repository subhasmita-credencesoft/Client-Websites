import { pageMetadata } from '@/lib/pageMetadata';
import { PageHeader } from '@/components/layout/PageHeader';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { CtaBand } from '@/components/sections/CtaBand';
import s from './gallery.module.scss';

export const metadata = pageMetadata(
  '/gallery/',
  'Hotel and room photos',
  'Photos of rooms, views and details at The Greenstar Inn, Bhubaneswar.',
);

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
