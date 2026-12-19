import Link from "next/link";
import { Icon } from "@iconify/react";
import { SITE_CONFIG } from "@/config/site";
import Reveal from "@/components/common/Reveal";
import styles from "./BookingCTA.module.css";

interface BookingCTAProps {
  heading?: string;
  description?: string;
}

export default function BookingCTA({
  heading = "Looking for a Comfortable Stay in Bhubaneswar?",
  description = "Enjoy a convenient Saheed Nagar location, essential amenities and comfortable accommodation at Sai Shakti Guest House.",
}: BookingCTAProps) {
  return (
    <section className={styles.section}>
      <div className={styles.radialGlow} aria-hidden="true" />

      <div className="container">
        <Reveal direction="depth">
          <div className={styles.panel}>
            <h2 className={styles.heading}>{heading}</h2>
            <p className={styles.desc}>{description}</p>

            <div className={styles.actions}>
              <Link href="/contact" className="btn-gold">
                <Icon icon="lucide:calendar-check" width={16} />
                Check Availability
              </Link>
              <a href={`tel:${SITE_CONFIG.phone}`} className="btn-glass">
                <Icon icon="lucide:phone" width={15} />
                Call for Best Rate
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waBtn}
              >
                <Icon icon="lucide:message-circle" width={16} />
                WhatsApp Now
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
