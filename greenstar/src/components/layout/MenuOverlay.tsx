'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { bg } from '@/data/assets';
import { ALL_PAGES, PROPERTIES, SITE } from '@/data/site';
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
  return (
    <div id="site-menu" className={cx(s.menu, open && s.open)} aria-hidden={!open}>
      <div className={s.inner}>
        <nav className={s.list} aria-label="All pages">
          {ALL_PAGES.map((page, i) => (
            <Link
              key={page.href}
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
          <div className={s.photo} style={{ backgroundImage: bg('slide2', 1200) }} />
          <div className={s.contact}>
            <a href={SITE.phoneHref} tabIndex={open ? 0 : -1}>
              <PhoneIcon size={16} /> {SITE.phone}
            </a>
            {PROPERTIES.map((p) => (
              <div key={p.slug}>
                <p><PinIcon size={16} /> {p.name}, {p.area}</p>
                <a href={p.phoneHref} tabIndex={open ? 0 : -1}><PhoneIcon size={16} /> {p.phone}</a>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
