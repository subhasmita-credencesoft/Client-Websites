'use client';

import { useEffect, useState } from 'react';
import { addDaysKey, todayKey } from '@domain/common/dates';
import { formatINR } from '@domain/common/money';
import { buildBookOneEngineUrl, resolveRoomTaxPercentage } from '@domain/booking/rules';
import type { Room } from '@domain/ports/availability.port';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import { MAX_ADULTS, MAX_ROOMS, useBooking } from '@features/booking/application/BookingContext';
import { cx } from '@shared/lib/cx';
import { ArrowRightIcon, MinusIcon, PhoneIcon, PlusIcon } from '@shared/ui/Icons/Icons';
import s from './BookingCard.module.scss';

interface Props {
  room: Room;
}

export function BookingCard({ room }: Props) {
  const { hotel } = useAppPorts();
  const b = useBooking();
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const [selectedPlanCode, setSelectedPlanCode] = useState<string>(room.ratePlans[0]?.code ?? '');

  useEffect(() => {
    setMinDate(todayKey());
  }, []);

  useEffect(() => {
    if (!room.ratePlans.some((p) => p.code === selectedPlanCode)) {
      setSelectedPlanCode(room.ratePlans[0]?.code ?? '');
    }
  }, [room.ratePlans, selectedPlanCode]);

  const activePlan = room.ratePlans.find((p) => p.code === selectedPlanCode) ?? room.ratePlans[0] ?? null;
  const effectiveNightlyRate = activePlan && activePlan.amount > 0 ? activePlan.amount : room.price;
  const bookingEngineUrl = buildBookOneEngineUrl(b.availability?.bookingEngineUrl || hotel.bookingEngineUrl, {
    checkIn: b.effectiveIn,
    checkOut: b.effectiveOut,
    adults: b.adults,
    children: b.children,
    rooms: b.roomsCount,
    roomId: room.id,
    planCode: activePlan?.code,
  });

  const isStatusOpen = room.status.toLowerCase() === 'open';
  const hasEnoughRooms = room.noOfAvailable >= b.roomsCount;
  const meetsMinStay = b.nights >= room.minimumLengthOfStay && b.nights <= room.maximumLengthOfStay;
  const isBookable = isStatusOpen && hasEnoughRooms && meetsMinStay;

  const subtotal = effectiveNightlyRate === null ? null : effectiveNightlyRate * b.nights * b.roomsCount;
  const taxInfo = effectiveNightlyRate === null ? null : resolveRoomTaxPercentage(effectiveNightlyRate, b.taxDetails);
  const taxAmount = subtotal !== null && taxInfo && taxInfo.percentage > 0 ? Math.round((subtotal * taxInfo.percentage) / 100) : 0;
  const grandTotal = subtotal !== null ? subtotal + taxAmount : null;

  const onDates = (nextIn: string, nextOut: string) => {
    b.setDates(nextIn, nextOut);
  };

  const maxAllowedRooms = Math.min(MAX_ROOMS, Math.max(1, room.noOfRooms));
  const maxAllowedGuests = Math.min(MAX_ADULTS, Math.max(room.maximumOccupancy * b.roomsCount, 1));

  return (
    <div className={s.card}>
      <div className={s.priceRow}>
        <p className={s.price}>
          {effectiveNightlyRate === null ? (
            'Rate on request'
          ) : (
            <>
              {formatINR(effectiveNightlyRate)}
              <small>/night</small>
            </>
          )}
        </p>
        <span className={cx(s.availPill, !isBookable && s.availWarn)}>
          {b.isRefreshing
            ? 'Checking…'
            : !isStatusOpen
              ? room.status
              : hasEnoughRooms
                ? `${room.noOfAvailable} room${room.noOfAvailable === 1 ? '' : 's'} left`
                : `Only ${room.noOfAvailable} left`}
        </span>
      </div>

      {room.ratePlans.length > 0 && (
        <div className={s.planBox}>
          <span className={s.planLabel}>Rate plan</span>
          {room.ratePlans.length === 1 ? (
            <div className={s.planStatic}>
              <strong>{activePlan?.name}</strong>
              {activePlan?.code && <small>{activePlan.code}</small>}
            </div>
          ) : (
            <select
              className={s.planSelect}
              value={activePlan?.code ?? ''}
              onChange={(e) => setSelectedPlanCode(e.target.value)}
              aria-label="Select rate plan"
            >
              {room.ratePlans.map((plan) => (
                <option key={plan.code} value={plan.code}>
                  {plan.name} — {formatINR(plan.amount)}/night
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      <div className={s.dates}>
        <label className={s.cell}>
          <span>Check In</span>
          <input
            type="date"
            value={b.effectiveIn}
            min={minDate}
            onChange={(e) => {
              const value = e.target.value;
              if (!value) return;
              onDates(value, b.effectiveOut > value ? b.effectiveOut : addDaysKey(value, 1));
            }}
          />
        </label>
        <label className={s.cell}>
          <span>Check Out</span>
          <input
            type="date"
            value={b.effectiveOut}
            min={addDaysKey(b.effectiveIn, 1)}
            onChange={(e) => e.target.value && onDates(b.effectiveIn, e.target.value)}
          />
        </label>
      </div>

      <div className={s.guests}>
        <span>Rooms</span>
        <div className={s.stepper}>
          <button
            type="button"
            onClick={() => b.setRoomsCount(b.roomsCount - 1)}
            disabled={b.roomsCount <= 1}
            aria-label="Fewer rooms"
          >
            <MinusIcon size={14} />
          </button>
          <strong aria-live="polite">{b.roomsCount}</strong>
          <button
            type="button"
            onClick={() => b.setRoomsCount(b.roomsCount + 1)}
            disabled={b.roomsCount >= maxAllowedRooms}
            aria-label="More rooms"
          >
            <PlusIcon size={14} />
          </button>
        </div>
      </div>

      <div className={s.guests}>
        <span>Guests (max {maxAllowedGuests})</span>
        <div className={s.stepper}>
          <button
            type="button"
            onClick={() => b.setAdults(b.adults - 1)}
            disabled={b.adults <= 1}
            aria-label="Fewer guests"
          >
            <MinusIcon size={14} />
          </button>
          <strong aria-live="polite">{b.guests}</strong>
          <button
            type="button"
            onClick={() => b.setAdults(b.adults + 1)}
            disabled={b.guests >= maxAllowedGuests}
            aria-label="More guests"
          >
            <PlusIcon size={14} />
          </button>
        </div>
      </div>

      {subtotal !== null && effectiveNightlyRate !== null ? (
        <div className={s.breakdown}>
          <p className={s.total}>
            <span>
              {formatINR(effectiveNightlyRate)} × {b.nights} night{b.nights === 1 ? '' : 's'} × {b.roomsCount} room
              {b.roomsCount === 1 ? '' : 's'}
            </span>
            <strong>{formatINR(subtotal)}</strong>
          </p>
          {taxInfo && taxInfo.percentage > 0 && (
            <p className={s.total}>
              <span>
                {taxInfo.name} ({taxInfo.percentage}%)
              </span>
              <strong>{formatINR(taxAmount)}</strong>
            </p>
          )}
          {grandTotal !== null && (
            <p className={cx(s.total, s.grandTotal)}>
              <span>Estimated total</span>
              <strong>{formatINR(grandTotal)}</strong>
            </p>
          )}
        </div>
      ) : (
        <p className={s.total}>
          <span>
            {b.nights} night{b.nights === 1 ? '' : 's'} · {b.roomsCount} room{b.roomsCount === 1 ? '' : 's'}
          </span>
          <strong>Ask for today’s rate</strong>
        </p>
      )}

      {!meetsMinStay && (
        <p className={s.warning}>Minimum stay for this plan is {room.minimumLengthOfStay} night(s).</p>
      )}

      <a className={s.book} href={bookingEngineUrl} target="_blank" rel="noopener noreferrer">
        {isBookable ? 'Book Now' : 'Check Live Dates on BookOne'} <ArrowRightIcon size={16} />
      </a>

      <p className={s.note}>
        Redirects to our official BookOne booking engine for instant reservation, or call{' '}
        <a href={hotel.phoneHref}>
          <PhoneIcon size={12} /> {hotel.phone}
        </a>
        .
      </p>
    </div>
  );
}
