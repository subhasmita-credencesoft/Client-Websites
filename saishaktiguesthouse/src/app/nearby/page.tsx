import { buildPageMetadata, PageSchema } from "@/lib/seo";
import { Icon } from "@iconify/react";
import { IMAGES, SITE_CONFIG } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import NearbyPlaces from "@/components/sections/NearbyPlaces";
import Reveal from "@/components/common/Reveal";
import styles from "./page.module.css";

const page = {
  title: "Places to Visit Near Sai Shakti Guest House Bhubaneswar",
  description:
    "Explore popular attractions and landmarks near Sai Shakti Guest House including Saheed Nagar, Ekamra Haat, Lingaraj Temple and major Bhubaneswar destinations.",
  path: "/nearby",
  label: "Nearby places",
  keywords: ["Rama Devi Women?s University accommodation","Bhubaneswar Railway Station distance"],
  image: IMAGES.bhubaneswar,
};

export const metadata = buildPageMetadata(page);

export default function NearbyPage() {
  return (
    <>
      <PageSchema {...page} />

      <SubPageHero
        eyebrow="Nearby Places"
        heading="Explore Bhubaneswar"
        subheading="Sai Shakti Guest House is ideally located near popular attractions and landmarks in Bhubaneswar."
        image={IMAGES.bhubaneswar}
        imageAlt="Explore Bhubaneswar"
      />

      <section className={styles.hubStrip}>
        <div className="container">
          <Reveal direction="depth">
            <div className={styles.hubCard}>
              <div className={styles.hubAddress}>
                <div className={styles.hubIcon}>
                  <Icon icon="lucide:compass" width={20} />
                </div>
                <div>
                  <span className={styles.hubLabel}>Starting Point</span>
                  <p className={styles.hubText}>{SITE_CONFIG.address.full}</p>
                </div>
              </div>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Open Directions
                <Icon icon="lucide:external-link" width={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <NearbyPlaces showAll />
    </>
  );
}
