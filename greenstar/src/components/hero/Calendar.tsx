'use client';

import { useMemo, useState } from 'react';
import { MONTHS, addDaysKey, daysInMonth, fromKey, mondayOffset, pad, todayKey } from '@/lib/dates';
import { cx } from '@/lib/utils';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import s from './Calendar.module.scss';

interface Props {
  checkIn: string | null;
  checkOut: string | null;
  choosingEnd: boolean;
  onPick: (key: string) => void;
}

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

/** Single-month range picker, Monday first. */
export function Calendar({ checkIn, checkOut, choosingEnd, onPick }: Props) {
  const today = useMemo(() => todayKey(), []);
  const initial = useMemo(() => (checkIn ? fromKey(checkIn) : new Date()), [checkIn]);
  const [view, setView] = useState({ y: initial.getFullYear(), m: initial.getMonth() });

  const now = new Date();
  const atCurrentMonth = view.y * 12 + view.m <= now.getFullYear() * 12 + now.getMonth();

  // while choosing check-out, everything on/before check-in is disabled
  const minKey = choosingEnd && checkIn ? addDaysKey(checkIn, 1) : today;

  const shift = (delta: number) =>
    setView(({ y, m }) => {
      const next = new Date(y, m + delta, 1);
      return { y: next.getFullYear(), m: next.getMonth() };
    });

  const blanks = mondayOffset(view.y, view.m);
  const total = daysInMonth(view.y, view.m);

  return (
    <div className={s.card} role="dialog" aria-label="Choose dates">
      <div className={s.head}>
        <button type="button" className={s.nav} onClick={() => shift(-1)} disabled={atCurrentMonth} aria-label="Previous month">
          <ChevronLeftIcon size={16} />
        </button>
        <span className={s.month}>
          {MONTHS[view.m]} {view.y}
        </span>
        <button type="button" className={s.nav} onClick={() => shift(1)} aria-label="Next month">
          <ChevronRightIcon size={16} />
        </button>
      </div>

      <div className={s.grid}>
        {WEEKDAYS.map((d) => (
          <span key={d} className={s.dow}>
            {d}
          </span>
        ))}

        {Array.from({ length: blanks }, (_, i) => (
          <span key={`b${i}`} />
        ))}

        {Array.from({ length: total }, (_, i) => {
          const day = i + 1;
          const key = `${view.y}-${pad(view.m + 1)}-${pad(day)}`;
          const disabled = key < minKey;
          const isStart = key === checkIn;
          const isEnd = key === checkOut;
          const inRange = Boolean(checkIn && checkOut && key > checkIn && key < checkOut);
          return (
            <button
              key={key}
              type="button"
              disabled={disabled}
              className={cx(s.day, isStart && s.start, isEnd && s.end, inRange && s.range, key === today && s.today)}
              onClick={() => onPick(key)}
              aria-label={`${MONTHS[view.m]} ${day}, ${view.y}`}
              aria-current={key === today ? 'date' : undefined}
              aria-pressed={isStart || isEnd}
            >
              {day}
            </button>
          );
        })}
      </div>

      <p className={s.hint}>{choosingEnd ? 'Now choose your check-out date' : 'Choose your check-in date'}</p>
    </div>
  );
}
