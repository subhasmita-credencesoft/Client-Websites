'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cx } from '@shared/lib/cx';
import { PhoneIcon, PinIcon } from '@shared/ui/Icons/Icons';
import s from './MenuOverlay.module.scss';

export interface MenuPageItem {
  readonly href: string;
  readonly label: string;
  readonly blurb: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  pages: readonly MenuPageItem[];
  photoBackgroundImage: string;
  phone: string;
  phoneHref: string;
  bookingHref: string;
  address: string;
}

export function MenuOverlay({ open, onClose, pages, photoBackgroundImage, phone, phoneHref, bookingHref, address }: Props) {
  const pathname = usePathname();
  return (
    <div id="site-menu" className={cx(s.menu, open && s.open)} aria-hidden={!open}>
      <div className={s.inner}>
        <nav className={s.list} aria-label="All pages">
          {pages.map((page, i) => (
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
          <div className={s.photo} style={{ backgroundImage: photoBackgroundImage }} />
          <div className={s.contact}>
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className={s.bookBtn}
              tabIndex={open ? 0 : -1}
            >
              Book Now Online
            </a>
            <a href={phoneHref} tabIndex={open ? 0 : -1}>
              <PhoneIcon size={16} /> {phone}
            </a>
            <p>
              <PinIcon size={16} /> {address}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
