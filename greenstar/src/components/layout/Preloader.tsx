'use client';

import { useEffect, useState } from 'react';
import { img } from '@/data/assets';
import { getProperty } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { INTRO_DONE_MS, INTRO_KEY, INTRO_LIFT_MS, finishIntro } from '@/lib/intro';
import s from './Preloader.module.scss';

/** Branded first-visit reveal curtain. Never blocks returning sessions or reduced-motion users. */
export function Preloader() {
  const booking = useBooking();
  const selectedProperty = getProperty(booking.propertySlug);
  const [phase, setPhase] = useState<'enter' | 'lift' | 'gone'>('enter');

  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(INTRO_KEY));
    } catch {
      seen = false;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduced || document.documentElement.dataset.intro === 'seen') {
      finishIntro();
      document.documentElement.dataset.intro = 'seen';
      setPhase('gone');
      return;
    }

    document.documentElement.dataset.introPlaying = '1';

    const liftTimer = window.setTimeout(() => {
      setPhase('lift');
      delete document.documentElement.dataset.introPlaying;
    }, INTRO_LIFT_MS);

    const doneTimer = window.setTimeout(() => {
      finishIntro();
      document.documentElement.dataset.intro = 'seen';
      setPhase('gone');
    }, INTRO_DONE_MS);

    return () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
      delete document.documentElement.dataset.introPlaying;
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div className={`${s.pre} ${phase === 'lift' ? s.lift : ''}`} aria-hidden="true">
      <div className={s.glow} />
      <div className={s.inner}>
        <div className={s.brandPill}>
          <img loading="eager" decoding="async" src={img(selectedProperty.logo, 207)} alt={selectedProperty.name} width={207} height={76} className={s.logoImg} />
        </div>
        <div className={s.barTrack}>
          <span className={s.barFill} />
        </div>
        <p className={s.sub}>{selectedProperty.name} · {selectedProperty.area} · Bhubaneswar</p>
      </div>
      <div className={s.rim} />
    </div>
  );
}
