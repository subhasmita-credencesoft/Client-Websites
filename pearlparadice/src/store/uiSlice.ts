import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState, Toast, BookingDraft } from '@/types';

const initialState: UIState & { toasts: Toast[] } = {
  isNavbarScrolled: false,
  isMobileMenuOpen: false,
  isBookingModalOpen: false,
  isContactModalOpen: false,
  isChatPanelOpen: false,
  currentSlide: 0,
  activeRoomTab: 0,
  bookingRoomId: null,
  bookingDraft: null,
  toasts: [],
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setNavbarScrolled: (state, action: PayloadAction<boolean>) => {
      state.isNavbarScrolled = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    setBookingModalOpen: (state, action: PayloadAction<boolean>) => {
      state.isBookingModalOpen = action.payload;
    },
    setBookingRoomId: (state, action: PayloadAction<string | null>) => {
      state.bookingRoomId = action.payload;
    },
    setBookingDraft: (state, action: PayloadAction<BookingDraft | null>) => {
      state.bookingDraft = action.payload;
    },
    setContactModalOpen: (state, action: PayloadAction<boolean>) => {
      state.isContactModalOpen = action.payload;
    },
    toggleChatPanel: (state) => {
      state.isChatPanelOpen = !state.isChatPanelOpen;
    },
    setCurrentSlide: (state, action: PayloadAction<number>) => {
      state.currentSlide = action.payload;
    },
    setActiveRoomTab: (state, action: PayloadAction<number>) => {
      state.activeRoomTab = action.payload;
    },
    addToast: (state, action: PayloadAction<Toast>) => {
      state.toasts.push(action.payload);
    },
    removeToast: (state, action: PayloadAction<number>) => {
      state.toasts = state.toasts.filter((_, index) => index !== action.payload);
    },
    clearToasts: (state) => {
      state.toasts = [];
    },
  },
});

export const {
  setNavbarScrolled,
  toggleMobileMenu,
  closeMobileMenu,
  setBookingModalOpen,
  setBookingRoomId,
  setBookingDraft,
  setContactModalOpen,
  toggleChatPanel,
  setCurrentSlide,
  setActiveRoomTab,
  addToast,
  removeToast,
  clearToasts,
} = uiSlice.actions;

export default uiSlice.reducer;
