'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SITE } from '@/data/site';
import { cx } from '@/lib/utils';
import { CloseIcon, MenuIcon, PinIcon, UserIcon } from '@/components/ui/Icons';
import { BookNow } from '@/components/ui/BookNow';
import { MenuOverlay } from './MenuOverlay';
import { HotelLogo } from './HotelLogo';
import s from './Navbar.module.scss';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pillRef = useRef<HTMLButtonElement>(null);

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
    const trigger = pillRef.current;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
      trigger?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  // every page opens on a photo, except room detail (white page)
  const solid = (scrolled || pathname.startsWith('/rooms/')) && !menuOpen;

  return (
    <>
      <div id="page-top" aria-hidden="true" />
      <header className={cx(s.nav, solid && s.solid, menuOpen && s.open)}>
        <div className={s.left}>
          <Link href="/" className={s.logo} aria-label={`${SITE.name} – home`}>
            <HotelLogo eager />
            <span>{SITE.name}</span>
          </Link>
          <span className={s.divider} aria-hidden="true" />
          <span className={s.where}>
            <PinIcon size={12} /> Puri, Odisha
          </span>
        </div>

        <nav className={s.links} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={cx(s.link, pathname.startsWith(link.href) && s.current)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={s.right}>
          <a href={SITE.phoneHref} className={s.host}>
            Call {SITE.phone}
          </a>
          <BookNow className={s.book} />
          <button
            ref={pillRef}
            type="button"
            className={s.pill}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            <span className={s.avatar}>
              <UserIcon size={13} />
            </span>
          </button>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
