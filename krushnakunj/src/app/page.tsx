import HomeHero from "@/components/home/HomeHero";
import ResortHighlights from "@/components/home/ResortHighlights";
import ResortStory from "@/components/home/ResortStory";
import RoomExplorer from "@/components/rooms/RoomExplorer";
import {
  BookingCallout,
  EditorialSplitSection,
  PropertyStatsBand,
  TravelDirectionsSection,
} from "@/components/sections/EditorialSections";
import ExperiencesSection from "@/components/sections/ExperiencesSection";
import GallerySection from "@/components/sections/GallerySection";
import NearbyAttractionsSection from "@/components/sections/NearbyAttractionsSection";
import photos from "@/content/photos.json";

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/webp"
        href="/photos/resort-exterior-night.webp"
        fetchPriority="high"
      />
      <HomeHero />
      <ResortStory />
      <PropertyStatsBand />
      <ResortHighlights />
      <EditorialSplitSection
        image={photos.about[0]}
        eyebrow="About us"
        title="A garden stay by the sea"
        text="Krushnakunj Resort is a peaceful retreat near Nagaon Beach, with rooms, garden space and a pool for families and groups."
        href="/about/"
        ctaLabel="Read our story"
      />
      <RoomExplorer limit={3} />
      <ExperiencesSection />
      <GallerySection limit={8} />
      <NearbyAttractionsSection limit={3} />
      <TravelDirectionsSection />
      <BookingCallout />
    </>
  );
}
