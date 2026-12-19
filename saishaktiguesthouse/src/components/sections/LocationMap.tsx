import { Icon } from "@iconify/react";
import { SITE_CONFIG } from "@/config/site";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./LocationMap.module.css";

export default function LocationMap() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <Reveal direction="depth">
          <div className={styles.header}>
            <span className="eyebrow">Location &amp; Connectivity</span>
            <h2 className="heading-lg">
              Centrally Positioned in{" "}
              <span className="display-italic">Saheed Nagar</span>
            </h2>
            <p className={styles.lead}>
              Easy road access near Fancy Market and Rama Devi Women&apos;s
              University — connecting smoothly to Bhubaneswar Railway Station
              and Biju Patnaik International Airport.
            </p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          <Reveal direction="left">
            <TiltCard max={5} className={styles.infoPanel}>
              <span className={styles.panelEyebrow} data-depth="1">
                Guest House Address
              </span>
              <h3 className={styles.panelTitle} data-depth="1">
                {SITE_CONFIG.name}
              </h3>
              <p className={styles.address}>{SITE_CONFIG.address.full}</p>

              <div className={styles.transitChips}>
                <div className={styles.transitChip}>
                  <Icon icon="lucide:graduation-cap" width={15} />
                  <span>Adjacent · Rama Devi Women&apos;s University</span>
                </div>
                <div className={styles.transitChip}>
                  <Icon icon="lucide:shopping-bag" width={15} />
                  <span>Walking Distance · Fancy Market</span>
                </div>
                <div className={styles.transitChip}>
                  <Icon icon="lucide:train-front" width={15} />
                  <span>approx. 3.3 km · Bhubaneswar Railway Station</span>
                </div>
                <div className={styles.transitChip}>
                  <Icon icon="lucide:plane" width={15} />
                  <span>approx. 18 km · Biju Patnaik Airport</span>
                </div>
              </div>

              <div className={styles.directLinks}>
                <a href={`tel:${SITE_CONFIG.phone}`} className={styles.directItem}>
                  <Icon icon="lucide:phone" width={16} />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className={styles.directItem}
                >
                  <Icon icon="lucide:mail" width={16} />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>

              <div className={styles.btnRow}>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <Icon icon="lucide:navigation" width={15} />
                  Open in Google Maps
                </a>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <Icon icon="lucide:message-circle" width={15} />
                  WhatsApp Pin
                </a>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className={styles.mapTheater}>
              <div className={styles.mapFrame}>
                <iframe
                  src={SITE_CONFIG.mapEmbedUrl}
                  title="Sai Shakti Guest House Location Map"
                  className={styles.iframe}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
