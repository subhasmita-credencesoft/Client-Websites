import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UIState {
  isNavScrolled: boolean;
  isMobileMenuOpen: boolean;
}

const initialState: UIState = {
  isNavScrolled: false,
  isMobileMenuOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setNavScrolled(state, action: PayloadAction<boolean>) {
      state.isNavScrolled = action.payload;
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.isMobileMenuOpen = false;
    },
  },
});

export const { setNavScrolled, toggleMobileMenu, closeMobileMenu } =
  uiSlice.actions;
export default uiSlice.reducer;
