import { BOOKING_URL } from '@/utils/constants';
import React, {useEffect, useState} from 'react';
import {hotelToday, nextDay, Stay} from '@/utils/hotelmate';
const input = 'block w-full min-w-0 mt-2 bg-white border border-zinc-300 p-3 h-12 text-base text-zinc-900 font-normal normal-case tracking-normal';

export default function BookingWidget() {
  const [stay, setStay] = useState<Stay>({checkIn:'', checkOut:'', rooms:1, guests:2});
  const [error, setError] = useState('');
  useEffect(() => {
    const checkIn = hotelToday();
    setStay(s => ({...s, checkIn, checkOut: nextDay(checkIn)}));
  }, []);

  function change(fields: Partial<Stay>) {
    setStay(previous => ({...previous, ...fields}));
    setError('');
  }
  function book(event: React.FormEvent) {
    event.preventDefault();
    if (stay.checkIn < hotelToday() || stay.checkOut <= stay.checkIn || stay.guests < stay.rooms) {
      setError('Choose valid dates and at least one guest per room.');
      return;
    }
    const url = new URL(BOOKING_URL);
    const [checkinYear, checkinMonth, checkinDay] = stay.checkIn.split('-');
    const [checkoutYear, checkoutMonth, checkoutDay] = stay.checkOut.split('-');
    const params = {
      checkinYear, checkinMonth, checkinDay,
      checkoutYear, checkoutMonth, checkoutDay,
      checkIn: stay.checkIn, checkOut: stay.checkOut,
      nights: (Date.parse(stay.checkOut) - Date.parse(stay.checkIn)) / 86400000,
      rooms: stay.rooms, numGuests: stay.guests, numAdults: stay.guests,
    };
    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, String(value)));
    window.location.assign(url.href);
  }

  const {checkIn, checkOut} = stay;
  return (
    <div className="bg-white p-4 sm:p-6 shadow-xl text-zinc-900">
      <form onSubmit={book} className="grid grid-cols-2 lg:grid-cols-5 items-end gap-3 text-xs font-medium uppercase tracking-wider">
        <label className="min-w-0">Check-in
          <input className={input} type="date" required min={checkIn ? hotelToday() : undefined} value={checkIn}
            onChange={e => {
              const day = e.target.value;
              change({checkIn:day, checkOut:day && day >= checkOut ? nextDay(day) : checkOut});
            }}/>
        </label>
        <label className="min-w-0">Check-out
          <input className={input} type="date" required min={checkIn ? nextDay(checkIn) : undefined}
            value={checkOut} onChange={e => change({checkOut:e.target.value})}/>
        </label>
        {(['rooms','guests'] as const).map(key => (
          <label key={key}>{key}
            <input type="number" className={input} required min={1} step={1} value={stay[key] || ''}
              onChange={e => change({[key]: Number(e.target.value)})}/>
          </label>
        ))}
        <button type="submit" className="col-span-2 lg:col-span-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 min-h-[48px] uppercase tracking-wide font-semibold">
          Book Now
        </button>
      </form>
      {error && <p role="alert" className="mt-5 text-sm text-red-800">{error}</p>}
    </div>
  );
}
