import { buildPageMetadata, PageSchema } from "@/lib/seo";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { IMAGES, SITE_CONFIG } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import RoomsSection from "@/components/sections/RoomsSection";
import Reveal from "@/components/common/Reveal";
import styles from "./page.module.css";

const page = {
  title: "Double & Triple AC Rooms | Sai Shakti Guest House Bhubaneswar",
  description:
    "Compare double and triple AC rooms in Saheed Nagar, Bhubaneswar, with private bathrooms and free Wi-Fi. Ask about rates for your dates.",
  path: "/rooms",
  label: "Rooms",
  keywords: ["double bed AC room Bhubaneswar","triple bed AC room Saheed Nagar"],
  image: IMAGES.doubleRoom,
};

export const metadata = buildPageMetadata(page);

export default function RoomsPage() {
  return (
    <>
      <PageSchema {...page} />

      <SubPageHero
        eyebrow="Accommodation"
        heading="Comfortable Rooms in Saheed Nagar"
        subheading="Choose a double or triple AC room with free Wi-Fi and a private bathroom in Bhubaneswar."
        image={IMAGES.doubleRoom}
        imageAlt="Comfortable Rooms in Saheed Nagar"
      />

      <RoomsSection isStandalonePage />

      <section className={`section ${styles.compareSection}`}>
        <div className="container">
          <Reveal direction="depth">
            <div className={styles.tariffCard}>
              <h2 className={styles.tariffHeading}>Important Information</h2>
              <p className={styles.tariffCopy}>
                Room rates vary depending on dates, room category, occupancy,
                offers and availability. Contact us directly for the best
                available rate for your stay dates.
              </p>

              <div className={styles.tariffActions}>
                <a href={`tel:${SITE_CONFIG.phone}`} className="btn-gold">
                  <Icon icon="lucide:phone" width={15} />
                  Call for Best Rate
                </a>
                <Link href="/contact" className="btn-glass">
                  <Icon icon="lucide:mail" width={15} />
                  Send Enquiry
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
