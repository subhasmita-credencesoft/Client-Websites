'use client';

import Link from 'next/link';
import { addDaysKey, fmtShort, todayKey } from '@domain/common/dates';
import { MAX_ADULTS, MAX_ROOMS, useBooking } from '@features/booking';
import { cx } from '@shared/lib/cx';
import { MinusIcon, PlusIcon } from '@shared/ui/Icons/Icons';
import { RoomCard } from '../RoomCard/RoomCard';
import { RoomCtaCard } from '../RoomCtaCard/RoomCtaCard';
import s from './RoomsSection.module.scss';

interface Props {
  title?: string;
  pullUp?: boolean;
  showAll?: boolean;
  id?: string;
}

export function RoomsSection({ title = 'Recommended Rooms to Stay', pullUp = false, showAll = false, id = 'rooms' }: Props) {
  const {
    rooms,
    availabilityStatus,
    isRefreshing,
    availabilityError,
    effectiveIn,
    effectiveOut,
    nights,
    roomsCount,
    adults,
    guests,
    setDates,
    setRoomsCount,
    setAdults,
    refreshAvailability,
  } = useBooking();

  const minDate = todayKey();

  return (
    <section id={id} className={cx(s.section, pullUp && s.pull)}>
      <div className={s.head}>
        <div>
          <h2 className={s.title}>{title}</h2>
          <p className={s.statusLine} aria-live="polite">
            {availabilityStatus === 'loading'
              ? 'Checking live room availability and rates…'
              : availabilityStatus === 'error'
                ? 'Live rate check temporarily unavailable.'
                : `${rooms.length} room categor${rooms.length === 1 ? 'y' : 'ies'} for ${fmtShort(effectiveIn)} – ${fmtShort(effectiveOut)} (${nights} night${nights === 1 ? '' : 's'}) · ${roomsCount} room${roomsCount === 1 ? '' : 's'} · ${guests} guest${guests === 1 ? '' : 's'}${isRefreshing ? ' · Updating…' : ''}`}
          </p>
        </div>

        {showAll && (
          <Link href="/rooms" className={s.all}>
            See All
          </Link>
        )}
      </div>

      <div className={s.controls} role="region" aria-label="Availability parameters">
        <label className={s.control}>
          <span>Check in</span>
          <input
            type="date"
            value={effectiveIn}
            min={minDate}
            onChange={(e) => {
              const val = e.target.value;
              if (!val) return;
              setDates(val, effectiveOut > val ? effectiveOut : addDaysKey(val, 1));
            }}
          />
        </label>

        <label className={s.control}>
          <span>Check out</span>
          <input
            type="date"
            value={effectiveOut}
            min={addDaysKey(effectiveIn, 1)}
            onChange={(e) => e.target.value && setDates(effectiveIn, e.target.value)}
          />
        </label>

        <div className={s.controlStepper}>
          <span>Rooms</span>
          <div className={s.stepperBtns}>
            <button type="button" onClick={() => setRoomsCount(roomsCount - 1)} disabled={roomsCount <= 1} aria-label="Fewer rooms">
              <MinusIcon size={13} />
            </button>
            <strong>{roomsCount}</strong>
            <button type="button" onClick={() => setRoomsCount(roomsCount + 1)} disabled={roomsCount >= MAX_ROOMS} aria-label="More rooms">
              <PlusIcon size={13} />
            </button>
          </div>
        </div>

        <div className={s.controlStepper}>
          <span>Guests</span>
          <div className={s.stepperBtns}>
            <button type="button" onClick={() => setAdults(adults - 1)} disabled={adults <= 1} aria-label="Fewer guests">
              <MinusIcon size={13} />
            </button>
            <strong>{guests}</strong>
            <button type="button" onClick={() => setAdults(adults + 1)} disabled={adults >= MAX_ADULTS} aria-label="More guests">
              <PlusIcon size={13} />
            </button>
          </div>
        </div>
      </div>

      {availabilityStatus === 'error' ? (
        <div className={s.errorBox} role="alert">
          <p>{availabilityError || 'Could not load live room details right now.'}</p>
          <button type="button" className={s.retryBtn} onClick={refreshAvailability}>
            Try again
          </button>
        </div>
      ) : (
        <div className={cx(s.grid, isRefreshing && s.refreshing)}>
          {availabilityStatus === 'loading'
            ? [0, 1, 2].map((skeleton) => <div key={skeleton} className={s.skeleton} aria-hidden="true" />)
            : rooms.map((room, i) => <RoomCard key={room.id || room.slug} room={room} index={i} requestedRooms={roomsCount} />)}
          <RoomCtaCard count={availabilityStatus === 'loading' ? 3 : rooms.length} />
        </div>
      )}
    </section>
  );
}
