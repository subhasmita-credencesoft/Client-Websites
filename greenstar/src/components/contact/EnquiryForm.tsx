'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { bookingEngineLink, PROPERTIES, SITE, whatsappLink } from '@/data/site';
import { addDaysKey, todayKey } from '@/lib/dates';
import { guestSplit, useBooking } from '@/context/BookingContext';
import { ChatIcon, CheckIcon } from '@/components/ui/Icons';
import { cx } from '@/lib/utils';
import s from './EnquiryForm.module.scss';

interface FormState {
  name: string;
  checkIn: string;
  checkOut: string;
  hotel: string;
  guests: string;
  message: string;
}

const INITIAL: FormState = { name: '', checkIn: '', checkOut: '', hotel: PROPERTIES[0].name, guests: '2', message: '' };

/** Prepare a draft only. The visitor sends it from WhatsApp or their mail app. */
export function EnquiryForm() {
  const booking = useBooking();
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL,
    hotel: PROPERTIES.find((property) => property.slug === booking.propertySlug)?.name ?? PROPERTIES[0].name,
  }));
  const [sent, setSent] = useState(false);
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];

  useEffect(() => {
    setForm((current) => current.hotel === selectedProperty.name ? current : { ...current, hotel: selectedProperty.name });
  }, [selectedProperty.name]);

  const premium = selectedProperty.slug === PROPERTIES[1].slug;
  const today = booking.ready ? todayKey() : '';
  const start = form.checkIn || booking.effectiveIn;
  const earliestOut = start ? addDaysKey(start, 1) : '';
  const datesValid = (!form.checkIn || form.checkIn >= today) && (!form.checkOut || form.checkOut >= earliestOut);
  const guests = Number(form.guests);
  const split = guestSplit(guests, booking.children);
  const premiumUrl = bookingEngineLink(booking.ready ? {
    fromDate: start,
    toDate: form.checkOut || (booking.effectiveOut > start ? booking.effectiveOut : earliestOut),
    noOfRooms: booking.roomCount, noOfPersons: guests, noOfAdults: split.adults, noOfChildren: split.children,
  } : undefined, selectedProperty.slug);

  const update =
    (key: keyof FormState) =>
    (event: { target: { value: string } }) => {
      setForm((f) => ({ ...f, [key]: event.target.value }));
      setSent(false);
    };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const property = PROPERTIES.find((item) => item.name === form.hotel) ?? PROPERTIES[0];
    if (!datesValid) return;
    const lines = [
      `Hello ${property.name}, this is ${form.name || 'a guest'}.`,
      `Hotel: ${form.hotel}`,
      form.checkIn && `Check-in: ${form.checkIn}`,
      form.checkOut && `Check-out: ${form.checkOut}`,
      `Guests: ${form.guests}`,
      form.message && `\n${form.message}`,
    ].filter(Boolean);
    const body = lines.join('\n');
    if (premium) {
      window.location.href = 'mailto:' + property.email + '?subject=Stay%20enquiry&body=' + encodeURIComponent(body);
    } else {
      window.open(whatsappLink(body), '_blank', 'noopener,noreferrer');
    }
    setSent(true);
  };

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <h2 className={s.title}>Send an enquiry</h2>

      <label className={s.field}>
        <span>Your name</span>
        <input type="text" value={form.name} onChange={update('name')} required autoComplete="name" />
      </label>

      <label className={s.field}>
        <span>Hotel</span>
        <select value={form.hotel} onChange={(event) => {
          update('hotel')(event);
          const property = PROPERTIES.find((item) => item.name === event.target.value);
          if (property) booking.setProperty(property.slug);
        }}>
          {PROPERTIES.map((p) => (
            <option key={p.slug} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
      </label>

      <div className={s.two}>
        <label className={s.field}>
          <span>Check in</span>
          <input type="date" min={today || undefined} value={form.checkIn} onChange={update('checkIn')} />
        </label>
        <label className={s.field}>
          <span>Check out</span>
          <input type="date" value={form.checkOut} min={earliestOut || undefined} onChange={update('checkOut')} />
        </label>
      </div>

      <label className={s.field}>
        <span>Guests</span>
        <select value={form.guests} onChange={update('guests')}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <label className={s.field}>
        <span>Message</span>
        <textarea rows={4} value={form.message} onChange={update('message')} placeholder="Special requests, number of rooms…" />
      </label>

      {!datesValid && <p role="alert">Choose today or later for check-in and a later date for check-out.</p>}
      <button type="submit" className={cx(s.submit, sent && s.done)}>
        {sent ? (
          <>{premium ? 'Email draft prepared' : 'WhatsApp draft prepared'} <CheckIcon size={16} /></>
        ) : (
          <>
            {premium ? <>Email Premium reception</> : <><ChatIcon size={16} /> Send via WhatsApp</>}
          </>
        )}
      </button>
      {premium && (
        <div>
          <p>Send the draft in your email app or write to {selectedProperty.email}.</p>
          {datesValid && <a className={s.online} href={premiumUrl} target="_blank" rel="noopener noreferrer">Book Premium online</a>}
        </div>
      )}
    </form>
  );
}
