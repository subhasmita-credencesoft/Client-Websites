export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Room {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  price: string;
  capacity: string;
  image: string;
  amenities: string[];
  images: string[];
  priceValue?: number;
  available?: boolean;
}

export interface Amenity {
  slug: string;
  icon: string;
  title: string;
  description: string;
  image?: string;
  images?: string[];
  price?: string;
}

export interface WhyChooseItem {
  icon: string;
  title: string;
  description: string;
}

export interface DiningItem {
  title: string;
  description: string;
  image: string;
}

export interface MenuItem {
  name: string;
  price?: number | string;
  note?: string;
}

export interface MenuSubSection {
  heading: string;
  items: MenuItem[];
}

export interface MenuCategory {
  title: string;
  icon?: string;
  items?: MenuItem[];
  sections?: MenuSubSection[];
}

export interface EventCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface GalleryCategory {
  id: string;
  title: string;
  images: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  source?: string;
  date?: string;
  stayType?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface NearbyAttraction {
  id: string;
  name: string;
  distance: string;
  description: string;
  image?: string;
  icon?: string;
  category?: 'Beach' | 'Fort & Heritage' | 'Transport & Ferry' | 'Experience';
  driveTime?: string;
  highlights?: string[];
  mapsQuery?: string;
  longDescription?: string;
  bestTime?: string;
  duration?: string;
  galleryImages?: string[];
  activities?: string[];
  travelTips?: string[];
  seoKeywords?: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Package {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  price: string;
  duration: string;
  includes: string[];
  image: string;
}

export interface Offer {
  id: string;
  title: string;
  slug: string;
  description: string;
  validity: string;
  code?: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  tags: string[];
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  tags: string[];
  sections: GuideSection[];
}

export interface TravelGuide {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  sections: GuideSection[];
}
