import {
  buildPageMetadata,
  buildHotelSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import Welcome from "@/components/sections/Welcome";
import RoomsSection from "@/components/sections/RoomsSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import AmenitiesPreview from "@/components/sections/AmenitiesPreview";
import LocationMap from "@/components/sections/LocationMap";
import NearbyPlaces from "@/components/sections/NearbyPlaces";
import GallerySection from "@/components/sections/GallerySection";
import Testimonials from "@/components/sections/Testimonials";
import FAQSection from "@/components/sections/FAQSection";
import BookingCTA from "@/components/sections/BookingCTA";

export const metadata = buildPageMetadata({
  path: "/",
  label: "Home",
  title: "Sai Shakti Guest House Bhubaneswar | Rooms in Saheed Nagar",
  description: "Stay near Fancy Market in Saheed Nagar, Bhubaneswar. Sai Shakti Guest House offers double and triple AC rooms, free Wi-Fi and parking. Call for rates.",
  keywords: ["budget guest house in Bhubaneswar", "AC rooms near Fancy Market"],
});

export default function HomePage() {
  const hotelJsonLd = buildHotelSchema();
  const websiteJsonLd = buildWebSiteSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Hero />
      <Welcome />
      <RoomsSection />
      <WhyChooseUs />
      <AmenitiesPreview />
      <LocationMap />
      <NearbyPlaces />
      <GallerySection />
      <Testimonials />
      <FAQSection />
      <BookingCTA />
    </>
  );
}
