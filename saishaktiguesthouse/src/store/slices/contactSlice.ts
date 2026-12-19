import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ContactStatus = "idle" | "submitting" | "submitted" | "error";

export interface ContactState {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomType: string;
  specialRequest: string;
  status: ContactStatus;
  errorMessage: string;
}

const initialState: ContactState = {
  name: "",
  phone: "",
  email: "",
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  roomType: "Double Bed AC Room",
  specialRequest: "",
  status: "idle",
  errorMessage: "",
};

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    setField<K extends keyof Omit<ContactState, "status" | "errorMessage">>(
      state: ContactState,
      action: PayloadAction<{
        field: K;
        value: ContactState[K];
      }>
    ) {
      const { field, value } = action.payload;
      state[field] = value;
      if (state.status === "submitted" || state.status === "error") {
        state.status = "idle";
        state.errorMessage = "";
      }
    },
    submitContact(state) {
      if (!state.name.trim() || !state.phone.trim()) {
        state.status = "error";
        state.errorMessage =
          "Please fill in your name and phone number to submit the enquiry.";
        return;
      }
      state.status = "submitting";
      state.errorMessage = "";
    },
    submitError(state, action: PayloadAction<string>) {
      state.status = "error";
      state.errorMessage = action.payload;
    },
    submitSuccess(state) {
      state.status = "submitted";
      state.errorMessage = "";
    },
    resetContact: () => initialState,
  },
});

export const {
  setField,
  submitContact,
  submitError,
  submitSuccess,
  resetContact,
} = contactSlice.actions;
export default contactSlice.reducer;
