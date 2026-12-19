'use client';

import { useMemo, useState } from 'react';
import { img } from '@/data/assets';
import { GALLERY, GALLERY_CATEGORIES, galleryForProperty, type GalleryItem } from '@/data/gallery';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { Lightbox } from '@/components/ui/Lightbox';
import { Reveal } from '@/components/ui/Reveal';
import s from './GalleryGrid.module.scss';

interface Props {
  /** defaults to the full gallery */
  items?: GalleryItem[];
  /** show category filter chips */
  filterable?: boolean;
}

export function GalleryGrid({ items = GALLERY, filterable = false }: Props) {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const [filter, setFilter] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [open, setOpen] = useState<number | null>(null);

  const propertyItems = useMemo(() => galleryForProperty(items, selectedProperty.slug), [items, selectedProperty.slug]);
  const visible = useMemo(() => (filter === 'All' ? propertyItems : propertyItems.filter((item) => item.cat === filter)), [propertyItems, filter]);
  const lightboxItems = useMemo(
    () => visible.map((item) => ({ src: img(item.key, item.fullW), alt: item.label, caption: `${item.label} · ${item.cat}` })),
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
            <button type="button" className={s.tile} onClick={() => setOpen(i)} aria-label={`Open photo: ${item.label}`}>
              <img className={s.photo} src={img(item.key, item.thumbW)} loading="lazy" decoding="async" alt="" />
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
