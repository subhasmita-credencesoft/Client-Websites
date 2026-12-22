'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { bg } from '@/data/assets';
import { ALL_PAGES, FULL_ADDRESS, SITE } from '@/data/site';
import { cx } from '@/lib/utils';
import { PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './MenuOverlay.module.scss';

interface Props {
  open: boolean;
  onClose: () => void;
}

/** Full-screen menu that opens with a circular reveal from the menu button. */
export function MenuOverlay({ open, onClose }: Props) {
  const pathname = usePathname();
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 120);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <div id="site-menu" className={cx(s.menu, open && s.open)} aria-hidden={!open} role="dialog" aria-modal={open || undefined} aria-label="Site navigation">
      <div className={s.inner}>
        <nav className={s.list} aria-label="All pages">
          {ALL_PAGES.map((page, i) => (
            <Link
              key={page.href}
              ref={i === 0 ? firstLink : undefined}
              href={page.href}
              className={cx(s.item, pathname === page.href && s.current)}
              style={{ transitionDelay: open ? `${280 + i * 45}ms` : '0ms' }}
              onClick={onClose}
              tabIndex={open ? 0 : -1}
            >
              <span className={s.no}>{String(i + 1).padStart(2, '0')}</span>
              <span className={s.label}>{page.label}</span>
              <span className={s.blurb}>{page.blurb}</span>
            </Link>
          ))}
        </nav>

        <aside className={s.side}>
          <div className={s.photo} style={{ backgroundImage: bg('night') }} />
          <div className={s.contact}>
            <a href={SITE.phoneHref} tabIndex={open ? 0 : -1}>
              <PhoneIcon size={16} /> {SITE.phone}
            </a>
            <p>
              <PinIcon size={16} /> {FULL_ADDRESS}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
