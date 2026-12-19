'use client';

import { useEffect, useState } from 'react';
import { PROPERTIES, SITE, whatsappLink } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { ChatIcon, ChevronDownIcon, PhoneIcon } from '@/components/ui/Icons';
import s from './FloatingActions.module.scss';

/** WhatsApp shortcut and back-to-top, revealed after the first screen. */
export function FloatingActions() {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const airportSelected = selectedProperty.slug === PROPERTIES[0].slug;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('[data-home-hero]');
      setShow(hero ? hero.getBoundingClientRect().bottom < window.innerHeight - 120 : window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={cx(s.wrap, show && s.show)}>
      <button
        type="button"
        className={s.top}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ChevronDownIcon size={18} />
      </button>
      <a
        className={s.chat}
        href={airportSelected ? whatsappLink(`Hello ${SITE.name}, I would like to know more about rooms and rates.`) : selectedProperty.phoneHref}
        target={airportSelected ? '_blank' : undefined}
        rel={airportSelected ? 'noopener noreferrer' : undefined}
      >
        {airportSelected ? <ChatIcon size={18} /> : <PhoneIcon size={18} />}
        <span>{airportSelected ? 'Chat with us' : 'Call Premium'}</span>
      </a>
    </div>
  );
}
