import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface EnquiryFormFields {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  room: string;
  message: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormFields, string>>;

interface EnquiryState {
  form: EnquiryFormFields;
  errors: EnquiryFormErrors;
}

const initialState: EnquiryState = {
  form: { name: "", phone: "", checkIn: "", checkOut: "", guests: 2, room: "", message: "" },
  errors: {},
};

export function validateEnquiryForm(form: EnquiryFormFields, todayIsoDate: string): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};
  if (!form.name.trim()) errors.name = "Enter your name";
  if (form.phone.replace(/\D/g, "").length < 10) errors.phone = "Enter a 10-digit phone number";
  if (!form.checkIn) errors.checkIn = "Choose a check-in date";
  else if (form.checkIn < todayIsoDate) errors.checkIn = "Check-in cannot be in the past";
  if (!form.checkOut) errors.checkOut = "Choose a check-out date";
  else if (form.checkOut <= form.checkIn) errors.checkOut = "Check-out must be after check-in";
  if (!Number.isInteger(form.guests) || form.guests < 1) errors.guests = "At least 1 guest";
  return errors;
}

const enquirySlice = createSlice({
  name: "enquiry",
  initialState,
  reducers: {
    updateEnquiryField<K extends keyof EnquiryFormFields>(
      state: EnquiryState,
      action: PayloadAction<{ key: K; value: EnquiryFormFields[K] }>,
    ) {
      (state.form as EnquiryFormFields)[action.payload.key] = action.payload.value;
      delete state.errors[action.payload.key];
    },
    setEnquiryErrors: (state, action: PayloadAction<EnquiryFormErrors>) => {
      state.errors = action.payload;
    },
  },
});

export const { updateEnquiryField, setEnquiryErrors } = enquirySlice.actions;

export default enquirySlice.reducer;
