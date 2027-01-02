import type { Metadata } from "next";
import { BookingCallout, TravelDirectionsSection } from "@/components/sections/EditorialSections";
import NearbyAttractionsSection from "@/components/sections/NearbyAttractionsSection";
import PageBanner from "@/components/sections/PageBanner";

export const metadata: Metadata = { title: "Attractions" };

export default function AttractionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Attractions"
        title="Around Nagaon"
        intro="Beaches, sea forts, forest walks and old temples within reach of your stay."
      />
      <NearbyAttractionsSection />
      <TravelDirectionsSection />
      <BookingCallout />
    </>
  );
}
