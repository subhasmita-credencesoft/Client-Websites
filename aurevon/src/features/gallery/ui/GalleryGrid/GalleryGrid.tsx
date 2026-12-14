'use client';

import { useMemo, useState } from 'react';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import { GALLERY, GALLERY_CATEGORIES, type GalleryItem } from '@features/gallery/data/gallery.repo';
import { cx } from '@shared/lib/cx';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { Lightbox } from '@shared/ui/Lightbox/Lightbox';
import s from './GalleryGrid.module.scss';

interface Props {
  items?: GalleryItem[];
  filterable?: boolean;
}

export function GalleryGrid({ items = GALLERY, filterable = false }: Props) {
  const { assets } = useAppPorts();
  const [filter, setFilter] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(() => (filter === 'All' ? items : items.filter((item) => item.cat === filter)), [items, filter]);
  const lightboxItems = useMemo(
    () => visible.map((item) => ({ src: assets.img(item.key, item.fullW), alt: item.label, caption: `${item.label} · ${item.cat}` })),
    [visible, assets],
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
              <span className={s.photo} style={{ backgroundImage: `url("${assets.img(item.key, item.thumbW)}")` }} />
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
