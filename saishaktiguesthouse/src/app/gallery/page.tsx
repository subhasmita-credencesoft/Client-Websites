import { buildPageMetadata, PageSchema } from "@/lib/seo";
import { IMAGES } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import GallerySection from "@/components/sections/GallerySection";

const page = {
  title: "Gallery | Sai Shakti Guest House Bhubaneswar",
  description:
    "Browse photos of Sai Shakti Guest House rooms, facilities and surroundings in Saheed Nagar, Bhubaneswar.",
  path: "/gallery",
  label: "Gallery",
  keywords: ["Sai Shakti Guest House photos","AC room pictures"],
  image: IMAGES.exterior,
};

export const metadata = buildPageMetadata(page);

export default function GalleryPage() {
  return (
    <>
      <PageSchema {...page} />

      <SubPageHero
        eyebrow="Gallery"
        heading="Discover Sai Shakti Guest House"
        subheading="Take a closer look at our rooms, facilities and surroundings."
        image={IMAGES.exterior}
        imageAlt="Discover Sai Shakti Guest House"
      />

      <GallerySection />
    </>
  );
}
