'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { clamp } from '@shared/lib/math';
import s from './Parallax.module.scss';

interface Props {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function Parallax({ children, speed = 0.15, className }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const inner = layer.current;
    if (!el || !inner) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -250 || r.top > vh + 250) return;
      const offset = r.top + r.height / 2 - vh / 2;
      const max = r.height * 0.25;
      inner.style.transform = `translate3d(0, ${clamp(-offset * speed, -max, max)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div ref={wrap} className={[s.wrap, className].filter(Boolean).join(' ')}>
      <div ref={layer} className={s.layer}>
        {children}
      </div>
    </div>
  );
}
