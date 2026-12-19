import type {
  AmenityCategory,
  AmenityItem,
  FAQItem,
  GalleryItem,
  NavLink,
  NearbyPlace,
  RoomInfo,
  TestimonialItem,
  WhyChooseUsItem,
} from "@/types";

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://saishaktiguesthouse.in").replace(
    /\/+$/,
    ""
  );

export const SITE_CONFIG = {
  name: "Sai Shakti Guest House",
  tagline: "Comfortable. Convenient. Affordable.",
  address: {
    line1: "B-48, Saheed Nagar Road",
    line2: "near Fancy Market, Saheed Nagar",
    city: "Bhubaneswar",
    state: "Odisha",
    pin: "751007",
    full: "B-48, Saheed Nagar Road, near Fancy Market, Saheed Nagar, Bhubaneswar, Odisha 751007",
  },
  phone: "+918926165251",
  phoneDisplay: "+91 89261 65251",
  email: "info@saishaktiguesthouse.com",
  whatsapp: "918926165251",
  checkIn: "12:00 PM",
  checkOut: "11:00 AM",
  totalRooms: 4,
  propertyType: "Guest House / Lodge",
  rating: 3.4,
  totalReviews: 171,
  googlePlaceId: "ChIJd7eu9vkJGToRdazr9hQ1O9E",
  googleReviewsUrl:
    "https://www.google.com/maps/place/?q=place_id:ChIJd7eu9vkJGToRdazr9hQ1O9E",
  googleMapsUrl:
    "https://maps.google.com/?q=B-48, Saheed Nagar Road, near Fancy Market, Saheed Nagar, Bhubaneswar, Odisha 751007",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.5!2d85.843774!3d20.292575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909f9f6aeb777%3A0xd13b3514f6ebac75!2sSai%20Shakti%20Guest%20House!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
} as const;

export const IMAGES = {
  logo: "/saishaktilogo.jpeg",
  heroBg: "/images/hero-bg.jpg",
  aboutBg: "/images/about-bg.jpg",
  doubleRoom: "/images/room-double.jpg",
  tripleRoom: "/images/room-triple.jpg",
  reception: "/images/reception.jpg",
  exterior: "/images/exterior.jpg",
  bathroom: "/images/bathroom.jpg",
  interior: "/images/interior.jpg",
  amenityWifi: "/images/amenity-wifi.jpg",
  bhubaneswar: "/images/bhubaneswar.jpg",
  lingarajTemple: "/images/lingaraj-temple.jpg",
  udayagiriCaves: "/images/udayagiri-caves.jpg",
  dhauli: "/images/dhauli.jpg",
  nandankanan: "/images/nandankanan.jpg",
  ekamraHaat: "/images/ekamra-haat.jpg",
  iskconTemple: "/images/iskcon-temple.jpg",
  stadium: "/images/stadium.jpg",
  gallery1: "/images/gallery-1.jpg",
  gallery2: "/images/gallery-2.jpg",
  gallery3: "/images/gallery-3.jpg",
  gallery4: "/images/gallery-4.jpg",
  gallery5: "/images/gallery-5.jpg",
  gallery6: "/images/gallery-6.jpg",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Nearby", href: "/nearby" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const ROOMS: RoomInfo[] = [
  {
    id: "double-bed-ac",
    index: "01",
    title: "Double Bed AC Room",
    description:
      "A practical and comfortable room designed for solo travellers or couples seeking quality accommodation in Bhubaneswar. The room combines essential comforts with a convenient Saheed Nagar location, allowing you to unwind after a day of work, travel or sightseeing.",
    bestFor: "Solo Travellers · Couples · Business Guests",
    size: "120 sq. ft. / 11 sq. m",
    beds: "1 King Bed",
    bathrooms: 1,
    image: IMAGES.doubleRoom,
    amenities: [
      { label: "Air Conditioning", icon: "lucide:wind" },
      { label: "Free Wi-Fi", icon: "lucide:wifi" },
      { label: "Private Bathroom", icon: "lucide:shower-head" },
      { label: "LED TV", icon: "lucide:tv" },
      { label: "Room Service", icon: "lucide:utensils" },
      { label: "Housekeeping", icon: "lucide:broom" },
    ],
  },
  {
    id: "triple-bed-ac",
    index: "02",
    title: "Triple Bed AC Room",
    description:
      "Our Triple Bed AC Room provides additional space for families, friends or small groups visiting Bhubaneswar. With comfortable sleeping arrangements and essential room facilities, it offers an economical solution for guests travelling together.",
    bestFor: "Families · Small Groups · Friends · Business Teams",
    size: "140 sq. ft. / 13 sq. m",
    beds: "2 Double Beds",
    bathrooms: 1,
    image: IMAGES.tripleRoom,
    amenities: [
      { label: "Air Conditioning", icon: "lucide:wind" },
      { label: "Free Wi-Fi", icon: "lucide:wifi" },
      { label: "Private Bathroom", icon: "lucide:shower-head" },
      { label: "LED TV", icon: "lucide:tv" },
      { label: "Room Service", icon: "lucide:utensils" },
      { label: "Housekeeping", icon: "lucide:broom" },
    ],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    title: "Central Saheed Nagar Location",
    description:
      "Stay in a convenient part of Bhubaneswar with easy access to transportation, shopping areas, educational institutions, offices and restaurants.",
    icon: "lucide:map-pin",
    revealDirection: "up",
    delay: 0,
  },
  {
    title: "Comfortable AC Rooms",
    description:
      "Relax in air-conditioned accommodation designed for a comfortable stay after a busy day in the city.",
    icon: "lucide:wind",
    revealDirection: "zoom",
    delay: 110,
  },
  {
    title: "Free Wi-Fi",
    description:
      "Stay connected for work, communication, entertainment and travel planning throughout your stay.",
    icon: "lucide:wifi",
    revealDirection: "up",
    delay: 220,
  },
  {
    title: "Convenient Parking",
    description:
      "Free parking facilities are listed among the property's amenities for guest convenience.",
    icon: "lucide:car",
    revealDirection: "zoom",
    delay: 0,
  },
  {
    title: "Room Service",
    description:
      "Enjoy added convenience with room service available during your stay.",
    icon: "lucide:utensils",
    revealDirection: "up",
    delay: 110,
  },
  {
    title: "Budget-Friendly Accommodation",
    description:
      "A practical choice for travellers looking for value and a central Bhubaneswar location.",
    icon: "lucide:indian-rupee",
    revealDirection: "zoom",
    delay: 220,
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    title: "Free Wi-Fi",
    description:
      "Stay connected to work, family and entertainment throughout your stay.",
    icon: "lucide:wifi",
    category: "Internet",
  },
  {
    title: "Air Conditioning",
    description:
      "Relax in a comfortable environment even during Bhubaneswar's warmer months.",
    icon: "lucide:wind",
    category: "Comfort",
  },
  {
    title: "Room Service",
    description: "Convenient service available to make your stay easier.",
    icon: "lucide:utensils",
    category: "Guest Services",
  },
  {
    title: "Housekeeping",
    description:
      "Regular housekeeping helps maintain a comfortable room environment.",
    icon: "lucide:broom",
    category: "Guest Services",
  },
  {
    title: "Laundry Service",
    description:
      "Useful for business travellers and guests enjoying longer stays.",
    icon: "lucide:shirt",
    category: "Guest Services",
  },
  {
    title: "Parking",
    description: "Free parking facilities are available for guests.",
    icon: "lucide:car",
    category: "Convenience",
  },
  {
    title: "Elevator / Lift",
    description: "Convenient access between floors.",
    icon: "lucide:arrow-up",
    category: "Convenience",
  },
  {
    title: "Power Backup",
    description:
      "Helps maintain essential services during electricity interruptions.",
    icon: "lucide:zap",
    category: "Convenience",
  },
  {
    title: "LED TV",
    description: "Flat-screen television with satellite channels in every room.",
    icon: "lucide:tv",
    category: "Comfort",
  },
  {
    title: "Private Bathroom",
    description: "Each room includes a private attached bathroom.",
    icon: "lucide:shower-head",
    category: "Comfort",
  },
  {
    title: "CCTV Surveillance",
    description: "24/7 CCTV monitoring for guest safety and security.",
    icon: "lucide:cctv",
    category: "Safety & Security",
  },
  {
    title: "Fire Extinguishers",
    description: "Fire safety equipment installed throughout the property.",
    icon: "lucide:flame",
    category: "Safety & Security",
  },
  {
    title: "24-Hour Front Desk",
    description:
      "Our reception team is available round the clock to assist you.",
    icon: "lucide:bell",
    category: "Safety & Security",
  },
];

export const AMENITY_CATEGORIES: AmenityCategory[] = [
  {
    title: "Internet",
    description:
      "Stay connected to work, family and entertainment throughout your stay.",
    items: AMENITIES.filter((a) => a.category === "Internet"),
  },
  {
    title: "Comfort",
    description:
      "Relax in a comfortable environment even during Bhubaneswar's warmer months.",
    items: [
      AMENITIES.find((a) => a.title === "Air Conditioning")!,
      AMENITIES.find((a) => a.title === "LED TV")!,
      AMENITIES.find((a) => a.title === "Private Bathroom")!,
    ],
  },
  {
    title: "Guest Services",
    description:
      "Essential services designed to make your stay easier and more convenient.",
    items: [
      AMENITIES.find((a) => a.title === "Room Service")!,
      AMENITIES.find((a) => a.title === "Housekeeping")!,
      AMENITIES.find((a) => a.title === "Laundry Service")!,
    ],
  },
  {
    title: "Convenience",
    description: "Practical facilities to support a hassle-free visit.",
    items: [
      AMENITIES.find((a) => a.title === "Parking")!,
      AMENITIES.find((a) => a.title === "Elevator / Lift")!,
      AMENITIES.find((a) => a.title === "Power Backup")!,
    ],
  },
  {
    title: "Safety & Security",
    description: "Your safety and peace of mind are important to us.",
    items: [
      AMENITIES.find((a) => a.title === "CCTV Surveillance")!,
      AMENITIES.find((a) => a.title === "Fire Extinguishers")!,
      AMENITIES.find((a) => a.title === "24-Hour Front Desk")!,
    ],
  },
];

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    name: "Rama Devi Women's University",
    distance: "Adjacent",
    description:
      "A major educational institution in the Saheed Nagar area, one of the useful location references for guests.",
    icon: "lucide:graduation-cap",
  },
  {
    name: "Fancy Market, Saheed Nagar",
    distance: "Walking Distance",
    description:
      "Popular local market near the guest house with shops, eateries and daily essentials.",
    icon: "lucide:shopping-bag",
  },
  {
    name: "Ekamra Haat",
    distance: "approx. 2.4 km",
    description:
      "A popular cultural and shopping destination showcasing Odisha's handicrafts, art and local cuisine.",
    icon: "lucide:store",
  },
  {
    name: "Bhubaneswar Railway Station",
    distance: "approx. 3.3 km",
    description:
      "One of the city's primary transportation hubs, easily accessible by auto or taxi.",
    icon: "lucide:train-front",
  },
  {
    name: "Lingaraj Temple",
    distance: "approx. 5 km",
    description:
      "One of Bhubaneswar's most famous heritage and pilgrimage landmarks, built in the 11th century.",
    icon: "lucide:landmark",
  },
  {
    name: "Udayagiri & Khandagiri Caves",
    distance: "approx. 7 km",
    description:
      "Ancient rock-cut caves dating back to the 2nd century BCE, a major historic attraction.",
    icon: "lucide:mountain",
  },
  {
    name: "Dhauli Shanti Stupa",
    distance: "approx. 8 km",
    description:
      "A peace pagoda offering panoramic views, built on the historic Dhauli Hills.",
    icon: "lucide:tent",
  },
  {
    name: "ISKCON Temple",
    distance: "approx. 6 km",
    description:
      "A beautiful modern temple complex dedicated to Lord Krishna, popular with devotees and visitors.",
    icon: "lucide:heart",
  },
  {
    name: "Nandankanan Zoological Park",
    distance: "approx. 12 km",
    description:
      "A famous zoo and botanical garden known for white tigers and lush green surroundings.",
    icon: "lucide:tree-palm",
  },
  {
    name: "Biju Patnaik International Airport",
    distance: "approx. 18 km",
    description:
      "The main airport serving Bhubaneswar with domestic and limited international connectivity.",
    icon: "lucide:plane",
  },
  {
    name: "Odisha State Museum",
    distance: "approx. 4 km",
    description:
      "Houses a rich collection of manuscripts, sculptures and artifacts from Odisha's cultural heritage.",
    icon: "lucide:landmark",
  },
  {
    name: "Kalinga Stadium",
    distance: "approx. 5 km",
    description:
      "A multi-purpose sports stadium hosting national and international sporting events.",
    icon: "lucide:trophy",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Rahul S",
    source: "Google Reviews",
    rating: 5,
    quote: "Very good place for staying.",
  },
  {
    name: "Binayak J",
    source: "Google Reviews",
    rating: 4,
    quote:
      "Great guest house at a great location. At the center of the city, and no tension of finding food or vehicles late at night. Everything is within walking distance.",
  },
  {
    name: "Guest Review",
    source: "Google Reviews",
    rating: 4,
    quote:
      "Well-located accommodation near the centre of the city. Convenient access to restaurants, shops and transport. Pricing is reasonable for the location.",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "Where is Sai Shakti Guest House located?",
    answer:
      "Sai Shakti Guest House is located at B-48, Saheed Nagar Road, near Fancy Market, Saheed Nagar, Bhubaneswar, Odisha 751007.",
  },
  {
    question:
      "How far is Sai Shakti Guest House from Bhubaneswar Railway Station?",
    answer:
      "The guest house is approximately 3.3 km by road from Bhubaneswar Railway Station. Auto rickshaws and taxis are readily available.",
  },
  {
    question: "How far is the guest house from the airport?",
    answer:
      "Biju Patnaik International Airport is approximately 18 km from Sai Shakti Guest House.",
  },
  {
    question: "Does Sai Shakti Guest House provide Wi-Fi?",
    answer:
      "Yes. Free Wi-Fi is available throughout the guest house for all guests.",
  },
  {
    question: "Are air-conditioned rooms available?",
    answer:
      "Yes. Both our Double Bed and Triple Bed rooms are equipped with air conditioning.",
  },
  {
    question: "Does the guest house provide parking?",
    answer: "Yes. Free parking is available for guests at the property.",
  },
  {
    question: "Is room service available?",
    answer: "Yes. Room service is available for guest convenience.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Check-in time is 12:00 PM and check-out time is 11:00 AM. Please contact us for early check-in or late check-out requests.",
  },
  {
    question: "Does the property have power backup?",
    answer:
      "Yes. Power backup is available to maintain essential services during electricity interruptions.",
  },
  {
    question: "Is there a lift / elevator?",
    answer: "Yes. An elevator is available for convenient access between floors.",
  },
  {
    question: "What room types are available?",
    answer:
      "We offer Double Bed AC Rooms and Triple Bed AC Rooms. Availability can vary by date, so we recommend contacting us to check.",
  },
  {
    question: "How can I book a room?",
    answer:
      "You can contact us directly via phone or WhatsApp, or use the booking enquiry form on our website. Our team will confirm availability and assist with your reservation.",
  },
  {
    question: "Are room rates fixed?",
    answer:
      "No. Rates can vary depending on dates, room category, occupancy and availability. Contact us for today's best rate.",
  },
  {
    question: "Is the guest house couple-friendly?",
    answer:
      "Sai Shakti Guest House welcomes eligible adult couples. Valid government-issued photo identification is required at check-in. Please contact us to confirm current policies.",
  },
  {
    question: "Does the guest house have CCTV?",
    answer:
      "Yes. The property is equipped with CCTV surveillance for guest safety.",
  },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    src: IMAGES.exterior,
    alt: "Sai Shakti Guest House Exterior",
    category: "Exterior",
  },
  { src: IMAGES.reception, alt: "Reception Area", category: "Reception" },
  { src: IMAGES.doubleRoom, alt: "Double Bed AC Room", category: "Rooms" },
  { src: IMAGES.tripleRoom, alt: "Triple Bed AC Room", category: "Rooms" },
  { src: IMAGES.bathroom, alt: "Private Bathroom", category: "Bathrooms" },
  { src: IMAGES.interior, alt: "Guest House Interiors", category: "Interiors" },
  { src: IMAGES.amenityWifi, alt: "Amenities", category: "Amenities" },
  { src: IMAGES.gallery1, alt: "Guest House Room", category: "Rooms" },
  {
    src: IMAGES.gallery2,
    alt: "Guest House Interiors",
    category: "Interiors",
  },
  { src: IMAGES.gallery3, alt: "Guest House Room", category: "Rooms" },
  {
    src: IMAGES.gallery4,
    alt: "Guest House Interiors",
    category: "Interiors",
  },
  { src: IMAGES.gallery5, alt: "Guest House Room", category: "Rooms" },
  {
    src: IMAGES.gallery6,
    alt: "Guest House Interiors",
    category: "Interiors",
  },
];

export const GALLERY_CATEGORIES: string[] = [
  "All",
  "Exterior",
  "Reception",
  "Rooms",
  "Bathrooms",
  "Interiors",
  "Amenities",
];

export const ABOUT_PROMISES = [
  { label: "Convenient Location", icon: "lucide:map-pin" },
  { label: "Comfortable Accommodation", icon: "lucide:bed-double" },
  { label: "Essential Amenities", icon: "lucide:sparkles" },
  { label: "Value-Focused Stay", icon: "lucide:indian-rupee" },
  { label: "Helpful Guest Service", icon: "lucide:heart-handshake" },
] as const;
