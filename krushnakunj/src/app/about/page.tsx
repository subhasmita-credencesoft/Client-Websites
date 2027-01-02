import type { Metadata } from "next";
import {
  BookingCallout,
  BrochureFeatureSection,
  EditorialSplitSection,
  GuestAudienceSection,
  PropertyStatsBand,
} from "@/components/sections/EditorialSections";
import PageBanner from "@/components/sections/PageBanner";
import PhotoCollectionSection from "@/components/sections/PhotoCollectionSection";
import photos from "@/content/photos.json";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About us"
        title="Our resort"
        intro="Elegant, serene and inviting, Krushnakunj Resort is a refined retreat in the peaceful landscapes of Alibag. From tranquil gardens and elegant suites to starlit dining and a refreshing pool, every detail is thoughtfully shaped for a peaceful, comfort-filled escape close to nature."
      />
      <EditorialSplitSection
        image={photos.pdf.property[2]}
        eyebrow="The place"
        title="Room to slow down"
        text="Five bedrooms and a shared living room, with a garden, swimming pool, jacuzzi and space for the whole group to settle in."
        href="/rooms/"
        ctaLabel="See rooms"
      />
      <EditorialSplitSection
        reversed
        tone="dark"
        image={photos.pdf.dining[0]}
        eyebrow="The table and the evenings"
        title="Food, fire and celebrations"
        text="Fresh homemade coastal food, bonfire evenings, rain dance and a garden setting for weddings, birthdays, get-togethers and corporate parties."
        href="/experiences/"
        ctaLabel="Things to do"
      />
      <BrochureFeatureSection path={photos.pdf.flyer} />
      <PhotoCollectionSection
        eyebrow="At the property"
        title="Reception and resort spaces"
        paths={[...photos.pdf.property, ...photos.pdf.lobby]}
        altPrefix="Reception and lobby at Krushnakunj Resort"
      />
      <PhotoCollectionSection
        eyebrow="Parking"
        title="Parking at the resort"
        paths={photos.pdf.parking}
        altPrefix="Parking at Krushnakunj Resort"
      />
      <PropertyStatsBand />
      <GuestAudienceSection />
      <BookingCallout />
    </>
  );
}
