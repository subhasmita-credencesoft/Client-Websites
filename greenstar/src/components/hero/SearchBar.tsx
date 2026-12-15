'use client';

import { useCallback, useRef, useState } from 'react';
import { useBooking } from '@/context/BookingContext';
import { useClickOutside } from '@/hooks/useClickOutside';
import { fmtShort } from '@/lib/dates';
import { cx } from '@/lib/utils';
import { bookingEngineLink } from '@/data/site';
import { CalendarIcon, PeopleIcon, PinIcon, SendIcon } from '@/components/ui/Icons';
import { Calendar } from './Calendar';
import { GuestsPopover } from './GuestsPopover';
import s from './SearchBar.module.scss';

type FieldId = 'dest' | 'in' | 'out' | 'guests';
type PopoverId = 'calendar' | 'guests' | null;

export function SearchBar({ ready }: { ready: boolean }) {
  const booking = useBooking();
  const { checkIn, checkOut, setDates } = booking;
  const [open, setOpen] = useState<PopoverId>(null);
  const [activeField, setActiveField] = useState<FieldId>('in');
  const rootRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(null), []);
  useClickOutside(rootRef, close, open !== null);

  const pickDate = (key: string) => {
    // first click → check-in, second click → check-out
    if (!checkIn || (checkIn && checkOut) || key <= checkIn) {
      setDates(key, null);
      setActiveField('out');
      return;
    }
    setDates(checkIn, key);
    setActiveField('guests');
    setOpen('guests'); // visitors popover opens automatically after check-out
  };

  const guestLabel = `${booking.guests} ${booking.guests === 1 ? 'guest' : 'guests'} · ${booking.roomCount} ${booking.roomCount === 1 ? 'room' : 'rooms'}`;

  const goToBooking = () => {
    setOpen(null);
    const url = bookingEngineLink({
      fromDate: booking.effectiveIn,
      toDate: booking.effectiveOut,
      noOfRooms: booking.roomCount,
      noOfPersons: booking.guests,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const fieldClass = (id: FieldId) => cx(s.field, activeField === id && s.raised);

  return (
    <div ref={rootRef} className={cx(s.search, ready && s.ready)}>
      <div className={s.bar} role="search" aria-label="Find a room">
        <button type="button" className={cx(fieldClass('dest'), s.wide)} onClick={() => setActiveField('dest')}>
          <PinIcon size={16} />
          <span className={s.text}>
            <span className={s.label}>Bhubaneswar</span>
            <span className={s.sub}>Airport · SUM Hospital</span>
          </span>
        </button>

        <button
          type="button"
          className={fieldClass('in')}
          aria-haspopup="dialog"
          aria-expanded={open === 'calendar'}
          onClick={() => {
            setActiveField('in');
            setOpen('calendar');
          }}
        >
          <CalendarIcon size={16} />
          <span className={s.text}>
            <span className={s.label}>Check in</span>
            <span className={s.sub}>{checkIn ? fmtShort(checkIn) : 'Add date'}</span>
          </span>
        </button>

        <button
          type="button"
          className={fieldClass('out')}
          aria-haspopup="dialog"
          aria-expanded={open === 'calendar'}
          onClick={() => {
            setActiveField('out');
            setOpen('calendar');
          }}
        >
          <CalendarIcon size={16} />
          <span className={s.text}>
            <span className={s.label}>Check out</span>
            <span className={s.sub}>{checkOut ? fmtShort(checkOut) : 'Add date'}</span>
          </span>
        </button>

        <button
          type="button"
          className={fieldClass('guests')}
          aria-haspopup="dialog"
          aria-expanded={open === 'guests'}
          onClick={() => {
            setActiveField('guests');
            setOpen('guests');
          }}
        >
          <PeopleIcon size={16} />
          <span className={s.text}>
            <span className={s.label}>Guests & rooms</span>
            <span className={s.sub}>{guestLabel}</span>
          </span>
        </button>

        <button type="button" className={s.send} aria-label="Book now" onClick={goToBooking}>
          <SendIcon size={18} />
          <span className={s.sendText}>Book now</span>
        </button>
      </div>

      {open === 'calendar' && (
        <div className={s.anchor}>
          <Calendar checkIn={checkIn} checkOut={checkOut} onPick={pickDate} />
        </div>
      )}

      {open === 'guests' && (
        <div className={cx(s.anchor, s.anchorRight)}>
          <GuestsPopover />
        </div>
      )}
    </div>
  );
}
