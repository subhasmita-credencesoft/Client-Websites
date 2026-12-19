import { buildPageMetadata, PageSchema } from "@/lib/seo";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { ABOUT_PROMISES, IMAGES, SITE_CONFIG } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import LocationMap from "@/components/sections/LocationMap";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./page.module.css";

const page = {
  title: "About Sai Shakti Guest House | Guest House in Bhubaneswar",
  description:
    "Learn about Sai Shakti Guest House, a conveniently located guest house in Saheed Nagar offering comfortable accommodation in Bhubaneswar.",
  path: "/about",
  label: "About",
  keywords: ["guest house near Fancy Market","Saheed Nagar accommodation"],
  image: IMAGES.aboutBg,
};

export const metadata = buildPageMetadata(page);

export default function AboutPage() {
  return (
    <>
      <PageSchema {...page} />

      <SubPageHero
        eyebrow="About Us"
        heading="About Sai Shakti Guest House"
        subheading="Comfortable Hospitality in the Heart of Bhubaneswar"
        image={IMAGES.aboutBg}
        imageAlt="About Sai Shakti Guest House"
      />

      <section className={`section ${styles.storySection}`}>
        <div className="container">
          <Reveal direction="depth">
            <div className={styles.storyCard}>
              <div className={styles.storyCopy}>
                <p>
                  Sai Shakti Guest House offers convenient and value-focused
                  accommodation in Saheed Nagar, Bhubaneswar.
                </p>
                <p>
                  Located in an established part of the city, the property
                  provides travellers with easy access to transportation,
                  educational institutions, commercial areas, restaurants and
                  other important destinations.
                </p>
                <p>
                  Our goal is simple: provide guests with a comfortable place to
                  stay along with useful facilities and straightforward
                  hospitality.
                </p>
                <p>
                  Whether you are travelling alone, visiting with family,
                  arriving for business, attending an examination, visiting a
                  nearby institution or simply exploring Bhubaneswar, Sai Shakti
                  Guest House offers a practical base for your visit.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`section ${styles.promiseSection}`}>
        <div className="container">
          <Reveal direction="depth">
            <div className={styles.centerHead}>
              <span className="eyebrow">Our Values</span>
              <h2 className="heading-lg">Our Promise</h2>
            </div>
          </Reveal>

          <div className={styles.promiseGrid}>
            {ABOUT_PROMISES.map((item, idx) => (
              <Reveal key={item.label} direction="depth" delay={idx * 70}>
                <TiltCard max={7} className={styles.promiseCard}>
                  <span className={styles.promiseNum}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className={styles.promiseIcon} data-depth="2">
                    <Icon icon={item.icon} width={22} />
                  </div>
                  <h3 className={styles.promiseTitle}>{item.label}</h3>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.emeraldPanelSection}`}>
        <div className="container">
          <Reveal direction="depth">
            <div className={styles.propertyCard}>
              <div className={styles.propertyHeader}>
                <div>
                  <h2 className={styles.propertyHeading}>
                    Property Information
                  </h2>
                </div>
                <a href={`tel:${SITE_CONFIG.phone}`} className="btn-gold">
                  <Icon icon="lucide:phone" width={15} />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Address</span>
                  <span className={styles.infoValue}>
                    {SITE_CONFIG.address.full}
                  </span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Phone</span>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className={styles.infoValue}
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Check-in</span>
                  <span className={styles.infoValue}>
                    {SITE_CONFIG.checkIn}
                  </span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Check-out</span>
                  <span className={styles.infoValue}>
                    {SITE_CONFIG.checkOut}
                  </span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Total Rooms</span>
                  <span className={styles.infoValue}>
                    {SITE_CONFIG.totalRooms}
                  </span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Property Type</span>
                  <span className={styles.infoValue}>
                    {SITE_CONFIG.propertyType}
                  </span>
                </div>
              </div>

              <div className={styles.planBlock}>
                <h3 className={styles.planTitle}>Plan Your Stay</h3>
                <p className={styles.planCopy}>
                  Ready to experience Sai Shakti Guest House? Contact us for
                  room availability and the best rates.
                </p>
                <div className={styles.planActions}>
                  <Link href="/contact" className="btn-gold">
                    <Icon icon="lucide:calendar-check" width={15} />
                    Book Your Stay
                  </Link>
                  <a href={`tel:${SITE_CONFIG.phone}`} className="btn-glass">
                    <Icon icon="lucide:phone" width={15} />
                    Call Us
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <LocationMap />
    </>
  );
}
