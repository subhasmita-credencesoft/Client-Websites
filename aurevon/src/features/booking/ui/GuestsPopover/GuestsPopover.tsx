'use client';

import { MAX_ADULTS, MAX_CHILDREN, MAX_ROOMS, useBooking } from '@features/booking/application/BookingContext';
import { MinusIcon, PlusIcon } from '@shared/ui/Icons/Icons';
import s from './GuestsPopover.module.scss';

interface StepperProps {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}

export function Stepper({ label, hint, value, min, max, onChange }: StepperProps) {
  return (
    <div className={s.row}>
      <div>
        <p className={s.label}>{label}</p>
        <p className={s.hint}>{hint}</p>
      </div>
      <div className={s.stepper}>
        <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Fewer ${label}`}>
          <MinusIcon size={14} />
        </button>
        <span aria-live="polite">{value}</span>
        <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`More ${label}`}>
          <PlusIcon size={14} />
        </button>
      </div>
    </div>
  );
}

export function GuestsPopover() {
  const { roomsCount, adults, children, setRoomsCount, setAdults, setChildren } = useBooking();
  return (
    <div className={s.card} role="dialog" aria-label="Choose rooms and guests">
      <Stepper label="Rooms" hint="Rooms needed" value={roomsCount} min={1} max={MAX_ROOMS} onChange={setRoomsCount} />
      <Stepper label="Adults" hint="13+ years" value={adults} min={1} max={MAX_ADULTS} onChange={setAdults} />
      <Stepper label="Children" hint="2–12 years" value={children} min={0} max={MAX_CHILDREN} onChange={setChildren} />
    </div>
  );
}
