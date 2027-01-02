import type { Metadata } from "next";
import { BookingCallout } from "@/components/sections/EditorialSections";
import GallerySection from "@/components/sections/GallerySection";
import PageBanner from "@/components/sections/PageBanner";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageBanner eyebrow="Gallery" title="Photos" intro="Tap any photo to see it full screen." />
      <GallerySection />
      <BookingCallout />
    </>
  );
}
