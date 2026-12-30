'use client';

import { useEffect, useMemo, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { img, photoAlt } from '@/data/assets';
import { GALLERY, GALLERY_CATEGORIES, galleryForProperty, type GalleryItem } from '@/data/gallery';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { Lightbox } from '@/components/ui/Lightbox';
import { Reveal } from '@/components/ui/Reveal';
import s from './GalleryGrid.module.scss';

function GalleryPhoto({ item }: { item: GalleryItem }) {
  const [ref, nearby] = useInView<HTMLImageElement>(0, '600px');
  return <img ref={ref} className={s.photo} src={nearby ? img(item.key, Math.min(560, item.thumbW)) : undefined} decoding="async" loading="lazy" alt={photoAlt(item.key)} />;
}

interface Props {
  /** defaults to the full gallery */
  items?: GalleryItem[];
  /** show category filter chips */
  filterable?: boolean;
}

export function GalleryGrid({ items = GALLERY, filterable = false }: Props) {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const [filter, setFilter] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [open, setOpen] = useState<number | null>(null);

  const propertyItems = useMemo(
    () => (scoped ? galleryForProperty(items, selectedProperty.slug) : items),
    [items, scoped, selectedProperty.slug],
  );
  const visible = useMemo(() => (filter === 'All' ? propertyItems : propertyItems.filter((item) => item.cat === filter)), [propertyItems, filter]);
  useEffect(() => { setOpen(null); }, [filter, scoped, selectedProperty.slug]);
  const lightboxItems = useMemo(
    () => visible.map((item) => ({ src: img(item.key, item.fullW), alt: photoAlt(item.key), caption: `${item.label} · ${item.cat}` })),
    [visible],
  );

  return (
    <div>
      {filterable && (
        <div className={s.filters} role="group" aria-label="Filter photos">
          {GALLERY_CATEGORIES.map((cat) => (
            <button key={cat} type="button" className={cx(s.chip, filter === cat && s.on)} aria-pressed={filter === cat} onClick={() => setFilter(cat)}>
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className={s.grid}>
        {visible.map((item, i) => (
          <Reveal key={`${item.key}-${filter}`} delay={(i % 4) * 70} className={cx(s.cell, s[item.size])}>
            <button type="button" className={s.tile} onClick={() => setOpen(i)} aria-label={`Open photo: ${photoAlt(item.key)}`}>
              <GalleryPhoto item={item} />
              <span className={s.shade} />
              <span className={s.caption}>
                <strong>{item.label}</strong>
                <small>{item.cat}</small>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <Lightbox items={lightboxItems} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
