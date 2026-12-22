'use client';

import { useEffect, useState } from 'react';
import { cx } from '@/lib/utils';
import { HeartFilledIcon, HeartIcon } from './Icons';
import s from './HeartButton.module.scss';

interface Props {
  className?: string;
  size?: number;
  roomId?: number;
}

const STORAGE_KEY = 'aradhya-saved-rooms';

export function HeartButton({ className, size = 15, roomId }: Props) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!roomId) return;
    try {
      const list: number[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(list) && list.includes(roomId)) setSaved(true);
    } catch {
      // ignore storage errors
    }
  }, [roomId]);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setSaved((v) => {
      const next = !v;
      if (roomId) {
        try {
          const prev: number[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
          const set = new Set(Array.isArray(prev) ? prev : []);
          if (next) set.add(roomId);
          else set.delete(roomId);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
        } catch {
          // ignore storage errors
        }
      }
      return next;
    });
  };

  return (
    <button
      type="button"
      className={cx(s.heart, saved && s.on, className)}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from saved rooms' : 'Save this room'}
      onClick={toggle}
    >
      {saved ? <HeartFilledIcon size={size} /> : <HeartIcon size={size} />}
    </button>
  );
}
