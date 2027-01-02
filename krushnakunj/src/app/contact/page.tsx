import type { Metadata } from "next";
import { FaqSection, LocationMapSection } from "@/components/sections/EditorialSections";
import PageBanner from "@/components/sections/PageBanner";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact"
        title="Contact us"
        intro="Call or email the resort for questions about your stay, or use the booking link to check availability."
      />
      <LocationMapSection />
      <FaqSection />
    </>
  );
}
