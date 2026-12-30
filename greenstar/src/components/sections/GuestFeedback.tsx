'use client';

import Link from 'next/link';
import { FEEDBACK_THEMES } from '@/data/content';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRightIcon } from '@/components/ui/Icons';
import s from './GuestFeedback.module.scss';

export function GuestFeedback() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const rating = isPremium ? { value: '4.6', count: '1,114' } : { value: '3.7', count: '1,555' };
  const themes = !scoped
    ? FEEDBACK_THEMES
    : isPremium
      ? [
        { title: 'Location', text: 'On SUM Hospital Road, with casual eateries a short walk away.' },
        { title: 'Stay', text: 'A practical base for hospital visits and Bhubaneswar city trips.' },
        { title: 'Dining', text: 'The hotel lists The Sky Lantern open-air restaurant. Check current timings with the front desk.' },
      ]
      : FEEDBACK_THEMES.map((theme) => theme.title === 'Location'
        ? { ...theme, text: 'In Forest Park, about 1 km from Biju Patnaik International Airport.' }
        : theme.title === 'Food'
          ? { ...theme, text: 'Ask the front desk about current restaurant service and dining options.' }
          : theme);

  return (
    <section className={s.section} aria-labelledby="feedback-title">
      <Reveal>
        <div className={s.panel}>
          <div className={s.score}>
            <p className={s.eyebrow}>Google rating</p>
            <h2 id="feedback-title" className={s.big}>
              {scoped ? rating.value : '4.6'}
              <span>/5</span>
            </h2>
            <p className={s.count}>
              {scoped
                ? `${selectedProperty.name} · ${selectedProperty.area} · ${rating.count} Google reviews`
                : 'Premium 4.6/5 (1,114 reviews) · Airport 3.7/5 (1,555 reviews)'}
            </p>
            <Link href={booking.hrefFor('/reviews')} className={s.link}>
              See all ratings <ArrowRightIcon size={16} />
            </Link>
          </div>

          <ul className={s.themes}>
            {themes.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
