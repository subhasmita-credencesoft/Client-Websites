'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, PROPERTIES, SITE, bookingEngineLink } from '@/data/site';
import { img } from '@/data/assets';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { ChevronDownIcon, CloseIcon, MenuIcon, UserIcon } from '@/components/ui/Icons';
import { MenuOverlay } from './MenuOverlay';
import s from './Navbar.module.scss';

export function Navbar() {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const bookingUrl = bookingEngineLink({
    fromDate: booking.effectiveIn,
    toDate: booking.effectiveOut,
    noOfRooms: booking.roomCount,
    noOfPersons: booking.guests,
  }, selectedProperty.slug);
  const pathname = usePathname();
  const propertySwitchRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [propertyOpen, setPropertyOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.3);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setPropertyOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!propertyOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !propertySwitchRef.current?.contains(event.target)) setPropertyOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPropertyOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [propertyOpen]);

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
  const solid = (scrolled || pathname.startsWith('/rooms/')) && !menuOpen;

  return (
    <>
      <header className={cx(s.nav, solid && s.solid, menuOpen && s.open)}>
        <div className={s.inner}>
          <div className={s.left}>
            <Link href="/" className={s.logo} aria-label={`${SITE.name} – home`}>
              <img src={img('logo', 207)} alt={SITE.name} width={207} height={76} className={s.logoImg} />
            </Link>
            <span className={s.divider} aria-hidden="true" />
            <span className={s.where}>
              Bhubaneswar, Odisha <ChevronDownIcon size={12} />
            </span>
          </div>

          <nav className={s.links} aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = link.href === '/rooms' ? pathname.startsWith('/room') : pathname.startsWith(link.href);
              return (
                <Link key={link.href} href={link.href} className={cx(s.link, active && s.current)}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className={s.right}>
            <div ref={propertySwitchRef} className={s.propertySwitch}>
              <button
                type="button"
                className={s.propertyCurrent}
                aria-label={`Selected hotel: ${selectedProperty.name}. Change hotel`}
                aria-expanded={propertyOpen}
                onClick={() => setPropertyOpen((open) => !open)}
              >
                <span>{selectedProperty.name}</span><ChevronDownIcon size={13} />
              </button>
              {propertyOpen && <div className={s.propertyMenu} role="group" aria-label="Choose hotel">
              {PROPERTIES.map((property) => (
                <button
                  key={property.slug}
                  type="button"
                  className={cx(s.propertyOption, property.slug === selectedProperty.slug && s.propertyOptionActive)}
                  aria-pressed={property.slug === selectedProperty.slug}
                  onClick={() => { booking.setProperty(property.slug); setPropertyOpen(false); }}
                >
                  <span>{property.name}</span><small>{property.area}</small>
                </button>
              ))}
              </div>}
            </div>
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
