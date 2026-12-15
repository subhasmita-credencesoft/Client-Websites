'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { cx } from '@/lib/utils';
import s from './Tilt3D.module.scss';

interface Props {
  children: ReactNode;
  className?: string;
  /** Maximum tilt angle in degrees (default 4). */
  maxTilt?: number;
}

/** Subtle GPU-composited 3D perspective tilt + specular light sheen on fine-pointer devices. */
export function Tilt3D({ children, className, maxTilt = 4 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf = 0;
    let rx = 0;
    let ry = 0;
    let mx = 50;
    let my = 50;

    const paint = () => {
      raf = 0;
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--mx', `${mx.toFixed(1)}%`);
      el.style.setProperty('--my', `${my.toFixed(1)}%`);
    };

    const onMove = (event: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = (event.clientX - r.left) / r.width;
      const py = (event.clientY - r.top) / r.height;
      rx = (0.5 - py) * (maxTilt * 2);
      ry = (px - 0.5) * (maxTilt * 2);
      mx = px * 100;
      my = py * 100;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      rx = 0;
      ry = 0;
      mx = 50;
      my = 50;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [maxTilt]);

  return (
    <div ref={ref} className={cx(s.tilt, className)}>
      {children}
      <span className={s.sheen} aria-hidden="true" />
    </div>
  );
}
