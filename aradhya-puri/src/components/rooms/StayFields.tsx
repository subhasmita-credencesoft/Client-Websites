'use client';

import { MAX_ADULTS, MAX_CHILDREN, useBooking } from '@/context/BookingContext';
import { addDaysKey } from '@/lib/dates';
import s from './BookingCard.module.scss';

export function StayFields() {
  const b = useBooking();
  const counts = [
    { label: 'Adults', value: b.adults, min: b.rooms, max: MAX_ADULTS, set: b.setAdults },
    { label: 'Children', value: b.children, min: 0, max: MAX_CHILDREN, set: b.setChildren },
    { label: 'Rooms', value: b.rooms, min: 1, max: b.adults, set: b.setRooms },
  ];
  return (
    <div className={s.fields}>
      <label className={s.cell}>
        <span>Check In</span>
        <input type="date" value={b.effectiveIn} min={b.today} onChange={e => {
          const day = e.target.value;
          if (day && day >= b.today) b.setDates(day, b.effectiveOut > day ? b.effectiveOut : addDaysKey(day, 1));
        }} />
      </label>
      <label className={s.cell}>
        <span>Check Out</span>
        <input type="date" value={b.effectiveOut} min={b.effectiveIn ? addDaysKey(b.effectiveIn, 1) : undefined}
          onChange={e => e.target.value > b.effectiveIn && b.setDates(b.effectiveIn, e.target.value)} />
      </label>
      {counts.map(({ label, value, min, max, set }) => (
        <label className={s.cell} key={label}>
          <span>{label}</span>
          <select value={value} onChange={e => set(Number(e.target.value))}>
            {Array.from({ length: max - min + 1 }, (_, i) => <option key={i}>{min + i}</option>)}
          </select>
        </label>
      ))}
    </div>
  );
}
