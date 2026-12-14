export interface Faq {
  q: string;
  a: string;
}

export function getFaqs(phone: string): Faq[] {
  return [
    { q: 'Where is Aurevon Grand Hotel?', a: '2nd Floor, Plot No-380/2465, near Biju Patnaik State Police Academy, AIIMS Road, Patrapada, Bhubaneswar, Odisha 751019.' },
    { q: 'How far is the airport and the railway station?', a: 'Both are across the city. Allow roughly 30 to 45 minutes by cab, depending on traffic. Ask the front desk about a pick-up or a cab.' },
    { q: 'Is the hotel near AIIMS Bhubaneswar?', a: 'Yes. AIIMS Road leads to AIIMS Bhubaneswar, and the hotel is on this road in Patrapada. Ask the front desk for exact directions.' },
    { q: 'What are the room rates?', a: 'Rates vary by date and room. Call or WhatsApp us with your dates and we will confirm the current rate.' },
    { q: 'What are the check-in and check-out times?', a: 'Please confirm check-in and check-out times when you book. Early check-in and late check-out depend on availability and may be charged.' },
    { q: 'What ID do I need?', a: 'Guests must be over 18 and carry a valid government photo ID. Please ask about couple and local-guest policies when you book.' },
    { q: 'What is in the room?', a: 'Rooms are air-conditioned with Wi-Fi and a TV. Ask the front desk if you need something specific for your stay.' },
    { q: 'Is breakfast included?', a: 'Whether breakfast is included depends on your rate and booking channel, so please confirm when you book.' },
    { q: 'Can you help with cabs and sightseeing?', a: 'Ask the front desk about cabs for the station, the airport and day trips to Lingaraj, the caves, Dhauli, Puri and Konark. Charges apply.' },
    { q: 'Can I host a small event or meeting?', a: 'Call us with your dates and guest count and we will advise on availability and rates.' },
    { q: 'Are there extra charges on festival dates?', a: 'Peak-date tariffs can apply around Durga Puja, Diwali, Rath Yatra, Christmas and New Year. Ask for the full rate before you confirm.' },
    { q: 'How do I book?', a: `Click Book Now on any room page to continue directly to our BookOne booking engine, or call ${phone}.` },
  ];
}
