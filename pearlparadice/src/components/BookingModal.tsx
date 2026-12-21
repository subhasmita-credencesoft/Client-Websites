import React, {useEffect, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '@/store';
import {setBookingModalOpen} from '@/store/uiSlice';
import {ROOMS} from '@/data/room';
import BookingWidget from './BookingWidget';

export default function BookingModal() {
  const dispatch = useDispatch();
  const {isBookingModalOpen, bookingRoomId} = useSelector((state: RootState) => state.ui);
  const dialog = useRef<HTMLDialogElement>(null);
  const preferred = ROOMS.find(room => room.id === bookingRoomId)?.name;
  useEffect(() => {
    if (isBookingModalOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [isBookingModalOpen]);
  return <dialog ref={dialog} aria-labelledby="booking-title" className="m-auto w-[94%] max-w-5xl max-h-[90vh] overflow-auto backdrop:bg-black/60"
    onCancel={() => dispatch(setBookingModalOpen(false))}>
    <div className="flex items-center justify-between pl-5 pr-2 pt-3">
      <h2 id="booking-title" className="text-xl">{preferred || 'Plan your stay'}</h2>
      <button type="button" className="text-2xl h-12 w-12" aria-label="Close" onClick={() => dispatch(setBookingModalOpen(false))}>×</button>
    </div>
    {isBookingModalOpen && <BookingWidget />}
  </dialog>;
}
