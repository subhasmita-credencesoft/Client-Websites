import Link from 'next/link';
import { GALLERY_PREVIEW } from '@features/gallery/data/gallery.repo';
import { ArrowRightIcon } from '@shared/ui/Icons/Icons';
import { SectionHeading } from '@shared/ui/SectionHeading/SectionHeading';
import { GalleryGrid } from '../GalleryGrid/GalleryGrid';
import s from './GalleryPreview.module.scss';

export function GalleryPreview() {
  return (
    <section className={s.section} aria-labelledby="gallery-title">
      <div className={s.head}>
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          title="A look around"
          lead="Golden light, quiet rooms and the little details that make a stay. Tap any photo to see it full size."
        />
        <Link href="/gallery" className={s.more}>
          Full gallery <ArrowRightIcon size={16} />
        </Link>
      </div>
      <GalleryGrid items={GALLERY_PREVIEW} />
    </section>
  );
}
