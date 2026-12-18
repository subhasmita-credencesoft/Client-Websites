'use client';

import { useEffect, useState } from 'react';

export interface Viewport {
  w: number;
  h: number;
}

/** Viewport size (excluding scrollbar). Starts at a desktop default so SSR and first paint agree. */
export function useViewport(): Viewport {
  const [viewport, setViewport] = useState<Viewport>({ w: 1440, h: 900 });

  useEffect(() => {
    const read = () =>
      setViewport((prev) => {
        const w = document.documentElement.clientWidth;
        const h = window.innerHeight;
        return prev.w === w && prev.h === h ? prev : { w, h };
      });
    read();
    window.addEventListener('resize', read);
    window.addEventListener('orientationchange', read);
    return () => {
      window.removeEventListener('resize', read);
      window.removeEventListener('orientationchange', read);
    };
  }, []);

  return viewport;
}
