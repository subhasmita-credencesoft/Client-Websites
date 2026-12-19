import React from 'react';

import SeoHead from '@/components/SeoHead';
import {
  buildFaqSchema,
  buildHotelSchema,
  buildWebsiteSchema,
} from '@/utils/seo';
import {
  Hero,
  BookingWidget,
  Highlights,
  About,
  Rooms,
  Amenities,
  // Events,
  Nearby,
  Gallery,
  FaqSection,
  Contact,
} from '@/components';

export default function Home() {
  return (
    <>
      <SeoHead
        title="Hotel Pearl Paradise Puri | Hotel Near Puri Beach & Jagannath Temple"
        description="Hotel Pearl Paradise offers 28 comfortable AC rooms with free Wi-Fi, hot water, and parking near Puri Beach (5 min walk) and Shree Jagannath Temple (3.5 km) in Baliapanda, Puri, Odisha."
        path="/"
        image="/homehero1.jpg"
        schemas={[buildHotelSchema(), buildWebsiteSchema(), buildFaqSchema()]}
      />

      <Hero />
      <div className="hidden md:block relative z-10 mx-auto md:-mt-12 w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <BookingWidget />
      </div>
      <Highlights />
      <About />
      <Rooms />
      <Amenities />
      {/* <Events /> */}
      <Nearby />
      <Gallery />
      <FaqSection />
      <Contact />
    </>
  );
}
