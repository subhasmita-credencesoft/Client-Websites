'use client';

import { useState } from 'react';
import { EndlessDive } from './EndlessDive';
import { SearchBar } from './SearchBar';
import s from './Hero.module.scss';

export function Hero() {
  const [ready, setReady] = useState(false);

  return (
    <div className={s.wrap}>
      <EndlessDive onReady={() => setReady(true)} />
      <SearchBar ready={ready} />
    </div>
  );
}
