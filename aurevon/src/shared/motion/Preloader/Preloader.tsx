'use client';

import { useEffect, useRef, useState } from 'react';
import s from './Preloader.module.scss';

interface Props {
  title: string;
  logoSrc?: string;
  subtitle: string;
  /** Returns true if this is a first session visit and the curtain should play. */
  onInitIntro?: () => boolean;
}

export function Preloader({ title, logoSrc, subtitle, onInitIntro }: Props) {
  const [gone, setGone] = useState(false);
  const started = useRef(false);
  const skip = useRef(false);

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      if (onInitIntro) {
        skip.current = !onInitIntro();
      }
    }
    if (skip.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setGone(true);
      return;
    }
    const timer = window.setTimeout(() => setGone(true), 2700);
    return () => window.clearTimeout(timer);
  }, [onInitIntro]);

  if (gone) return null;

  return (
    <div className={s.pre} aria-hidden="true">
      <div className={s.inner}>
        {logoSrc ? (
          <img src={logoSrc} alt={title} className={s.logoImg} />
        ) : (
          <span className={s.line}>
            <span>{title}</span>
          </span>
        )}
        <span className={s.rule} />
        <span className={s.sub}>{subtitle}</span>
      </div>
    </div>
  );
}
