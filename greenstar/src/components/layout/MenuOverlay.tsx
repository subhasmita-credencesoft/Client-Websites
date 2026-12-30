'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { ALL_PAGES, getOtherProperty, getProperty, parsePropertyPath, PROPERTIES, propertyHref } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './MenuOverlay.module.scss';

interface Props {
  open: boolean;
  onClose: () => void;
}

/** Full-screen menu that opens with a circular reveal from the menu button. */
export function MenuOverlay({ open, onClose }: Props) {
  const booking = useBooking();
  const selectedProperty = getProperty(booking.propertySlug);
  const otherProperty = getOtherProperty(booking.propertySlug);
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const bookingUrl = booking.bookUrl;
  const pathname = usePathname();
  const { section } = parsePropertyPath(pathname);
  return (
    <div id="site-menu" className={cx(s.menu, open && s.open)} aria-hidden={!open}>
      <div className={s.inner}>
        <nav className={s.list} aria-label="All pages">
          {ALL_PAGES.map((page, i) => (
            <Link
              key={page.href}
              href={booking.hrefFor(page.href)}
              className={cx(s.item, section === page.href && s.current)}
              style={{ transitionDelay: open ? `${280 + i * 45}ms` : '0ms' }}
              onClick={onClose}
              tabIndex={open ? 0 : -1}
            >
              <span className={s.no}>{String(i + 1).padStart(2, '0')}</span>
              <span className={s.label}>{page.label}</span>
              <span className={s.blurb}>{page.blurb}</span>
            </Link>
          ))}
          <a className={s.book} href={bookingUrl} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} onClick={onClose}>
            Book {selectedProperty.name} <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <aside className={s.side}>
          <div className={s.photo} style={{ isolation: 'isolate' }}>
            <CoverPhoto asset={isPremium ? 'premiumReception' : 'slide2'} />
          </div>
          <div className={s.contact}>
            <div>
              <p><PinIcon size={16} /> {selectedProperty.name}, {selectedProperty.area}</p>
              <a href={selectedProperty.phoneHref} tabIndex={open ? 0 : -1}><PhoneIcon size={16} /> {selectedProperty.phone}</a>
            </div>
            <div>
              <Link href={propertyHref(otherProperty.slug, section)} onClick={onClose} tabIndex={open ? 0 : -1}>
                Switch to {otherProperty.name} →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
