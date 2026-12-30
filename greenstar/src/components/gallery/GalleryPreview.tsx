'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { GALLERY, galleryForProperty } from '@/data/gallery';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { ArrowRightIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GalleryGrid } from './GalleryGrid';
import s from './GalleryPreview.module.scss';

export function GalleryPreview() {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const previewItems = useMemo(() => galleryForProperty(GALLERY, selectedProperty.slug).filter((item) => item.cat === 'Hotels').slice(0, 6), [selectedProperty.slug]);

  return (
    <section className={s.section} aria-labelledby="gallery-title">
      <div className={s.head}>
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          title="A look around"
          lead="Golden light, quiet rooms and the little details that make a stay. Tap any photo to see it full size."
        />
        <Link href={booking.hrefFor('/gallery')} className={s.more}>
          Full gallery <ArrowRightIcon size={16} />
        </Link>
      </div>
      <GalleryGrid items={previewItems} />
    </section>
  );
}
