'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import { useBooking } from '@/context/BookingContext';
import { useClickOutside } from '@/hooks/useClickOutside';
import { addDaysKey, fmtShort, todayKey } from '@/lib/dates';
import { cx } from '@/lib/utils';
import { PROPERTIES } from '@/data/site';
import { CalendarIcon, PeopleIcon, PinIcon, SendIcon } from '@/components/ui/Icons';
import { Calendar } from './Calendar';
import { GuestsPopover } from './GuestsPopover';
import s from './SearchBar.module.scss';

type FieldId = 'dest' | 'in' | 'out' | 'guests' | 'child';
type PopoverId = 'property' | 'calendar' | 'guests' | null;

export function SearchBar({ ready }: { ready: boolean }) {
  const booking = useBooking();
  const { effectiveIn: checkIn, effectiveOut: checkOut, setDates } = booking;
  const [open, setOpen] = useState<PopoverId>(null);
  const [activeField, setActiveField] = useState<FieldId>('in');
  const mobileDialog = useRef<HTMLDialogElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];

  const close = useCallback(() => setOpen(null), []);
  useClickOutside(rootRef, close, open !== null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const trigger = rootRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
      close();
      trigger?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [close, open]);

  const pickDate = (key: string) => {
    if (activeField === 'in' || key <= checkIn) {
      setDates(key, null);
      setActiveField('out');
      return;
    }
    setDates(checkIn, key);
    setActiveField('guests');
    setOpen('guests'); // visitors popover opens automatically after check-out
  };

  const guestLabel = `${booking.adults} ${booking.adults === 1 ? 'adult' : 'adults'} · ${booking.children} ${booking.children === 1 ? 'child' : 'children'}`;

  const goToBooking = () => {
    setOpen(null);
    mobileDialog.current?.close();
    const url = booking.bookUrl;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const fieldClass = (id: FieldId) => cx(s.field, activeField === id && s.raised);

  return (
    <>
      <div className={s.mobileBar} role="search" aria-label="Find a room">
        <button type="button" className={s.mobileTrigger} aria-haspopup="dialog"
          onClick={() => mobileDialog.current?.showModal()}>
          <CalendarIcon size={18} />
          <span>
            <strong>{booking.ready ? `${fmtShort(checkIn)} - ${fmtShort(checkOut)}` : 'Select dates'}</strong>
            <small>{guestLabel}</small>
          </span>
        </button>
        <button type="button" className={s.mobileBook} aria-label={`Book ${selectedProperty.name}`} onClick={goToBooking}>
          Book now
        </button>
      </div>
      <dialog ref={mobileDialog} className={s.mobileDialog} aria-labelledby="mobile-stay">
        <div className={s.mobileHeading}>
          <strong id="mobile-stay">Dates and guests</strong>
          <button type="button" onClick={() => mobileDialog.current?.close()} aria-label="Close">&times;</button>
        </div>
        <label>Hotel
          <select value={booking.propertySlug} onChange={e => booking.setProperty(e.target.value)}>
            {PROPERTIES.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </select>
        </label>
        <div className={s.mobileDates}>
          <label>Check in
            <input type="date" min={booking.ready ? todayKey() : undefined} value={checkIn}
              onChange={e => { if (e.target.value) setDates(e.target.value, checkOut); }} />
          </label>
          <label>Check out
            <input type="date" min={checkIn ? addDaysKey(checkIn, 1) : undefined} value={checkOut}
              onChange={e => { if (e.target.value > checkIn) setDates(checkIn, e.target.value); }} />
          </label>
        </div>
        <GuestsPopover embedded />
        <button type="button" className={s.send} onClick={goToBooking}>Book now</button>
      </dialog>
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
            aria-expanded={open === 'calendar' && activeField === 'in'}
            onClick={() => {
              setActiveField('in');
              setOpen('calendar');
            }}
          >
            <CalendarIcon size={16} />
            <span className={s.text}>
              <span className={s.label}>Check in</span>
              <span className={s.sub}>{ready && booking.ready ? fmtShort(checkIn) : 'Today'}</span>
            </span>
          </button>

          <button
            type="button"
            className={fieldClass('out')}
            aria-haspopup="dialog"
            aria-expanded={open === 'calendar' && activeField === 'out'}
            onClick={() => {
              setActiveField('out');
              setOpen('calendar');
            }}
          >
            <CalendarIcon size={16} />
            <span className={s.text}>
              <span className={s.label}>Check out</span>
              <span className={s.sub}>{ready && booking.ready ? fmtShort(checkOut) : 'Tomorrow'}</span>
            </span>
          </button>

          <button
            type="button"
            className={fieldClass('guests')}
            aria-haspopup="dialog"
            aria-expanded={open === 'guests' && activeField === 'guests'}
            onClick={() => {
              setActiveField('guests');
              setOpen(open === 'guests' && activeField === 'guests' ? null : 'guests');
            }}
          >
            <PeopleIcon size={16} />
            <span className={s.text}>
              <span className={s.label}>Guests</span>
              <span className={s.sub}>{booking.adults} {booking.adults === 1 ? 'adult' : 'adults'}</span>
            </span>
          </button>

          <button
            type="button"
            className={fieldClass('child')}
            aria-haspopup="dialog"
            aria-expanded={open === 'guests' && activeField === 'child'}
            onClick={() => {
              setActiveField('child');
              setOpen(open === 'guests' && activeField === 'child' ? null : 'guests');
            }}
          >
            <PeopleIcon size={16} />
            <span className={s.text}>
              <span className={s.label}>Child</span>
              <span className={s.sub}>{booking.children} {booking.children === 1 ? 'child' : 'children'}</span>
            </span>
          </button>

          <button type="button" className={s.send} aria-label={`Book ${selectedProperty.name}`} onClick={goToBooking}>
            <SendIcon size={18} />
            <span className={s.sendText}>Book now</span>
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
            <Calendar choosingEnd={activeField === 'out'} checkIn={checkIn} checkOut={checkOut} onPick={pickDate} />
          </div>
        )}

        {open === 'guests' && (
          <div className={cx(s.anchor, activeField === 'child' ? s.anchorChild : s.anchorGuests)}>
            <GuestsPopover mode={activeField === 'child' ? 'children' : 'adults'} />
          </div>
        )}
      </div>
    </>
  );
}
