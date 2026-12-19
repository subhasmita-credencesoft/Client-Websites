import { buildPageMetadata, PageSchema } from "@/lib/seo";
import { Icon } from "@iconify/react";
import { AMENITY_CATEGORIES, IMAGES } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./page.module.css";

const page = {
  title: "Amenities | Sai Shakti Guest House Bhubaneswar",
  description:
    "Discover Wi-Fi, AC rooms, parking, room service, housekeeping, laundry, power backup and other amenities at Sai Shakti Guest House.",
  path: "/amenities",
  label: "Amenities",
  keywords: ["guest house with free parking Bhubaneswar","AC rooms with Wi-Fi"],
  image: IMAGES.interior,
};

export const metadata = buildPageMetadata(page);

export default function AmenitiesPage() {
  return (
    <>
      <PageSchema {...page} />

      <SubPageHero
        eyebrow="Amenities"
        heading="Amenities & Facilities"
        subheading="Everything you need for a comfortable stay"
        image={IMAGES.interior}
        imageAlt="Amenities & Facilities"
      />

      <section className={`section ${styles.section}`}>
        <div className="container">
          <Reveal direction="depth">
            <div className={styles.introBanner}>
              <span className="eyebrow">Guest Comfort Directory</span>
              <p className={styles.intro}>
                At Sai Shakti Guest House, we focus on providing essential
                facilities that make travelling simpler and more comfortable.
                Whether you are staying overnight or spending several days in
                Bhubaneswar, our guest services are designed to support a
                convenient stay.
              </p>
            </div>
          </Reveal>

          <div className={styles.categories}>
            {AMENITY_CATEGORIES.map((category, cIdx) => {
              const isDark = cIdx % 2 === 1;
              return (
                <Reveal key={category.title} direction="depth" delay={60}>
                  <div
                    className={`${styles.categoryBand} ${
                      isDark ? styles.bandDark : styles.bandLight
                    }`.trim()}
                  >
                    <div className={styles.catHeader}>
                      <div>
                        <span
                          className={isDark ? "eyebrowLight" : "eyebrow"}
                        >
                          Pillar {String(cIdx + 1).padStart(2, "0")}
                        </span>
                        <h2 className={styles.categoryTitle}>
                          {category.title}
                        </h2>
                      </div>
                      <p className={styles.categoryDesc}>
                        {category.description}
                      </p>
                    </div>

                    <div className={styles.grid}>
                      {category.items.map((item) => (
                        <TiltCard
                          key={item.title}
                          max={6}
                          className={styles.card}
                        >
                          <div className={styles.iconBox} data-depth="2">
                            <Icon icon={item.icon} width={22} />
                          </div>
                          <h3 className={styles.cardTitle} data-depth="1">
                            {item.title}
                          </h3>
                          <p className={styles.cardDesc}>{item.description}</p>
                        </TiltCard>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
