'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getProperty, NAV_LINKS, parsePropertyPath, PROPERTIES, propertyHref, SITE } from '@/data/site';
import { img } from '@/data/assets';
import { useBooking } from '@/context/BookingContext';
import { useClickOutside } from '@/hooks/useClickOutside';
import { cx } from '@/lib/utils';
import { ChevronDownIcon, CloseIcon, MenuIcon, UserIcon } from '@/components/ui/Icons';
import { MenuOverlay } from './MenuOverlay';
import s from './Navbar.module.scss';

export function Navbar() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = getProperty(booking.propertySlug);
  const bookingUrl = booking.bookUrl;
  const pathname = usePathname();
  const { section } = parsePropertyPath(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hotelsOpen, setHotelsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const hotelMenuRef = useRef<HTMLDivElement>(null);

  useClickOutside(hotelMenuRef, () => setHotelsOpen(false), hotelsOpen);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>('[data-home-hero]');
      if (hero) {
        const navHeight = headerRef.current?.offsetHeight ?? 84;
        setScrolled(hero.getBoundingClientRect().bottom <= navHeight);
        return;
      }
      setScrolled(window.scrollY > window.innerHeight * 0.3);
    };
    onScroll();
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setHotelsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!hotelsOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setHotelsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hotelsOpen]);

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
      <header ref={headerRef} className={cx(s.nav, solid && s.solid, menuOpen && s.open)}>
        <div className={s.inner}>
          <div className={s.left}>
            <Link
              href="/"
              className={s.logo}
              aria-label={`${SITE.name} – home`}
            >
              <img loading="eager" decoding="async" src={img(selectedProperty.logo, 207)} alt={scoped ? selectedProperty.name : SITE.name} width={207} height={76} className={s.logoImg} />
            </Link>
            <span className={s.divider} aria-hidden="true" />
            <div ref={hotelMenuRef} className={s.hotelMenuWrap}>
              <button
                type="button"
                className={s.where}
                aria-expanded={hotelsOpen}
                aria-haspopup="menu"
                onClick={() => setHotelsOpen((v) => !v)}
              >
                <span>{scoped ? selectedProperty.short : 'Bhubaneswar, Odisha'}</span>
                <ChevronDownIcon size={12} />
              </button>

              {hotelsOpen && (
                <div className={s.hotelMenu} role="menu" aria-label="Select hotel property">
                  {PROPERTIES.map((property) => {
                    const active = scoped && property.slug === selectedProperty.slug;
                    return (
                      <Link
                        key={property.slug}
                        href={propertyHref(property.slug, section)}
                        role="menuitem"
                        className={cx(s.hotelMenuItem, active && s.hotelMenuItemActive)}
                        onClick={() => setHotelsOpen(false)}
                      >
                        <strong>{property.name}</strong>
                        <small>{property.area} · {property.phone}</small>
                      </Link>
                    );
                  })}
                  <Link href="/" role="menuitem" className={s.hotelMenuItem} onClick={() => setHotelsOpen(false)}>
                    <strong>Both Hotels Overview</strong>
                    <small>Airport Road &amp; SUM Hospital</small>
                  </Link>
                </div>
              )}
            </div>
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
            <a href={scoped ? selectedProperty.phoneHref : SITE.phoneHref} className={s.host}>
              Call {scoped ? selectedProperty.phone : SITE.phone}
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
