'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getProperty, NAV_LINKS, parsePropertyPath } from '@/data/site';
import { img } from '@/data/assets';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { ChevronDownIcon, CloseIcon, MenuIcon, UserIcon } from '@/components/ui/Icons';
import { MenuOverlay } from './MenuOverlay';
import s from './Navbar.module.scss';

export function Navbar() {
  const booking = useBooking();
  const selectedProperty = getProperty(booking.propertySlug);
  const bookingUrl = booking.bookUrl;
  const pathname = usePathname();
  const { section } = parsePropertyPath(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.3);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // every page opens on a dark hero photo, except legacy /rooms/[slug] fallback
  const solid = (scrolled || section === '/rooms') && !menuOpen;

  return (
    <>
      <header className={cx(s.nav, solid && s.solid, menuOpen && s.open)}>
        <div className={s.inner}>
          <div className={s.left}>
            <Link href={booking.hrefFor('/')} className={s.logo} aria-label={`${selectedProperty.name} – home`}>
              <img loading="eager" decoding="async" src={img(selectedProperty.logo, 207)} alt={selectedProperty.name} width={207} height={76} className={s.logoImg} />
            </Link>
            <span className={s.divider} aria-hidden="true" />
            <span className={s.where}>
              Bhubaneswar, Odisha <ChevronDownIcon size={12} />
            </span>
          </div>

          <nav className={s.links} aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = link.href === '/rooms' ? section.startsWith('/room') : section.startsWith(link.href);
              return (
                <Link key={link.href} href={booking.hrefFor(link.href)} className={cx(s.link, active && s.current)}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className={s.right}>
            <a href={selectedProperty.phoneHref} className={s.host}>
              Call {selectedProperty.phone}
            </a>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={s.book}>
              Book now
            </a>
            <button
              type="button"
              className={s.pill}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <CloseIcon size={17} /> : <MenuIcon size={17} />}
              <span className={s.avatar}>
                <UserIcon size={12} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
