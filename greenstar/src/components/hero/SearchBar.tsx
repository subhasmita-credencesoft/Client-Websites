'use client';

import { useCallback, useRef, useState } from 'react';
import { useBooking } from '@/context/BookingContext';
import { useClickOutside } from '@/hooks/useClickOutside';
import { fmtShort } from '@/lib/dates';
import { cx } from '@/lib/utils';
import { bookingEngineLink, PROPERTIES } from '@/data/site';
import { CalendarIcon, PeopleIcon, PinIcon, SendIcon } from '@/components/ui/Icons';
import { Calendar } from './Calendar';
import { GuestsPopover } from './GuestsPopover';
import s from './SearchBar.module.scss';

type FieldId = 'dest' | 'in' | 'out' | 'guests';
type PopoverId = 'property' | 'calendar' | 'guests' | null;

export function SearchBar({ ready }: { ready: boolean }) {
  const booking = useBooking();
  const { checkIn, checkOut, setDates } = booking;
  const [open, setOpen] = useState<PopoverId>(null);
  const [activeField, setActiveField] = useState<FieldId>('in');
  const rootRef = useRef<HTMLDivElement>(null);
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];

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
    const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
    const url = bookingEngineLink({
      fromDate: booking.effectiveIn,
      toDate: booking.effectiveOut,
      noOfRooms: booking.roomCount,
      noOfPersons: booking.guests,
      noOfAdults: booking.adults,
      noOfChildren: booking.children,
    }, selectedProperty.slug);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const fieldClass = (id: FieldId) => cx(s.field, activeField === id && s.raised);

  return (
    <div ref={rootRef} className={cx(s.search, ready && s.ready)}>
      <div className={s.bar} role="search" aria-label="Find a room">
        <button
          type="button"
          className={cx(fieldClass('dest'), s.wide)}
          aria-haspopup="dialog"
          aria-expanded={open === 'property'}
          onClick={() => {
            setActiveField('dest');
            setOpen(open === 'property' ? null : 'property');
          }}
        >
          <PinIcon size={16} />
          <span className={s.text}>
            <span className={s.label}>{selectedProperty.name}</span>
            <span className={s.sub}>{selectedProperty.area} · Bhubaneswar</span>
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

        <button type="button" className={s.send} aria-label={`Book ${selectedProperty.name}`} onClick={goToBooking}>
          <SendIcon size={18} />
          <span className={s.sendText}>Book {selectedProperty.short}</span>
        </button>
      </div>

      {open === 'property' && (
        <div className={cx(s.anchor, s.propertyAnchor)} role="dialog" aria-label="Choose a hotel">
          <div className={s.propertyPanel}>
            <p className={s.propertyHeading}>Choose your hotel</p>
            {PROPERTIES.map((property) => {
              const selected = property.slug === selectedProperty.slug;
              return (
                <button
                  key={property.slug}
                  type="button"
                  className={cx(s.propertyChoice, selected && s.propertyChoiceSelected)}
                  aria-pressed={selected}
                  onClick={() => {
                    booking.setProperty(property.slug);
                    setOpen(null);
                  }}
                >
                  <PinIcon size={17} />
                  <span className={s.propertyText}>
                    <strong>{property.name}</strong>
                    <small>{property.area} · {property.line2}</small>
                  </span>
                  {selected && <span className={s.selectedMark} aria-label="Selected">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}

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
