import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setBookingDraft, setBookingModalOpen, setBookingRoomId } from '@/store/uiSlice';
import { getTodayDate, getTomorrowDate } from '@/utils/helpers';

const BookingWidget: React.FC = () => {
  const dispatch = useDispatch();
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [guests, setGuests] = useState<string>('2');
  const [rooms, setRooms] = useState<string>('1');

  useEffect(() => {
    setCheckIn(getTodayDate());
    setCheckOut(getTomorrowDate());
  }, []);

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    if (checkOut && value && checkOut <= value) {
      const next = new Date(value);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  };

  const handleCheckAvailability = () => {
    dispatch(setBookingDraft({ checkIn, checkOut, guests, rooms }));
    dispatch(setBookingRoomId(null));
    dispatch(setBookingModalOpen(true));
  };

  return (
    <div className="bg-white border border-zinc-200 shadow-xl shadow-zinc-900/5 p-2 sm:p-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.85fr_0.85fr_1.25fr] gap-0 lg:gap-1">
        {/* Check-In */}
        <div className="min-w-0 p-3.5 sm:p-4 border-b sm:border-r border-zinc-100 lg:border-b-0 flex flex-col justify-center">
          <label
            htmlFor="bw-checkin"
            className="text-[11px] sm:text-xs tracking-widest uppercase text-zinc-500 mb-1.5"
          >
            Check-In
          </label>
          <input
            id="bw-checkin"
            type="date"
            value={checkIn}
            onChange={(e) => handleCheckInChange(e.target.value)}
            min={getTodayDate()}
            className="w-full min-w-0 min-h-[36px] text-sm font-medium text-zinc-900 bg-transparent outline-none cursor-pointer"
          />
        </div>

        {/* Check-Out */}
        <div className="min-w-0 p-3.5 sm:p-4 border-b lg:border-r border-zinc-100 lg:border-b-0 flex flex-col justify-center">
          <label
            htmlFor="bw-checkout"
            className="text-[11px] sm:text-xs tracking-widest uppercase text-zinc-500 mb-1.5"
          >
            Check-Out
          </label>
          <input
            id="bw-checkout"
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn || getTodayDate()}
            className="w-full min-w-0 min-h-[36px] text-sm font-medium text-zinc-900 bg-transparent outline-none cursor-pointer"
          />
        </div>

        {/* Guests */}
        <div className="min-w-0 p-3.5 sm:p-4 border-b sm:border-r border-zinc-100 lg:border-b-0 flex flex-col justify-center">
          <label
            htmlFor="bw-guests"
            className="text-[11px] sm:text-xs tracking-widest uppercase text-zinc-500 mb-1.5"
          >
            Guests
          </label>
          <select
            id="bw-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full min-w-0 min-h-[36px] text-sm font-medium text-zinc-900 bg-transparent outline-none cursor-pointer"
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4+ Guests</option>
          </select>
        </div>

        {/* Rooms */}
        <div className="min-w-0 p-3.5 sm:p-4 border-b lg:border-b-0 border-zinc-100 flex flex-col justify-center">
          <label
            htmlFor="bw-rooms"
            className="text-[11px] sm:text-xs tracking-widest uppercase text-zinc-500 mb-1.5"
          >
            Rooms
          </label>
          <select
            id="bw-rooms"
            value={rooms}
            onChange={(e) => setRooms(e.target.value)}
            className="w-full min-w-0 min-h-[36px] text-sm font-medium text-zinc-900 bg-transparent outline-none cursor-pointer"
          >
            <option value="1">1 Room</option>
            <option value="2">2 Rooms</option>
            <option value="3">3+ Rooms</option>
          </select>
        </div>

        {/* Button */}
        <button
          type="button"
          onClick={handleCheckAvailability}
          className="sm:col-span-2 lg:col-span-1 bg-zinc-900 text-white text-xs tracking-widest uppercase font-medium hover:bg-zinc-800 transition-colors min-h-[52px] lg:h-full py-4 px-5 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          Check Availability
          <iconify-icon icon="solar:arrow-right-linear" className="text-base shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default BookingWidget;
