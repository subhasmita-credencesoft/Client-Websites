'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useBooking } from '@/context/BookingContext';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { fmtShort } from '@/lib/dates';
import { cx } from '@/lib/utils';
import { ArrowRightIcon, CalendarIcon, PeopleIcon } from '@/components/ui/Icons';
import { Calendar } from './Calendar';
import { GuestsPopover } from './GuestsPopover';
import s from './SearchBar.module.scss';

type Field = 'in' | 'out' | 'guests';

export function SearchBar({ ready, onOpenChange }: { ready: boolean; onOpenChange?: (open: boolean) => void }) {
  const { effectiveIn, effectiveOut, setDates, guests, rooms, bookingUrl } = useBooking();
  const [active, setActive] = useState<Field | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setActive(null), []);
  useClickOutside(root, close, !!active);

  useEffect(() => {
    onOpenChange?.(Boolean(active));
  }, [active, onOpenChange]);

  const dismiss = () => {
    root.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus({ preventScroll: true });
    close();
  };

  useIsoLayoutEffect(() => {
    const bar = root.current;
    const popup = panel.current;
    if (!bar || !popup || !active) return;

    const position = () => {
      const rect = bar.getBoundingClientRect();
      const trigger = bar.querySelector('[aria-expanded="true"]')?.getBoundingClientRect();
      if (!trigger || rect.bottom < 74 || rect.top > window.innerHeight) return close();
      const gap = 10;
      const top = (window.innerWidth <= 640 ? 64 : 74) + gap;
      const bottom = window.innerHeight - gap;
      const height = popup.offsetHeight;
      const above = rect.top - height - gap;
      const below = rect.bottom + gap;
      const y = above >= top ? above : below + height <= bottom ? below : (top + bottom - height) / 2;
      const centre = rect.width < 700 ? rect.left + rect.width / 2 : trigger.left + trigger.width / 2;
      const x = Math.max(gap, Math.min(centre - popup.offsetWidth / 2, document.documentElement.clientWidth - popup.offsetWidth - gap));
      popup.style.left = Math.round(x - rect.left) + 'px';
      popup.style.top = Math.round(y - rect.top) + 'px';
    };

    position();
    const observer = new ResizeObserver(position);
    observer.observe(popup);
    observer.observe(bar);
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, { passive: true });
    popup.focus({ preventScroll: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position);
    };
  }, [active, close]);

  function pickDate(day: string) {
    if (active === 'in') {
      setDates(day, null);
      setActive('out');
    } else if (day > effectiveIn) {
      setDates(effectiveIn, day);
      setActive('guests');
    }
  }

  const formatDate = (date: string) => date ? fmtShort(date) + ', ' + date.slice(0, 4) : 'Add date';
  const fields = [
    { id: 'in', label: 'Check in', value: formatDate(effectiveIn) },
    { id: 'out', label: 'Check out', value: formatDate(effectiveOut) },
    { id: 'guests', label: 'Guests & rooms', value: `${guests} guest${guests === 1 ? '' : 's'} · ${rooms} room${rooms === 1 ? '' : 's'}` },
  ] as const;

  return (
    <div
      ref={root}
      className={cx(s.search, ready && s.ready)}
      onKeyDown={event => { if (active && event.key === 'Escape') dismiss(); }}
    >
      <div className={s.bar} role="search" aria-label="Find a room">
        {fields.map(({ id, label, value }) => (
          <button
            key={id}
            type="button"
            className={cx(s.field, id === 'guests' && s.guests)}
            aria-haspopup="dialog"
            aria-expanded={active === id}
            onClick={() => setActive(active === id ? null : id)}
          >
            {id === 'guests' ? <PeopleIcon size={19} /> : <CalendarIcon size={18} />}
            <span>
              <span className={s.label}>{label}</span>
              <span className={s.value}>{value}</span>
            </span>
          </button>
        ))}
        <a
          className={s.send}
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Check availability on BookOne (opens in a new tab)"
          onClick={close}
        >
          Check availability <ArrowRightIcon size={17} />
        </a>
      </div>
      {active && (
        <div ref={panel} className={s.panel} tabIndex={-1}>
          {active === 'guests' ? <GuestsPopover onDone={dismiss} /> : (
            <Calendar checkIn={effectiveIn} checkOut={effectiveOut} choosingEnd={active === 'out'} onPick={pickDate} />
          )}
        </div>
      )}
    </div>
  );
}
