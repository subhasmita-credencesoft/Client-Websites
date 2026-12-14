'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { buildBookOneEngineUrl } from '@domain/booking/rules';
import { fmtShort } from '@domain/common/dates';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import { useBooking } from '@features/booking/application/BookingContext';
import { useClickOutside } from '@shared/hooks/useClickOutside';
import { cx } from '@shared/lib/cx';
import { CalendarIcon, PeopleIcon, PinIcon, ArrowRightIcon } from '@shared/ui/Icons/Icons';
import { Calendar } from '../Calendar/Calendar';
import { GuestsPopover } from '../GuestsPopover/GuestsPopover';
import s from './SearchBar.module.scss';

type FieldId = 'dest' | 'in' | 'out' | 'guests';
type PopoverId = 'calendar' | 'guests' | null;

export function SearchBar({ ready }: { ready: boolean }) {
  const { hotel } = useAppPorts();
  const booking = useBooking();
  const { checkIn, checkOut, effectiveIn, effectiveOut, roomsCount, adults, children, guests, setDates, availability } =
    booking;
  const [open, setOpen] = useState<PopoverId>(null);
  const [activeField, setActiveField] = useState<FieldId | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(null);
    setActiveField(null);
  }, []);
  useClickOutside(rootRef, close, open !== null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const pickDate = (key: string) => {
    if (!checkIn || (checkIn && checkOut) || key <= checkIn) {
      setDates(key, null);
      setActiveField('out');
      return;
    }
    setDates(checkIn, key);
    setActiveField('guests');
    setOpen('guests');
  };

  const guestLabel = `${guests} ${guests === 1 ? 'guest' : 'guests'} · ${roomsCount} ${roomsCount === 1 ? 'room' : 'rooms'}`;

  const bookingEngineHref = buildBookOneEngineUrl(availability?.bookingEngineUrl || hotel.bookingEngineUrl, {
    checkIn: effectiveIn,
    checkOut: effectiveOut,
    adults,
    children,
    rooms: roomsCount,
  });

  const scrollToRooms = () => {
    close();
    document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const fieldClass = (id: FieldId) => cx(s.field, open !== null && activeField === id && s.raised);

  return (
    <div ref={rootRef} className={cx(s.search, ready && s.ready)}>
      <div className={s.bar} role="search" aria-label="Book a room">
        <button type="button" className={cx(fieldClass('dest'), s.wide)} onClick={scrollToRooms}>
          <PinIcon size={17} />
          <span className={s.text}>
            <span className={s.label}>{availability?.address.city || hotel.address.city}</span>
            <span className={s.sub}>
              {availability?.address.streetName || 'AIIMS Road'}, {availability?.address.state || hotel.address.state}
            </span>
          </span>
        </button>

        <span className={s.sep} aria-hidden="true" />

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
          <CalendarIcon size={17} />
          <span className={s.text}>
            <span className={s.label}>Check in</span>
            <span className={s.sub}>{fmtShort(checkIn ?? effectiveIn)}</span>
          </span>
        </button>

        <span className={s.sep} aria-hidden="true" />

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
          <CalendarIcon size={17} />
          <span className={s.text}>
            <span className={s.label}>Check out</span>
            <span className={s.sub}>{fmtShort(checkOut ?? effectiveOut)}</span>
          </span>
        </button>

        <span className={s.sep} aria-hidden="true" />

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
          <PeopleIcon size={17} />
          <span className={s.text}>
            <span className={s.label}>Guests & Rooms</span>
            <span className={s.sub}>{guestLabel}</span>
          </span>
        </button>

        <a
          href={bookingEngineHref}
          target="_blank"
          rel="noopener noreferrer"
          className={s.send}
          aria-label="Book Now on BookOne booking engine"
          onClick={close}
        >
          <span>Book Now</span>
          <ArrowRightIcon size={16} />
        </a>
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
