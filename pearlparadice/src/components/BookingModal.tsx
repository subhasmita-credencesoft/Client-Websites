import React, { FormEvent, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToast, setBookingModalOpen } from '@/store/uiSlice';
import { RootState } from '@/store';
import { ROOMS } from '@/utils/constants';
import {
  calculateNights,
  calculateTotal,
  getTodayDate,
  getTomorrowDate,
} from '@/utils/helpers';

const inputClass =
  'w-full min-w-0 min-h-[44px] border border-zinc-300 px-3.5 sm:px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 transition-colors bg-white';

const labelClass =
  'block text-xs uppercase tracking-[0.15em] text-zinc-500 mb-2 font-medium';

interface BookingFormState {
  checkIn: string;
  checkOut: string;
  guests: string;
  rooms: string;
  roomType: string;
  fullName: string;
  email: string;
}

const BookingModal: React.FC = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.ui.isBookingModalOpen);
  const bookingRoomId = useSelector((state: RootState) => state.ui.bookingRoomId);
  const bookingDraft = useSelector((state: RootState) => state.ui.bookingDraft);

  const [form, setForm] = useState<BookingFormState>(() => ({
    checkIn: getTodayDate(),
    checkOut: getTomorrowDate(),
    guests: '2',
    rooms: '1',
    roomType: ROOMS[0].id,
    fullName: '',
    email: '',
  }));

  useEffect(() => {
    if (!isOpen) return;
    setForm((prev) => ({
      ...prev,
      ...(bookingDraft
        ? {
            checkIn: bookingDraft.checkIn || prev.checkIn,
            checkOut: bookingDraft.checkOut || prev.checkOut,
            guests: bookingDraft.guests || prev.guests,
            rooms: bookingDraft.rooms || prev.rooms,
          }
        : {}),
      ...(bookingRoomId && ROOMS.some((room) => room.id === bookingRoomId)
        ? { roomType: bookingRoomId }
        : {}),
    }));
  }, [isOpen, bookingRoomId, bookingDraft]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dispatch(setBookingModalOpen(false));
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, dispatch]);

  if (!isOpen) return null;

  const selectedRoom = ROOMS.find((room) => room.id === form.roomType) ?? ROOMS[0];
  const currency = selectedRoom.currency ?? '₹';
  const roomCount = Math.max(1, Number(form.rooms) || 1);
  const nights =
    form.checkIn && form.checkOut && form.checkOut > form.checkIn
      ? calculateNights(form.checkIn, form.checkOut)
      : 0;
  const total = nights > 0 ? calculateTotal(selectedRoom.price, nights) * roomCount : 0;

  const update = (field: keyof BookingFormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (nights === 0) {
      dispatch(
        addToast({
          title: 'Invalid Dates',
          message: 'Check-out must be after check-in.',
          type: 'warning',
        })
      );
      return;
    }
    if (!form.fullName.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      dispatch(
        addToast({
          title: 'Missing Details',
          message: 'Please provide your full name and a valid email address.',
          type: 'error',
        })
      );
      return;
    }
    dispatch(setBookingModalOpen(false));
    dispatch(
      addToast({
        title: 'Reservation Request Received',
        message: `${selectedRoom.name} · ${nights} night${nights > 1 ? 's' : ''}. Our reservations team will confirm shortly.`,
        type: 'success',
      })
    );
  };

  return (
    <div
      className="fixed inset-0 z-[4000] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Book your stay"
    >
      <div
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
        onClick={() => dispatch(setBookingModalOpen(false))}
      />

      <div className="relative bg-white shadow-2xl w-full max-w-lg max-h-[90dvh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 pt-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-600 font-medium">
              Reservations
            </p>
            <h2 className="font-serif text-2xl text-zinc-900 mt-1">Book Your Stay</h2>
          </div>
          <button
            onClick={() => dispatch(setBookingModalOpen(false))}
            aria-label="Close booking dialog"
            className="text-zinc-400 hover:text-zinc-900 transition-colors p-1"
          >
            <iconify-icon icon="solar:close-square-linear" className="text-2xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-5 sm:px-8 pb-7 sm:pb-8 pt-5 sm:pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="min-w-0">
              <label htmlFor="bk-checkin" className={labelClass}>
                Check-In
              </label>
              <input
                id="bk-checkin"
                type="date"
                required
                min={getTodayDate()}
                value={form.checkIn}
                onChange={update('checkIn')}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="bk-checkout" className={labelClass}>
                Check-Out
              </label>
              <input
                id="bk-checkout"
                type="date"
                required
                min={form.checkIn || getTodayDate()}
                value={form.checkOut}
                onChange={update('checkOut')}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="bk-guests" className={labelClass}>
                Guests
              </label>
              <select
                id="bk-guests"
                value={form.guests}
                onChange={update('guests')}
                className={inputClass}
              >
                {['1', '2', '3', '4', '5', '6'].map((count) => (
                  <option key={count} value={count}>
                    {count} {Number(count) > 1 ? 'Guests' : 'Guest'}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="bk-rooms" className={labelClass}>
                Rooms
              </label>
              <select
                id="bk-rooms"
                value={form.rooms}
                onChange={update('rooms')}
                className={inputClass}
              >
                {['1', '2', '3'].map((count) => (
                  <option key={count} value={count}>
                    {count} {Number(count) > 1 ? 'Rooms' : 'Room'}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="bk-roomtype" className={labelClass}>
                Room Type
              </label>
              <select
                id="bk-roomtype"
                value={form.roomType}
                onChange={update('roomType')}
                className={inputClass}
              >
                {ROOMS.map((room) => (
                  <option key={room.id} value={room.id}>
                {room.name} - {room.currency ?? '₹'} {room.price.toLocaleString('en-US')} / night
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="bk-name" className={labelClass}>
                Full Name
              </label>
              <input
                id="bk-name"
                type="text"
                required
                value={form.fullName}
                onChange={update('fullName')}
                placeholder="John Okello"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="bk-email" className={labelClass}>
                Email Address
              </label>
              <input
                id="bk-email"
                type="email"
                required
                value={form.email}
                onChange={update('email')}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-6 border-t border-zinc-200 pt-5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs uppercase tracking-[0.15em] text-zinc-500">
              {nights > 0 ? (
                <>
                  {nights} night{nights > 1 ? 's' : ''} · {roomCount} room{roomCount > 1 ? 's' : ''} · Estimated Total
                </>
              ) : (
                'Select valid dates'
              )}
            </span>
            <span className="font-serif text-xl md:text-2xl text-zinc-900">
            {total > 0 ? `${currency} ${total.toLocaleString('en-US')}` : '—'}
            </span>
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-zinc-900 text-white text-xs uppercase tracking-[0.15em] font-medium py-4 hover:bg-zinc-800 transition-colors"
          >
            Request Reservation
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
