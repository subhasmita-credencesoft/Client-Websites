import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GalleryState {
  activeIndex: number;
  activeCategory: string;
  isLightboxOpen: boolean;
}

const initialState: GalleryState = {
  activeIndex: 0,
  activeCategory: "All",
  isLightboxOpen: false,
};

const gallerySlice = createSlice({
  name: "gallery",
  initialState,
  reducers: {
    next(state, action: PayloadAction<number>) {
      if (action.payload > 0) {
        state.activeIndex = (state.activeIndex + 1) % action.payload;
      }
    },
    prev(state, action: PayloadAction<number>) {
      if (action.payload > 0) {
        state.activeIndex =
          (state.activeIndex - 1 + action.payload) % action.payload;
      }
    },
    setCategory(state, action: PayloadAction<string>) {
      state.activeCategory = action.payload;
      state.activeIndex = 0;
    },
    openLightbox(state, action: PayloadAction<number>) {
      state.activeIndex = action.payload;
      state.isLightboxOpen = true;
    },
    closeLightbox(state) {
      state.isLightboxOpen = false;
    },
  },
});

export const { next, prev, setCategory, openLightbox, closeLightbox } =
  gallerySlice.actions;
export default gallerySlice.reducer;
