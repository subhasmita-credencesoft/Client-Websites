'use client';

import { useRef } from 'react';
import { EndlessDive } from './EndlessDive';
import s from './Hero.module.scss';

export function Hero() {
  const trackRef = useRef<HTMLElement>(null);

  return (
    <section data-home-hero ref={trackRef} className={s.wrap}>
      <div className={s.stage}>
        <EndlessDive trackRef={trackRef} />
      </div>
    </section>
  );
}
