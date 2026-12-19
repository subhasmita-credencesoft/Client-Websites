import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface BookingState {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomType: string;
  name: string;
  phone: string;
  email: string;
  specialRequest: string;
  isSubmitting: boolean;
  isSubmitted: boolean;
}

const initialState: BookingState = {
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  roomType: "Double Bed AC Room",
  name: "",
  phone: "",
  email: "",
  specialRequest: "",
  isSubmitting: false,
  isSubmitted: false,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setDates(
      state,
      action: PayloadAction<{ checkIn: string; checkOut: string }>
    ) {
      state.checkIn = action.payload.checkIn;
      state.checkOut = action.payload.checkOut;
    },
    setGuests(
      state,
      action: PayloadAction<{ adults: number; children: number }>
    ) {
      state.adults = action.payload.adults;
      state.children = action.payload.children;
    },
    setRoomType(state, action: PayloadAction<string>) {
      state.roomType = action.payload;
    },
    setContactInfo(
      state,
      action: PayloadAction<{ name: string; phone: string; email: string }>
    ) {
      state.name = action.payload.name;
      state.phone = action.payload.phone;
      state.email = action.payload.email;
    },
    setSpecialRequest(state, action: PayloadAction<string>) {
      state.specialRequest = action.payload;
    },
    startSubmit(state) {
      state.isSubmitting = true;
    },
    submitSuccess(state) {
      state.isSubmitting = false;
      state.isSubmitted = true;
    },
    submitError(state) {
      state.isSubmitting = false;
    },
    resetBooking: () => initialState,
  },
});

export const {
  setDates,
  setGuests,
  setRoomType,
  setContactInfo,
  setSpecialRequest,
  startSubmit,
  submitSuccess,
  submitError,
  resetBooking,
} = bookingSlice.actions;
export default bookingSlice.reducer;
