import { buildPageMetadata, PageSchema } from "@/lib/seo";
import { FAQS, IMAGES } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import FAQSection from "@/components/sections/FAQSection";

const page = {
  title: "FAQs | Sai Shakti Guest House Bhubaneswar",
  description:
    "Find answers to frequently asked questions about Sai Shakti Guest House including location, rooms, amenities, check-in times and booking.",
  path: "/faq",
  label: "FAQs",
  keywords: ["Sai Shakti Guest House check-in time","room rates Bhubaneswar"],
  image: IMAGES.reception,
};

export const metadata = buildPageMetadata(page);

export default function FAQPage() {
  return (
    <>
      <PageSchema {...page} />

      <SubPageHero
        eyebrow="FAQs"
        heading="Frequently Asked Questions"
        subheading="Find answers to common questions about our guest house."
        image={IMAGES.reception}
        imageAlt="Frequently Asked Questions"
      />

      <FAQSection />
    </>
  );
}
