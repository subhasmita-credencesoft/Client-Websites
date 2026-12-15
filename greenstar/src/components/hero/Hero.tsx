'use client';

import { useRef, useState } from 'react';
import { EndlessDive } from './EndlessDive';
import { SearchBar } from './SearchBar';
import s from './Hero.module.scss';

export function Hero() {
  const [ready, setReady] = useState(false);
  const trackRef = useRef<HTMLElement>(null);

  return (
    <section ref={trackRef} className={s.wrap}>
      <div className={s.stage}>
        <EndlessDive trackRef={trackRef} onReady={() => setReady(true)} />
        <SearchBar ready={ready} />
      </div>
    </section>
  );
}
