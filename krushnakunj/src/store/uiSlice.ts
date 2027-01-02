import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  navigationMenuOpen: boolean;
  animationsPaused: boolean;
  lightboxPhotoIndex: number | null;
}

const initialState: UiState = {
  navigationMenuOpen: false,
  animationsPaused: false,
  lightboxPhotoIndex: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleNavigationMenu: (state) => {
      state.navigationMenuOpen = !state.navigationMenuOpen;
    },
    closeNavigationMenu: (state) => {
      state.navigationMenuOpen = false;
    },
    toggleAnimationsPaused: (state) => {
      state.animationsPaused = !state.animationsPaused;
    },
    setLightboxPhotoIndex: (state, action: PayloadAction<number | null>) => {
      state.lightboxPhotoIndex = action.payload;
    },
  },
});

export const {
  toggleNavigationMenu,
  closeNavigationMenu,
  toggleAnimationsPaused,
  setLightboxPhotoIndex,
} = uiSlice.actions;

export default uiSlice.reducer;
