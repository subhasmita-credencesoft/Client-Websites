import { buildPageMetadata, PageSchema } from "@/lib/seo";
import { IMAGES } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import ContactSection from "@/components/sections/ContactSection";

const page = {
  title: "Contact Sai Shakti Guest House Bhubaneswar | Book Direct",
  description:
    "Contact Sai Shakti Guest House in Saheed Nagar, Bhubaneswar for room availability, reservations, directions and direct booking assistance.",
  path: "/contact",
  label: "Contact",
  keywords: ["Sai Shakti Guest House phone number","direct room booking Saheed Nagar"],
  image: IMAGES.interior,
};

export const metadata = buildPageMetadata(page);

export default function ContactPage() {
  return (
    <>
      <PageSchema {...page} />

      <SubPageHero
        eyebrow="Contact Us"
        heading="Contact Sai Shakti Guest House"
        subheading="Planning a stay in Bhubaneswar? Contact our team for room availability, rates and reservation assistance."
        image={IMAGES.interior}
        imageAlt="Contact Sai Shakti Guest House"
      />

      <ContactSection />
    </>
  );
}
