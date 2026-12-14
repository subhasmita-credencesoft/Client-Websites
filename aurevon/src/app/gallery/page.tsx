import { AppCtaBand, AppPageHeader } from '@composition/bindings/hotel-sections';
import { GalleryGrid } from '@features/gallery';
import { buildPageMetadata } from '@infra/seo/metadata.builder';
import s from './gallery.module.scss';

export const metadata = buildPageMetadata({
  title: 'Gallery',
  description: 'Photos of rooms, views and details at Aurevon Grand Hotel, Bhubaneswar.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <AppPageHeader
        image="slide2"
        position="55%"
        eyebrow="Gallery"
        title="A look around"
        lead="Browse the rooms, the light and the little details. Tap any photo to open it full size."
      />
      <section className={s.section}>
        <GalleryGrid filterable />
      </section>
      <AppCtaBand />
    </>
  );
}
