'use client';

import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { clamp } from '@/lib/utils';

interface Props {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** ms */
  duration?: number;
}

/** Counts up from 0 the first time it scrolls into view. */
export function Counter({ to, decimals = 0, prefix = '', suffix = '', duration = 1800 }: Props) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4);
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      setValue(to);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = clamp((now - t0) / duration, 0, 1);
      setValue(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration, reduced]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}
