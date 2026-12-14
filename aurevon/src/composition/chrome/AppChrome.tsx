'use client';

import { useCallback } from 'react';
import { buildBookOneEngineUrl } from '@domain/booking/rules';
import { useBooking } from '@features/booking';
import { assetResolver } from '@infra/assets/asset.adapter';
import { FULL_ADDRESS, SITE } from '@infra/config/hotel.config';
import { ALL_PAGES, NAV_LINKS } from '@infra/config/routes.config';
import { introStorageAdapter } from '@infra/storage/intro-session.adapter';
import { Preloader } from '@shared/motion/Preloader/Preloader';
import { MenuOverlay } from '@shared/shell/MenuOverlay/MenuOverlay';
import { Navbar } from '@shared/shell/Navbar/Navbar';

export function AppPreloader() {
  const onInitIntro = useCallback(() => introStorageAdapter.isFirstVisitAndMarkSeen(), []);
  return (
    <Preloader
      title={SITE.name}
      logoSrc={SITE.logoUrl}
      subtitle={`${SITE.address.city} · ${SITE.address.state}`}
      onInitIntro={onInitIntro}
    />
  );
}

export function AppNavbar() {
  const { availability, effectiveIn, effectiveOut, adults, children, roomsCount } = useBooking();
  const bookingUrl = buildBookOneEngineUrl(availability?.bookingEngineUrl || SITE.bookingEngineUrl, {
    checkIn: effectiveIn,
    checkOut: effectiveOut,
    adults,
    children,
    rooms: roomsCount,
  });

  return (
    <Navbar
      brandName={SITE.name}
      logoSrc={SITE.logoUrl}
      locationLabel={`${SITE.address.city}, ${SITE.address.state}`}
      navLinks={NAV_LINKS}
      phone={SITE.phone}
      phoneHref={SITE.phoneHref}
      bookingHref={bookingUrl}
      renderMenu={(open, onClose) => (
        <MenuOverlay
          open={open}
          onClose={onClose}
          pages={ALL_PAGES}
          photoBackgroundImage={assetResolver.bg('slide2', 1200)}
          phone={SITE.phone}
          phoneHref={SITE.phoneHref}
          bookingHref={bookingUrl}
          address={FULL_ADDRESS}
        />
      )}
    />
  );
}
