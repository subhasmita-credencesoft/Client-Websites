'use client';

import { useEffect, useState, type FormEvent } from 'react';
import type { EnquiryPayload } from '@domain/booking/entities';
import { todayKey } from '@domain/common/dates';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import { cx } from '@shared/lib/cx';
import { ChatIcon, CheckIcon } from '@shared/ui/Icons/Icons';
import s from './EnquiryForm.module.scss';

const INITIAL: EnquiryPayload = { name: '', checkIn: '', checkOut: '', guests: '2', message: '' };

export function EnquiryForm() {
  const { hotel, messaging } = useAppPorts();
  const [form, setForm] = useState<EnquiryPayload>(INITIAL);
  const [sent, setSent] = useState(false);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  useEffect(() => {
    setMinDate(todayKey());
  }, []);

  const update =
    (key: keyof EnquiryPayload) =>
    (event: { target: { value: string } }) => {
      setForm((f) => ({ ...f, [key]: event.target.value }));
      setSent(false);
    };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const text = messaging.formatContactEnquiry(hotel.name, form);
    window.open(messaging.buildLink(text), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <h2 className={s.title}>Send an enquiry</h2>

      <label className={s.field}>
        <span>Your name</span>
        <input type="text" value={form.name} onChange={update('name')} required autoComplete="name" />
      </label>

      <div className={s.two}>
        <label className={s.field}>
          <span>Check in</span>
          <input type="date" value={form.checkIn} min={minDate} onChange={update('checkIn')} />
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
        <textarea rows={4} value={form.message} onChange={update('message')} placeholder="Room type, special requests…" />
      </label>

      <button type="submit" className={cx(s.submit, sent && s.done)}>
        {sent ? (
          <>
            Opened WhatsApp <CheckIcon size={16} />
          </>
        ) : (
          <>
            <ChatIcon size={16} /> Send via WhatsApp
          </>
        )}
      </button>
    </form>
  );
}
