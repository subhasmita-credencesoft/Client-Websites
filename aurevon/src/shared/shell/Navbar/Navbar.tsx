'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cx } from '@shared/lib/cx';
import { ChevronDownIcon, CloseIcon, GlobeIcon, MenuIcon, UserIcon } from '@shared/ui/Icons/Icons';
import s from './Navbar.module.scss';

export interface ShellNavItem {
  readonly href: string;
  readonly label: string;
}

interface Props {
  brandName: string;
  logoSrc: string;
  locationLabel: string;
  navLinks: readonly ShellNavItem[];
  phone: string;
  phoneHref: string;
  bookingHref: string;
  renderMenu: (open: boolean, onClose: () => void) => ReactNode;
}

export function Navbar({ brandName, logoSrc, locationLabel, navLinks, phone, phoneHref, bookingHref, renderMenu }: Props) {
  const pathname = usePathname();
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

  const solid = (scrolled || pathname.startsWith('/rooms/')) && !menuOpen;

  return (
    <>
      <header className={cx(s.nav, solid && s.solid, menuOpen && s.open)}>
        <div className={s.left}>
          <Link href="/" className={s.logo} aria-label={`${brandName} – home`}>
            <img src={logoSrc} alt={brandName} className={s.logoImg} />
          </Link>
          <span className={s.divider} aria-hidden="true" />
          <span className={s.where}>
            {locationLabel} <ChevronDownIcon size={12} />
          </span>
        </div>

        <nav className={s.links} aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cx(s.link, pathname.startsWith(link.href) && s.current)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={s.right}>
          <a href={phoneHref} className={s.host}>
            Call {phone}
          </a>
          <a href={bookingHref} target="_blank" rel="noopener noreferrer" className={s.bookNow}>
            Book Now
          </a>
          <span className={s.globe} aria-hidden="true">
            <GlobeIcon size={20} />
          </span>
          <button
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

      {renderMenu(menuOpen, () => setMenuOpen(false))}
    </>
  );
}
