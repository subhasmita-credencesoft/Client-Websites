import { PolicyItem } from '@/types';
import { ROOMS } from '@/modules/stay';
import { PROPERTY_FACTS, SITE } from '@/config';

const lowestRoomPrice = Math.min(...ROOMS.map((r) => r.price)).toLocaleString('en-IN');

export const HOME_FAQS: PolicyItem[] = [
  {
    question: 'Where is Baibhab Resorts & Conventions located?',
    answer:
      'We are located right on National Highway 16 at Phulnakhara, the midpoint between Bhubaneswar and Cuttack in Odisha, India. The resort sits about 15–18 km from both city centres.',
  },
  {
    question: 'What room types does the resort offer?',
    answer:
      `We offer Deluxe Rooms and Premium Rooms, with rates starting at ₹${lowestRoomPrice} per night. Every room includes high-speed Wi-Fi, free parking, a work desk, TV, electric kettle, and room service.`,
  },
  {
    question: 'Can Baibhab Resorts host weddings and large events?',
    answer:
      `Yes. We host weddings, receptions, corporate conferences and social celebrations for up to ${PROPERTY_FACTS.maxEventGuests} guests across banquet halls, open-air lawns and executive boardrooms.`,
  },
  {
    question: 'Is parking available for guests and event attendees?',
    answer:
      `Yes, we provide free parking for ${PROPERTY_FACTS.parkingVehicles} vehicles along with dedicated driver rest areas, making arrival effortless for large wedding and corporate gatherings.`,
  },
  {
    question: 'How do I book a room or plan an event?',
    answer:
      `Call us at ${SITE.phoneReservations}, message us on WhatsApp, or use the booking and contact forms on this website. Our team responds within 24 hours for event proposals.`,
  },
  {
    question: 'Does the resort have an in-house restaurant?',
    answer:
      'Yes. Fusion Bites, our multi-cuisine restaurant, serves Odia, North and South Indian and Continental fare, and our catering team handles pure-veg menus, live counters and dietary preferences.',
  },
  {
    question: 'Is Baibhab Resorts close to hospitals and schools?',
    answer:
      'Yes — IMS & SUM Hospital Campus II is about 1 km away on NH-16, DPS Kalinga and EAST are within 3 km, and we sit between Bhubaneswar and Cuttack for weddings and events.',
  },
];

export const STAY_FAQS: PolicyItem[] = [
  {
    question: 'What are the check-in and check-out times?',
    answer:
      `Check-in is from ${PROPERTY_FACTS.checkinWindow}, and check-out is from ${PROPERTY_FACTS.checkoutWindow}. Late check-out is available on request, subject to availability.`,
  },
  {
    question: 'Are breakfast and Wi-Fi included in the room rate?',
    answer:
      'Every room includes high-speed Wi-Fi and free on-site parking. Please confirm meal plan and breakfast inclusions during booking via BookOne or our reservations desk.',
  },
  {
    question: 'What amenities are provided inside the rooms?',
    answer:
      'Rooms come with a private bathroom, TV, work desk, electric kettle, wardrobe and complimentary toiletries for a comfortable and relaxing stay.',
  },
  {
    question: 'Is parking free for hotel guests?',
    answer:
      `Yes, free parking for ${PROPERTY_FACTS.parkingVehicles} vehicles is available to all guests, along with driver rest areas for outstation travellers.`,
  },
  {
    question: 'Can I book a block of rooms for a wedding or event?',
    answer:
      'Absolutely. We offer group booking rates with dedicated floors and coordinated check-in for wedding parties. Inquire via our group booking desk.',
  },
  {
    question: 'Can I cancel or modify my room booking?',
    answer:
      'Cancellations and modifications are handled per our cancellation policy, which you can review on the cancellation policy page or by contacting our reservations team.',
  },
  {
    question: 'Is Baibhab Resorts a comfortable hotel option in Phulnakhara?',
    answer:
      'Our Premium and Deluxe Rooms deliver a comfortable stay in Phulnakhara, Bhubaneswar, with free parking, high-speed Wi-Fi and 24/7 room service at transparent rates.',
  },
];

export const DINING_FAQS: PolicyItem[] = [
  {
    question: 'What cuisines does the restaurant serve?',
    answer:
      'Our multi-cuisine restaurant serves authentic Odia food alongside North Indian, South Indian and Continental dishes, with live counters and in-house preparation.',
  },
  {
    question: 'Do you offer pure-veg and Jain catering for events?',
    answer:
      'Yes. Our catering team prepares pure-vegetarian and Jain menus on request, alongside custom multi-cuisine buffets for weddings, corporate events and banquets.',
  },
  {
    question: 'Can you handle live counters and themed food stations?',
    answer:
      'Yes. We arrange live counters for chaat, dosa, pasta, grills and desserts, and can theme menus around your event or celebration.',
  },
  {
    question: 'How many guests can Fusion Bites catering serve?',
    answer:
      `Our in-house kitchen caters from intimate gatherings of 50 guests up to large events of ${PROPERTY_FACTS.maxEventGuests} guests across our banquet halls and lawns.`,
  },
  {
    question: 'Do you accommodate dietary restrictions?',
    answer:
      'Yes, we accommodate Jain, vegan, gluten-free and custom dietary requirements. Please share your preferences with the catering team at the time of booking.',
  },
  {
    question: 'Can I have a menu tasting before finalizing?',
    answer:
      'Yes. Menu tastings are available for event bookings, so you can sample and finalize the spread before your special day.',
  },
];

export const EVENTS_FAQS: PolicyItem[] = [
  {
    question: 'What types of events does Baibhab Resorts host?',
    answer:
      'We host weddings and social celebrations, corporate conferences and MICE events, product launches, seminars, exhibitions and private parties of every scale.',
  },
  {
    question: 'What is the maximum capacity for an event?',
    answer:
      `Our venues accommodate up to ${PROPERTY_FACTS.maxEventGuests} guests across the Royal Imperial Hall, Grand Green Lawn, Executive Boardroom and Mangal Mini Hall, with flexible layouts.`,
  },
  {
    question: 'Do you provide decoration for events?',
    answer:
      'Yes. We have a flexible decorator policy — you can use our in-house styling team or bring in your own empaneled decorators to design the space.',
  },
  {
    question: 'Is outside catering allowed at the venue?',
    answer:
      'We recommend our in-house multi-cuisine kitchen, but for specific requirements please speak with our events team to check what is permitted for your booking.',
  },
  {
    question: 'How far in advance should I book an event venue?',
    answer:
      'For peak wedding and festive dates we recommend booking 6–12 months ahead. Corporate events can often be confirmed within a few weeks.',
  },
  {
    question: 'How do I get a custom event proposal?',
    answer:
      'Fill in our event inquiry form or call us — our team sends a tailored proposal with venue, catering and room-inventory options within 24 hours.',
  },
  {
    question: 'Do you have a banquet hall for weddings in Phulnakhara?',
    answer:
      'Yes — the Royal Imperial Hall and Mangal Mini Hall host wedding functions, and the Grand Green Lawn is ideal for receptions, all at our Phulnakhara property between Bhubaneswar and Cuttack.',
  },
];

export const VENUES_FAQS: PolicyItem[] = [
  {
    question: 'Which venue suits a wedding with around 500 guests?',
    answer:
      'The Royal Imperial Hall and Grand Green Lawn both comfortably host weddings of 500+ guests, with indoor and open-air options depending on your preference.',
  },
  {
    question: 'Is there weather backup for outdoor lawn events?',
    answer:
      'Yes. Every outdoor booking includes a weather-backup plan so your event proceeds smoothly with alternate indoor arrangements.',
  },
  {
    question: 'What seating layouts are available?',
    answer:
      'We offer theater, cluster, U-shape, classroom and floating layouts, so you can match the room configuration to the nature of your gathering.',
  },
  {
    question: 'Do the venues include AV equipment?',
    answer:
      'Yes. Conference rooms include high-definition projection screens and premium sound systems, and can be upgraded with additional AV on request.',
  },
  {
    question: 'Can I visit the venues before booking?',
    answer:
      'Yes, we welcome site visits. Contact our events team to schedule a walkthrough of the halls, lawns and boardrooms at a time that suits you.',
  },
];

export const WEDDINGS_FAQS: PolicyItem[] = [
  {
    question: 'Do you provide bridal and groom dressing suites?',
    answer:
      'Yes. We offer dedicated bridal and groom dressing suites so the wedding party can prepare comfortably at the venue before the ceremony.',
  },
  {
    question: 'Can I bring my own wedding decorator?',
    answer:
      'Yes. We have a flexible decorator policy, letting you choose between our in-house styling team and your own empaneled decorators.',
  },
  {
    question: 'Do you serve authentic Odia wedding menus?',
    answer:
      'Yes. We specialize in authentic Odia marriage feast menus, and also offer custom multi-cuisine buffets for Sangeet, Mehendi, and reception functions.',
  },
  {
    question: 'Can wedding guests stay overnight at the resort?',
    answer:
      'Yes. We maintain dedicated room inventory for overnight guest accommodation, with group booking rates and coordinated check-in for wedding parties.',
  },
  {
    question: 'Can we host multiple functions across the day?',
    answer:
      'Yes. The resort layout supports a full day of functions — Mehendi, Sangeet, ceremony and reception — across indoor halls and outdoor lawns.',
  },
];

export const CORPORATE_FAQS: PolicyItem[] = [
  {
    question: 'What audio-visual equipment is available?',
    answer:
      'Our conference venues include high-definition projection screens, premium sound systems, wired and wireless microphones and flexible stage configurations.',
  },
  {
    question: 'Is high-speed Wi-Fi available for event attendees?',
    answer:
      'Yes. We provide a dedicated high-speed Wi-Fi network for event attendees, suitable for hybrid meetings, live streaming and heavy concurrent usage.',
  },
  {
    question: 'What capacity do the conference rooms support?',
    answer:
      'The Executive Boardroom and banquet halls support from intimate board meetings up to full-scale AGMs and seminars of several hundred delegates.',
  },
  {
    question: 'Can you arrange breakout meeting zones?',
    answer:
      'Yes. We configure breakout zones and multiple meeting rooms so you can split sessions, hold parallel tracks and manage private deliberations.',
  },
  {
    question: 'Do you offer corporate day packages?',
    answer:
      'Yes. We bundle venue, tea/coffee breaks, buffet lunch and AV into day packages, and offer special rates for corporate bulk bookings.',
  },
];

export const GALLERY_FAQS: PolicyItem[] = [
  {
    question: 'Are the photos in the gallery from the actual resort?',
    answer:
      'Yes. All photos are taken at Baibhab Resorts & Conventions and show our real rooms, banquet halls, lawns, entrance and amenities.',
  },
  {
    question: 'Can I see the venue in person before booking?',
    answer:
      'Absolutely. We recommend a site visit to walk through the halls, lawns and rooms. Contact our team to schedule one.',
  },
  {
    question: 'Do you have photos of past weddings and events?',
    answer:
      'Yes — our gallery includes real event coverage, and our social media channels feature fresh photos from weddings, corporate events and stays.',
  },
];

export const AMENITIES_FAQS: PolicyItem[] = [
  {
    question: 'How many vehicles can park at the resort?',
    answer:
      `We offer free parking for ${PROPERTY_FACTS.parkingVehicles} vehicles, plus dedicated driver rest areas, so wedding and corporate gatherings park with ease.`,
  },
  {
    question: 'Do you have power backup?',
    answer:
      'Yes. The resort has full power backup so your events and stays continue without interruption even during outages.',
  },
  {
    question: 'Is the resort secure?',
    answer:
      'Yes. We maintain 24/7 on-site security with CCTV coverage across the property for the safety of guests and their vehicles.',
  },
  {
    question: 'Is Wi-Fi available throughout the property?',
    answer:
      'Yes. High-speed Wi-Fi is available in guest rooms and throughout the event and dining areas.',
  },
];

export const OFFERS_FAQS: PolicyItem[] = [
  {
    question: 'Do event packages include venue, catering and rooms?',
    answer:
      'Yes. Our wedding and event packages bundle venue hire, in-house catering and guest-room inventory so you plan everything under one roof.',
  },
  {
    question: 'Can I customize a package?',
    answer:
      'Absolutely. Every package is tailored to your guest count, menu, décor and dates. Request a custom proposal and our team will price it within 24 hours.',
  },
  {
    question: 'Are there seasonal stay deals?',
    answer:
      'Yes. We run seasonal stay deals and festive offers throughout the year. Check the offers page for the latest packages and prices.',
  },
  {
    question: 'Do corporate bulk bookings get discounts?',
    answer:
      'Yes. We offer special rates for corporate bulk room bookings and multi-day conference packages.',
  },
  {
    question: 'How do I redeem an offer?',
    answer:
      'Book through the offer card link on this page, or contact our reservations team with the offer name to confirm availability and apply the package.',
  },
  {
    question: 'Do you have packages for family functions and birthday parties?',
    answer:
      'Yes — we bundle venue, catering and guest rooms for rice ceremonies, birthdays, reunions and wedding receptions, and offer special corporate bulk-booking rates.',
  },
];

export const CONTACT_FAQS: PolicyItem[] = [
  {
    question: 'What is the best way to contact the resort?',
    answer:
      `Call us at ${SITE.phoneReservations}, message us on WhatsApp, or use the contact form on this page. Our team is available 24/7 for support.`,
  },
  {
    question: 'How quickly do you respond to event inquiries?',
    answer:
      'We respond to all event inquiries within 24 hours with a tailored proposal covering venue, catering and room options.',
  },
  {
    question: 'Can I schedule a site visit?',
    answer:
      'Yes. Contact our team by phone or WhatsApp to book a walkthrough of our halls, lawns, rooms and amenities at a time that suits you.',
  },
  {
    question: 'Do you assist with airport or station pickup?',
    answer:
      'Yes. Pre-booked pickup from the airport and railway stations is available on request — please share your travel details when booking.',
  },
  {
    question: 'What are your support hours?',
    answer:
      'Our reservations and events teams are available 24/7 for phone and WhatsApp support, including on holidays.',
  },
];

export const LOCATION_FAQS: PolicyItem[] = [
  {
    question: 'How far is the resort from Bhubaneswar?',
    answer:
      'Baibhab Resorts is about 15 km from Bhubaneswar city centre — roughly a 25–30 minute drive via NH-16.',
  },
  {
    question: 'How far is the resort from Cuttack?',
    answer:
      'The resort is about 16 km from Cuttack railway station, about 25–30 minutes via NH-16.',
  },
  {
    question: 'How far is Biju Patnaik International Airport?',
    answer:
      'The airport is about 18 km away, a 30–35 minute drive along NH-16. Pre-booked airport pickup is available on request.',
  },
  {
    question: 'Is the resort on the main highway?',
    answer:
      'Yes. We sit directly on National Highway 16 at Phulnakhara, the midpoint between Bhubaneswar and Cuttack, making transit simple for out-of-town guests.',
  },
  {
    question: 'What attractions are nearby?',
    answer:
      'Nandankanan Zoological Park is about 14 km away, Barabati Stadium in Cuttack is 18 km away, Ocean World Water Park is 9.5 km away, State Museum Cuttack is 16 km away, local temples like Maa Rautanee Pitha are within 1 km, and Chandi Mandir is about 6 km away.',
  },
  {
    question: 'How far is Baibhab Resorts from SUM Hospital?',
    answer:
      'IMS & SUM Hospital Campus II is about 1 km from the resort right on NH-16, roughly 1–2 minutes by car. HCG Panda Cancer Hospital in Cuttack is about 6 km (10–15 minutes).',
  },
  {
    question: 'Which schools and colleges are near the resort?',
    answer:
      'DPS Kalinga (Adhalia) is about 3 km away, Eastern Academy of Science & Technology (EAST) is about 3 km, and St. Xavier\'s High School, Phulnakhara is about 2 km from the resort.',
  },
];

export const BLOG_FAQS: PolicyItem[] = [
  {
    question: 'Are Phulnakhara and Nakhara the same place?',
    answer:
      'Yes. Nakhara is simply another name locally used for Phulnakhara, the area on NH-16 between Bhubaneswar and Cuttack where the resort is located. Both names refer to the same stretch of the highway, so whether you search for "hotel near Phulnakhara" or "hotel near Nakhara," you will find the same area — and Baibhab Resorts & Conventions is right here.',
  },
  {
    question: 'Is Baibhab Resorts close to Phulnakhara and Nakhara?',
    answer:
      'Yes. The resort is located near the Phulnakhara flyover on NH-16, in the same area known as Nakhara. It sits directly on the Bhubaneswar–Cuttack highway, making it equally convenient from both cities — about 15 km from Bhubaneswar and 16 km from Cuttack.',
  },
  {
    question: 'How far is the hotel from Bhubaneswar and Cuttack?',
    answer:
      'About 15–18 km from both city centres, making it equally convenient from either side. Biju Patnaik International Airport is approximately 18 km away, roughly a 30–35 minute drive along NH-16. The midpoint location means guests avoid inner-city traffic while staying well-connected to both cities.',
  },
  {
    question: 'Does the hotel offer free parking?',
    answer:
      `Yes. Baibhab Resorts provides free parking for over ${PROPERTY_FACTS.parkingVehicles.replace('+', '')} vehicles, along with a dedicated driver rest area. This is especially useful for wedding and event guests driving in from Bhubaneswar, Cuttack or other parts of Odisha.`,
  },
  {
    question: 'Can I book a room and also enquire about an event?',
    answer:
      'Absolutely. You can book a room through our Stay page or via the BookOne booking engine, and send an event enquiry directly through our Contact page. Our team handles both room reservations and event planning, so you can coordinate everything in one place.',
  },
  {
    question: 'What room types are available and what do they cost?',
    answer:
      `We offer Deluxe Rooms (starting at ₹1,500 per night) and Premium Rooms (starting at ₹1,905 per night). Each room includes a private bathroom, TV, work desk, electric kettle, wardrobe and complimentary toiletries, plus high-speed Wi-Fi and free parking.`,
  },
  {
    question: 'Is the resort suitable for weddings and corporate events?',
    answer:
      `Yes. Baibhab Resorts & Conventions is a full events venue with banquet halls and open-air lawns that can host gatherings from intimate parties to celebrations of ${PROPERTY_FACTS.maxEventGuests} guests. We have the Royal Imperial Hall, Grand Green Lawn, Executive Boardroom and Mangal Mini Hall — all with flexible seating layouts and in-house catering.`,
  },
];
