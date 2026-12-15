'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { bookingEngineLink, PROPERTIES, SITE, whatsappLink } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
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

/** No backend: the enquiry is composed into a WhatsApp message to the front desk. */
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

  const update =
    (key: keyof FormState) =>
    (event: { target: { value: string } }) => {
      setForm((f) => ({ ...f, [key]: event.target.value }));
      setSent(false);
    };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const property = PROPERTIES.find((item) => item.name === form.hotel) ?? PROPERTIES[0];
    if (property.slug === PROPERTIES[1].slug) {
      const bookingUrl = bookingEngineLink({
        fromDate: form.checkIn || booking.effectiveIn,
        toDate: form.checkOut || booking.effectiveOut,
        noOfRooms: booking.roomCount,
        noOfPersons: Number(form.guests) || booking.guests,
      }, property.slug);
      window.open(bookingUrl, '_blank', 'noopener,noreferrer');
      setSent(true);
      return;
    }
    const lines = [
      `Hello ${SITE.name}, this is ${form.name || 'a guest'}.`,
      `Hotel: ${form.hotel}`,
      form.checkIn && `Check-in: ${form.checkIn}`,
      form.checkOut && `Check-out: ${form.checkOut}`,
      `Guests: ${form.guests}`,
      form.message && `\n${form.message}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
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
              {p.name} ({p.short})
            </option>
          ))}
        </select>
      </label>

      <div className={s.two}>
        <label className={s.field}>
          <span>Check in</span>
          <input type="date" value={form.checkIn} onChange={update('checkIn')} />
        </label>
        <label className={s.field}>
          <span>Check out</span>
          <input type="date" value={form.checkOut} min={form.checkIn || undefined} onChange={update('checkOut')} />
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

      <button type="submit" className={cx(s.submit, sent && s.done)}>
        {sent ? (
          <>{form.hotel === PROPERTIES[1].name ? 'Opened Premium booking' : 'Opened WhatsApp'} <CheckIcon size={16} /></>
        ) : (
          <>
            {form.hotel === PROPERTIES[1].name ? <><ChatIcon size={16} /> Book Premium online</> : <><ChatIcon size={16} /> Send via WhatsApp</>}
          </>
        )}
      </button>
    </form>
  );
}
