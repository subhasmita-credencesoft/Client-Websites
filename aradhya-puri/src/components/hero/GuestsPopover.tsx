'use client';

import { MAX_ADULTS, MAX_CHILDREN, useBooking } from '@/context/BookingContext';
import { MinusIcon, PlusIcon } from '@/components/ui/Icons';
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

/** Adults / children counters shown under the search bar. */
export function GuestsPopover({ onDone }: { onDone: () => void }) {
  const { adults, rooms, setRooms, children, setAdults, setChildren } = useBooking();
  return (
    <div className={s.card} role="dialog" aria-label="Choose guests">
      <Stepper label="Adults" hint="13+ years" value={adults} min={rooms} max={MAX_ADULTS} onChange={setAdults} />
      <Stepper label="Children" hint="2–12 years" value={children} min={0} max={MAX_CHILDREN} onChange={setChildren} />
      <Stepper label="Rooms" hint="One adult per room" value={rooms} min={1} max={adults} onChange={setRooms} />
      <button type="button" className={s.done} onClick={onDone}>Done</button>
    </div>
  );
}
