'use client';

import { useMemo, useState } from 'react';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { img } from '@/data/assets';
import { GALLERY, GALLERY_CATEGORIES, type GalleryItem } from '@/data/gallery';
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
  const [filter, setFilter] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(() => (filter === 'All' ? items : items.filter((item) => item.cat === filter)), [items, filter]);
  const lightboxItems = useMemo(
    () => visible.map((item) => ({ src: img(item.key), alt: item.label, caption: `${item.label} · ${item.cat}` })),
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
              <span className={s.photo}>
                <CoverPhoto asset={item.key} />
              </span>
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
