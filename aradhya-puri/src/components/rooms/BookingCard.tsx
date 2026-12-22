'use client';

import { BookNow } from '@/components/ui/BookNow';
import { useBooking } from '@/context/BookingContext';
import { InventoryStatus } from '@/context/AvailabilityContext';
import type { Room } from '@/data/rooms';
import { formatINR } from '@/lib/utils';
import { fmtLong } from '@/lib/dates';
import { StayFields } from './StayFields';
import s from './BookingCard.module.scss';

export function BookingCard({ room }: { room: Room }) {
  const { nights, rooms } = useBooking();
  const lowestNightly = room.plans[0]
    ? Math.min(...room.plans[0].breakdown.map((day) => day.base))
    : null;
  return (
    <div className={s.card} data-booking-card>
      <div className={s.header}>
        <h2 className={s.price}>
          {lowestNightly !== null ? (
            <>
              From {formatINR(lowestNightly)}
              <small>/night</small>
            </>
          ) : (
            'Rates & availability'
          )}
        </h2>
      </div>
      <StayFields />
      <InventoryStatus />
      <p aria-live="polite"><strong>{room.status}</strong></p>
      {room.plans.map(plan => (
        <article className={s.plan} key={plan.code}>
          <h3>{plan.name}</h3>
          {plan.description && <p>{plan.description}</p>}
          {plan.services.map(service => (
            <p key={service.name}>{service.name}{service.description && ' — ' + service.description}</p>
          ))}
          <div className={s.total}>
            <span>{rooms} room{rooms > 1 && 's'} · {nights} night{nights > 1 && 's'}</span>
            <strong>{formatINR(plan.total)}</strong>
          </div>
          <details>
            <summary>Nightly rates per room</summary>
            {plan.breakdown.map(day => (
              <p key={day.date}>
                {fmtLong(day.date)} · {formatINR(day.base)}
                {!!day.included && <small> · Base occupancy {day.included}</small>}
                {!!day.extraAdult && <small> · Extra adult {formatINR(day.extraAdult)}</small>}
                {!!day.extraChild && <small> · Extra child {formatINR(day.extraChild)}</small>}
              </p>
            ))}
          </details>
        </article>
      ))}
      {!!room.plans.length && (
        <>
          <BookNow className={s.book} />
          <p className={s.note}>Base rates before taxes and extra guest charges. Select the room and plan on BookOne to confirm the final price.</p>
        </>
      )}
    </div>
  );
}
