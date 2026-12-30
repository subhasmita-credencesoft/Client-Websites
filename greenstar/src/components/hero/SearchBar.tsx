'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useBooking } from '@/context/BookingContext';
import { fmtShort } from '@/lib/dates';
import { cx } from '@/lib/utils';
import { PROPERTIES } from '@/data/site';
import { CalendarIcon, CloseIcon, PeopleIcon, PinIcon, SendIcon } from '@/components/ui/Icons';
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
  const [promptProperty, setPromptProperty] = useState(false);
  const [compactPopover, setCompactPopover] = useState(false);
  const [mobileLayout, setMobileLayout] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const hasProperty = booking.isPropertyScoped;

  const close = useCallback(() => {
    setOpen(null);
    setPromptProperty(false);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 1000px), (max-height: 740px)');
    const mobileQuery = window.matchMedia('(max-width: 640px)');
    const sync = () => {
      setCompactPopover(query.matches);
      setMobileLayout(mobileQuery.matches);
    };
    sync();
    query.addEventListener('change', sync);
    mobileQuery.addEventListener('change', sync);
    return () => {
      query.removeEventListener('change', sync);
      mobileQuery.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || portalRef.current?.contains(target)) return;
      close();
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [close, open]);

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

  useEffect(() => {
    if (!open || !compactPopover) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open, compactPopover]);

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

  const goToBooking = () => {
    if (!hasProperty) {
      setPromptProperty(true);
      setActiveField('dest');
      setOpen('property');
      return;
    }
    close();
    const url = booking.bookUrl;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const fieldClass = (id: FieldId) => cx(s.field, open !== null && activeField === id && s.raised);

  const popoverTitle =
    open === 'property' ? (promptProperty ? 'Select your property to book' : 'Select your property')
      : open === 'calendar' ? (activeField === 'out' ? 'Check-out date' : 'Check-in date')
        : mobileLayout ? 'Guests & children'
          : activeField === 'child' ? 'Children' : 'Guests';

  const guestSummary = mobileLayout
    ? `${booking.adults} ${booking.adults === 1 ? 'adult' : 'adults'} · ${booking.children} child`
    : `${booking.adults} ${booking.adults === 1 ? 'adult' : 'adults'}`;

  const popoverBody = open === 'property' ? (
    <div className={s.propertyPanel} role="dialog" aria-label="Choose a hotel">
      <p className={s.propertyHeading}>
        {promptProperty ? 'Please select your property first' : 'Choose your hotel'}
      </p>
      {PROPERTIES.map((property) => {
        const selected = hasProperty && property.slug === selectedProperty.slug;
        return (
          <button
            key={property.slug}
            type="button"
            className={cx(s.propertyChoice, selected && s.propertyChoiceSelected)}
            aria-pressed={selected}
            onClick={() => {
              booking.setProperty(property.slug);
              close();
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
  ) : open === 'calendar' ? (
    <Calendar choosingEnd={activeField === 'out'} checkIn={checkIn} checkOut={checkOut} onPick={pickDate} />
  ) : open === 'guests' ? (
    <GuestsPopover mode={mobileLayout ? 'all' : activeField === 'child' ? 'children' : 'adults'} />
  ) : null;

  return (
    <div ref={rootRef} className={cx(s.search, ready && s.ready)}>
      <div className={s.bar} role="search" aria-label="Find a room">
        <button
          type="button"
          className={cx(fieldClass('dest'), s.wide)}
          aria-haspopup="dialog"
          aria-expanded={open === 'property'}
          onClick={() => {
            setPromptProperty(false);
            setActiveField('dest');
            setOpen(open === 'property' ? null : 'property');
          }}
        >
          <PinIcon size={16} />
          <span className={s.text}>
            <span className={s.label}>{hasProperty ? selectedProperty.name : 'Select your property'}</span>
            <span className={s.sub}>{hasProperty ? `${selectedProperty.area} · Bhubaneswar` : 'Airport Road or SUM Hospital'}</span>
          </span>
        </button>

        <button
          type="button"
          className={fieldClass('in')}
          aria-haspopup="dialog"
          aria-expanded={open === 'calendar' && activeField === 'in'}
          onClick={() => {
            setActiveField('in');
            setOpen(open === 'calendar' && activeField === 'in' ? null : 'calendar');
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
            setOpen(open === 'calendar' && activeField === 'out' ? null : 'calendar');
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
            <span className={s.sub}>{guestSummary}</span>
          </span>
        </button>

        <button
          type="button"
          className={cx(fieldClass('child'), s.childField)}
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

        <button
          type="button"
          className={s.send}
          aria-label={hasProperty ? `Book ${selectedProperty.name}` : 'Select a property and book'}
          onClick={goToBooking}
        >
          <SendIcon size={18} />
          <span className={s.sendText}>Book now</span>
        </button>
      </div>

      {popoverBody && !compactPopover && (
        <div
          className={cx(
            s.anchor,
            open === 'property' && s.propertyAnchor,
            open === 'guests' && (activeField === 'child' ? s.anchorChild : s.anchorGuests),
          )}
        >
          {popoverBody}
        </div>
      )}

      {popoverBody && compactPopover && typeof document !== 'undefined' && createPortal(
        <div ref={portalRef} className={s.modalBackdrop} onClick={close}>
          <div className={s.modalSheet} onClick={(event) => event.stopPropagation()}>
            <div className={s.modalHead}>
              <strong>{popoverTitle}</strong>
              <button type="button" className={s.modalClose} onClick={close} aria-label="Close">
                <CloseIcon size={18} />
              </button>
            </div>
            {popoverBody}
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
