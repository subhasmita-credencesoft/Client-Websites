import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { IMAGES, SITE_CONFIG } from "@/config/site";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./Welcome.module.css";

export default function Welcome() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.split}>
          <div className={styles.textCol}>
            <Reveal direction="up">
              <span className="eyebrow">Welcome to Sai Shakti</span>
              <h2 className={styles.heading}>
                A Simple, Convenient &amp;{" "}
                <span className={styles.accent}>Budget-Friendly</span> Stay
              </h2>

              <p className={styles.lead}>
                Experience a simple, convenient and budget-friendly stay at Sai
                Shakti Guest House in Saheed Nagar, one of Bhubaneswar&apos;s
                well-connected neighbourhoods.
              </p>

              <div className={styles.copyStack}>
                <p className={styles.copy}>
                  Our location makes the guest house suitable for solo
                  travellers, couples, families, students, business visitors and
                  guests travelling through Bhubaneswar. Comfortable
                  accommodation combined with essential guest services makes it a
                  practical base for short and extended stays.
                </p>
                <p className={styles.copy}>
                  With Bhubaneswar Railway Station within convenient driving
                  distance and shopping, dining and transportation options
                  available around Saheed Nagar, guests can spend less time
                  commuting and more time enjoying their visit.
                </p>
              </div>

              <div className={styles.actions}>
                <Link href="/about" className="btn-outline">
                  Learn More
                  <Icon icon="lucide:arrow-right" width={15} />
                </Link>
                <Link href="/contact" className="btn-gold">
                  <Icon icon="lucide:calendar-check" width={15} />
                  Book Your Stay
                </Link>
              </div>
            </Reveal>
          </div>

          <div className={styles.mediaCol}>
            <Reveal direction="up" delay={100}>
              <div className={styles.stage}>
                <TiltCard max={5} glare={true} className={styles.mainFrame}>
                  <div className={styles.photoBox}>
                    <Image
                      src={IMAGES.aboutBg}
                      alt="Sai Shakti Guest House hospitality in Saheed Nagar, Bhubaneswar"
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className={styles.photo}
                    />
                    <div className={styles.scrim} aria-hidden="true" />
                    <div className={styles.innerRule} aria-hidden="true" />

                    <div className={styles.captionPlaque}>
                      <Icon icon="lucide:map-pin" width={15} />
                      <span>
                        {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2},{" "}
                        {SITE_CONFIG.address.city}
                      </span>
                    </div>
                  </div>
                </TiltCard>

                <div className={styles.insetLayer}>
                  <div className={styles.insetFrame}>
                    <Image
                      src={IMAGES.exterior}
                      alt="Sai Shakti Guest House Exterior"
                      fill
                      sizes="240px"
                      className={styles.insetPhoto}
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
