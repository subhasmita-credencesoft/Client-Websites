import { configureStore } from "@reduxjs/toolkit";
import bookingReducer from "./slices/bookingSlice";
import galleryReducer from "./slices/gallerySlice";
import contactReducer from "./slices/contactSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
    gallery: galleryReducer,
    contact: contactReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
