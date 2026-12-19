import Link from "next/link";
import { Icon } from "@iconify/react";
import { NEARBY_PLACES } from "@/config/site";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./NearbyPlaces.module.css";

interface NearbyPlacesProps {
  showAll?: boolean;
}

export default function NearbyPlaces({ showAll = false }: NearbyPlacesProps) {
  const places = showAll ? NEARBY_PLACES : NEARBY_PLACES.slice(0, 6);

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        {!showAll && (
          <Reveal direction="depth">
            <div className={styles.headerSplit}>
              <div>
                <span className="eyebrow">Location</span>
                <h2 className="heading-lg">Stay in Saheed Nagar, Bhubaneswar</h2>
              </div>
              <p className={styles.subheading}>
                Our central location is one of the strongest points — with easy
                access to transportation, education, commerce and attractions.
              </p>
            </div>
          </Reveal>
        )}

        <div className={styles.grid}>
          {places.map((place, idx) => (
            <Reveal key={place.name} direction="depth" delay={(idx % 6) * 65}>
              <TiltCard max={6} className={styles.card}>
                <div className={styles.cardTop} data-depth="1">
                  <div className={styles.iconBox}>
                    <Icon icon={place.icon} width={20} />
                  </div>
                  <span className={styles.distancePill}>{place.distance}</span>
                </div>

                <h3 className={styles.title} data-depth="1">
                  {place.name}
                </h3>
                <p className={styles.desc}>{place.description}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {!showAll && (
          <Reveal direction="up" delay={140}>
            <div className={styles.ctaWrap}>
              <Link href="/nearby" className="btn-primary">
                Explore Nearby Places
                <Icon icon="lucide:arrow-right" width={15} />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
