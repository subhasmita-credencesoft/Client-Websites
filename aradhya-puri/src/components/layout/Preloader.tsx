'use client';

import { useEffect, useRef, useState } from 'react';
import { INTRO_KEY, markIntroFirst } from '@/lib/intro';
import { SITE } from '@/data/site';
import { HotelLogo } from './HotelLogo';
import s from './Preloader.module.scss';

/** Cinematic curtain shown once per session. Pure CSS animation, JS only unmounts it. */
export function Preloader() {
  const [gone, setGone] = useState(false);
  const started = useRef(false);
  const skip = useRef(false);

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      try {
        if (sessionStorage.getItem(INTRO_KEY)) skip.current = true;
        else sessionStorage.setItem(INTRO_KEY, '1');
      } catch {
        // storage unavailable: just play the intro
      }
      if (!skip.current) markIntroFirst();
    }
    if (skip.current) {
      setGone(true);
      return;
    }
    const timer = window.setTimeout(() => setGone(true), 2700);
    return () => window.clearTimeout(timer);
  }, []);

  if (gone) return null;

  return (
    <div className={s.pre} aria-hidden="true">
      <div className={s.inner}>
        <div className={s.mark}><HotelLogo eager /></div>
        <span className={s.line}>
          <span>{SITE.name}</span>
        </span>
        <span className={s.rule} />
        <span className={s.sub}>Puri · Odisha</span>
      </div>
    </div>
  );
}
