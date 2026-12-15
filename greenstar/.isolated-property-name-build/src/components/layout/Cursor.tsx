'use client';

import { useEffect, useRef } from 'react';
import s from './Cursor.module.scss';

const CLICKABLE = 'a,button,input,select,textarea,label,summary,[role="button"]';

/** Soft grey dot cursor: grows over clickables, becomes a ring while pressed. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (new URLSearchParams(window.location.search).has('rec')) el.classList.add(s.rec);

    let x = -100;
    let y = -100;
    let raf = 0;

    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      el.classList.add(s.visible);
      const target = event.target as Element | null;
      el.classList.toggle(s.hover, Boolean(target?.closest?.(CLICKABLE)));
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onDown = () => el.classList.add(s.down);
    const onUp = () => el.classList.remove(s.down);
    const onLeave = () => el.classList.remove(s.visible);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className={s.cursor} aria-hidden="true" />;
}
