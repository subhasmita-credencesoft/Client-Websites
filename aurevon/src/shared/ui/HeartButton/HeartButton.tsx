'use client';

import { useState } from 'react';
import { cx } from '@shared/lib/cx';
import { HeartFilledIcon, HeartIcon } from '@shared/ui/Icons/Icons';
import s from './HeartButton.module.scss';

interface Props {
  className?: string;
  size?: number;
}

export function HeartButton({ className, size = 15 }: Props) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      className={cx(s.heart, saved && s.on, className)}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from saved rooms' : 'Save this room'}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setSaved((v) => !v);
      }}
    >
      {saved ? <HeartFilledIcon size={size} /> : <HeartIcon size={size} />}
    </button>
  );
}
