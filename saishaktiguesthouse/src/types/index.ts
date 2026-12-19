export interface NavLink {
  label: string;
  href: string;
}

export interface RoomInfo {
  id: string;
  index: string;
  title: string;
  description: string;
  bestFor: string;
  size: string;
  beds: string;
  bathrooms: number;
  image: string;
  amenities: Array<{
    label: string;
    icon: string;
  }>;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: string;
  revealDirection: "up" | "zoom";
  delay: number;
}

export interface AmenityItem {
  title: string;
  description: string;
  icon: string;
  category: string;
}

export interface AmenityCategory {
  title: string;
  description: string;
  items: AmenityItem[];
}

export interface NearbyPlace {
  name: string;
  distance: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  category: string;
}

export interface TestimonialItem {
  name: string;
  source: string;
  rating: number;
  quote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
