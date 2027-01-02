import type { Metadata } from "next";
import { BookingCallout, EditorialSplitSection, GuestAudienceSection } from "@/components/sections/EditorialSections";
import ExperiencesSection from "@/components/sections/ExperiencesSection";
import PageBanner from "@/components/sections/PageBanner";
import PhotoCollectionSection from "@/components/sections/PhotoCollectionSection";
import photos from "@/content/photos.json";

export const metadata: Metadata = { title: "Experiences" };

export default function ExperiencesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Experiences"
        title="Things to do"
        intro="Plenty for a long afternoon and a late night, without leaving the property."
      />
      <ExperiencesSection />
      <EditorialSplitSection
        tone="dark"
        image={photos.pdf.food[0]}
        eyebrow="Dining"
        title="Fresh Konkani food"
        text="Fresh, homemade Konkani delicacies with authentic coastal flavours. Vegetarian and non-vegetarian meals are available; share your group size and food preferences when you enquire."
        href="/contact/"
        ctaLabel="Ask about meals"
      />
      <PhotoCollectionSection
        eyebrow="At the property"
        title="Pool, rain dance and sports"
        paths={[...photos.pdf.pool, photos.pdf.rainDance, photos.pdf.sports]}
        altPrefix="Pool, rain dance and sports at Krushnakunj"
      />
      <PhotoCollectionSection
        eyebrow="Gather together"
        title="Events and celebrations"
        paths={photos.pdf.events}
        altPrefix="Celebration and event at Krushnakunj"
      />
      <PhotoCollectionSection
        eyebrow="Food and dining"
        title="Meals at Krushnakunj"
        paths={[...photos.pdf.food, ...photos.pdf.dining]}
        altPrefix="Food and dining at Krushnakunj"
      />
      <GuestAudienceSection />
      <BookingCallout />
    </>
  );
}
