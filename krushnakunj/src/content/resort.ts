/** Site-wide resort content, contact metadata, navigation links, and structured copy. */
export const resortProfile = {
  name: "Krushnakunj",
  fullName: "Krushnakunj Resort",
  place: "Nagaon Beach, Alibaug",
  phones: ["+91 84222 88990", "+91 82638 95663"],
  whatsapp: "918422889990",
  email: "krushnakunjholidayhome@gmail.com",
  website: "https://krushnakunjholidaysnagaonalibag.com/",
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/people/KrushnaKunj-Resort-Holiday-Home-Nagaon-Alibag/100069989506429/?mibextid=ZbWKwL" },
    { name: "Instagram", href: "https://www.instagram.com/krushnakunjresort/" },
  ],
  address: "Alibaug–Murud Road, Palav Phata, before HP Petrol Pump, near Nagaon Beach, Palav, Raigad, Maharashtra 402204",
  directions: "https://maps.app.goo.gl/oNwXHAX2BgaoibhH6",
  coords: { lat: 18.5957866, lng: 72.9187371 },
} as const;

export const ambientFooterVideo = {
  src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260901_122529_931c22c8-8d2d-47c0-ad51-b97f56a91e42.mp4",
  poster: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4f690bd1-881a-4192-82f2-d714d34c8fb9.png",
} as const;

export const directBookingUrl = "https://bookone.io/Krushnakunj-Holiday-Nagaon-Alibag?bookingEngine=true";

export const heroHighlights = [
  ["Farmhouse stay", "AC and non-AC rooms"],
  ["Poolside days", "Pool, garden and rain dance"],
  ["Near the beach", "Nagaon sand and sunsets"],
] as const;

export const resortStoryQuote =
  "Where the palms lean toward the Arabian Sea and the evening bonfire gathers old stories, Krushnakunj opens its garden gate to slow Konkan days";

export const roomCatalog = [
  { id: "studio", name: "Studio Standard", ac: false, sleeps: 2, beds: "1 double bed", description: "A simple room for up to two guests.", image: "pdf/room-bedroom-03.jpg" },
  { id: "std-deluxe", name: "Standard Deluxe", ac: false, sleeps: 4, beds: "1 double bed, 2 futons", description: "Extra sleeping space for a small family or group.", image: "pdf/room-multiple-beds-01.jpg" },
  { id: "std-deluxe-ac", name: "Standard Deluxe AC", ac: true, sleeps: 5, beds: "2 double beds", description: "An air-conditioned option with two double beds for up to five guests.", image: "pdf/room-bedroom-ac-01.jpg" },
  { id: "family-ac", name: "Family Deluxe AC", ac: true, sleeps: 5, beds: "2 double beds, 1 futon", description: "An air-conditioned family room with two double beds and a futon.", image: "pdf/room-bedroom-ac-02.jpg" },
  { id: "family", name: "Family Deluxe", ac: false, sleeps: 6, beds: "2 king beds", description: "The largest listed non-AC option, with two king beds.", image: "pdf/room-bedroom-02.jpg" },
] as const;

export const resortExperiences = [
  { title: "Celebrations and events", text: "A garden setting for weddings, birthdays, get-togethers and corporate parties.", iconKey: "garden" },
  { title: "Rain dance", text: "Music, sprinklers and the whole group on the floor.", iconKey: "rain" },
  { title: "Bonfire nights", text: "Warm light, songs and late conversations.", iconKey: "fire" },
  { title: "Konkani food", text: "Fresh, homemade Konkani delicacies with authentic coastal flavours, alongside vegetarian and non-vegetarian meals.", iconKey: "food" },
  { title: "Live fishing", text: "A quiet hour with a rod and a little patience.", iconKey: "fish" },
  { title: "Sports and recreation", text: "Badminton, volleyball, football, cricket and indoor carrom for friendly group games.", iconKey: "cricket" },
  { title: "Kids and garden", text: "A play area and open greenery to run around in.", iconKey: "garden" },
] as const;

export const resortAmenities = [
  "Swimming pool",
  "Jacuzzi",
  "Garden",
  "Parking",
  "Free Wi-Fi",
  "Music",
  "Play area",
  "Bonfire",
  "Rain dance",
  "Badminton",
  "Volleyball",
  "Football",
  "Carrom",
] as const;

/** Photo paths live in photos.json. */
export const nearbyAttractions: { name: string; note: string; image: string }[] = [
  { name: "Nagaon Beach", note: "Water sports and sunsets, minutes away", image: "attractions/nagaon-beach-sunset.jpg" },
  { name: "Kashid Beach", note: "On the Alibaug–Murud road", image: "attractions/kashid-beach-sunset.jpg" },
  { name: "Alibaug Beach", note: "Sunsets and a 400-year-old Ganesh temple", image: "attractions/parasailing-over-sea.jpg" },
  { name: "Kolaba Fort", note: "Sea fort just off the Alibaug shore", image: "attractions/sea-fort-lighthouse.jpg" },
  { name: "Murud Janjira", note: "The island fort with 23 bastions", image: "attractions/fort-ruins-greenery.jpg" },
  { name: "Kanakeshwar Forest", note: "Dense forest and cool hill air", image: "attractions/forest-waterfall.jpg" },
  { name: "Kihim Beach", note: "Clear water and a green shoreline", image: "attractions/tree-lined-beach.jpg" },
  { name: "Revdanda Beach", note: "A favourite for beach camping", image: "attractions/coastal-fort-wall.jpg" },
  { name: "Birla Temple", note: "Hilltop temple, open 6 am to 9 pm", image: "attractions/birla-temple-night.jpg" },
  { name: "Datta Mandir, Chaul", note: "Old hill temple of the region", image: "attractions/chaul-datta-mandir-collage.jpeg" },
  { name: "Rameshwar Temple, Chaul", note: "Ancient Shiva temple in Revdanda", image: "attractions/red-white-temple.webp" },
  { name: "Shitladevi Mandir", note: "Temple listed among nearby places in the resort overview", image: "attractions/shitladevi-mandir.jpg" },
  { name: "Ganpati Mandir", note: "Temple listed among nearby places in the resort overview", image: "attractions/ganpati-mandir.jpg" },
];

export const siteNavigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/rooms/", label: "Rooms" },
  { href: "/experiences/", label: "Experiences" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/attractions/", label: "Attractions" },
  { href: "/contact/", label: "Contact" },
];

export const guestAudiences = [
  { title: "Families", text: "Rooms that sleep up to six, a garden and a play area for the children." },
  { title: "Friends", text: "Rain dance, music, cricket turf and a bonfire to end the day." },
  { title: "Couples", text: "A quiet farmhouse stay a short drive from Nagaon Beach." },
];

export const travelDirections = [
  { title: "By road", text: "We are on the Alibaug–Murud Road at Palav Phata, before the HP petrol pump." },
  { title: "By ferry", text: "From Mumbai, sail from the Gateway of India to Mandwa, then continue by road. Check monsoon timings." },
  { title: "By train", text: "Pen is a nearby railway station. Continue to Nagaon by road." },
];

export const frequentlyAskedQuestions = [
  { q: "What does a night cost?", a: "Tariffs change with dates, room and group size. Send your dates and we will share the rate." },
  { q: "How do I book?", a: "Select Book now to check availability and continue through our online booking engine. You can also call or WhatsApp us with questions." },
  { q: "How far is the beach?", a: "Nagaon Beach is a short drive, about 2 km away." },
  { q: "Is food available?", a: "Yes. The in-house kitchen serves local and international dishes. Tell us your group size and preferences when you enquire." },
  { q: "What are the check-in and check-out times?", a: "Please confirm the timings for your dates when you book." },
  { q: "What should I carry?", a: "A government photo ID for the adults, swimwear for the pool and light cotton clothes." },
];
