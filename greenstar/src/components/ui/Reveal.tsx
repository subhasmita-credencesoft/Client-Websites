'use client';

import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import { cx } from '@/lib/utils';
import s from './Reveal.module.scss';

interface Props {
  children: ReactNode;
  /** ms */
  delay?: number;
  className?: string;
}

/** Rises 40px and fades in the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className }: Props) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={cx(s.reveal, seen && s.in, className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
