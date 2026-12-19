// Room Types
export interface Room {
  id: string;
  name: string;
  tagline?: string;
  sqm?: number;
  bedType: string;
  guests?: number;
  roomsCount?: number;
  view?: string;
  currency?: string;
  price: number;
  priceNote?: string;
  description: string;
  paragraphs?: string[];
  image: string;
  gallery?: string[];
  features: string[];
  amenities?: string[];
  perks?: string;
  badge: string;
}

// Amenity Types
export interface Amenity {
  icon: string;
  title: string;
  description: string;
}

// Booking Types
export interface BookingRequest {
  checkIn: string;
  checkOut: string;
  roomType: string;
  fullName: string;
  email: string;
  guests: number;
  rooms: number;
}

// Contact Types
export interface ContactForm {
  firstName: string;
  lastName: string;
  email: string;
  inquiryType: string;
  message: string;
}

// Booking Draft passed from BookingWidget to BookingModal
export interface BookingDraft {
  checkIn: string;
  checkOut: string;
  guests: string;
  rooms: string;
}

// UI State Types
export interface UIState {
  isNavbarScrolled: boolean;
  isMobileMenuOpen: boolean;
  isBookingModalOpen: boolean;
  isContactModalOpen: boolean;
  isChatPanelOpen: boolean;
  currentSlide: number;
  activeRoomTab: number;
  bookingRoomId: string | null;
  bookingDraft: BookingDraft | null;
}

// Toast Types
export interface Toast {
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

// Highlight Types
export interface Highlight {
  value: string;
  title: string;
  note: string;
}

// Attraction Types
export interface Attraction {
  name: string;
  distance?: string;
  note?: string;
}

// Event Types
export interface HotelEvent {
  id: string;
  title: string;
  category: 'wedding' | 'corporate' | 'celebration' | 'pilgrimage';
  description: string;
  highlights: string[];
  capacity?: string;
  image: string;
  badge?: string;
}

// Gallery Types
export interface GalleryImage {
  src: string;
  alt: string;
  featured?: boolean;
  wide?: boolean;
}

// Stat Types
export interface Stat {
  value: string;
  label: string;
}
