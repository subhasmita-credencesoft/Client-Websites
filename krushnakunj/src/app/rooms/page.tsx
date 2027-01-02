import type { Metadata } from "next";
import RoomExplorer from "@/components/rooms/RoomExplorer";
import { BookingCallout, FaqSection } from "@/components/sections/EditorialSections";
import PageBanner from "@/components/sections/PageBanner";

export const metadata: Metadata = { title: "Rooms" };

export default function RoomsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Rooms"
        title="Our rooms"
        intro="Live room availability, rates, facilities and property gallery directly from our booking system."
      />
      <RoomExplorer detailed embedded />
      <FaqSection />
      <BookingCallout />
    </>
  );
}
