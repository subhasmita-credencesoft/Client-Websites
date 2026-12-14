'use client';

import type { ReactNode } from 'react';
import { useInView } from '@shared/hooks/useInView';
import { cx } from '@shared/lib/cx';
import s from './Reveal.module.scss';

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: Props) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={cx(s.reveal, seen && s.in, className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
