import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { IMAGES, SITE_CONFIG } from "@/config/site";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = 2026;

  return (
    <footer className={styles.footer}>
      <div className={styles.glowOrb} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <Image
              src={IMAGES.logo}
              alt={SITE_CONFIG.name}
              width={72}
              height={72}
              loading="eager"
              className={styles.brandLogo}
            />
            <p className={styles.brandTagline}>{SITE_CONFIG.tagline}</p>
            <p className={styles.address}>{SITE_CONFIG.address.full}</p>
            <div className={styles.contact}>
              <a href={`tel:${SITE_CONFIG.phone}`} className={styles.contactLink}>
                <Icon icon="lucide:phone" width={14} />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className={styles.contactLink}
              >
                <Icon icon="lucide:mail" width={14} />
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <div>
            <h4 className={styles.groupTitle}>Quick Links</h4>
            <ul className={styles.groupList}>
              <li>
                <Link href="/" className={styles.groupLink}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.groupLink}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/rooms" className={styles.groupLink}>
                  Rooms &amp; Tariff
                </Link>
              </li>
              <li>
                <Link href="/amenities" className={styles.groupLink}>
                  Amenities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className={styles.groupLink}>
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.groupTitle}>Information</h4>
            <ul className={styles.groupList}>
              <li>
                <Link href="/nearby" className={styles.groupLink}>
                  Nearby Places
                </Link>
              </li>
              <li>
                <Link href="/faq" className={styles.groupLink}>
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.groupLink}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className={styles.groupLink}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className={styles.groupLink}>
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.groupTitle}>Reservations</h4>
            <div className={styles.socials}>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className={styles.socialLink}
                aria-label="Call Us"
              >
                <Icon icon="lucide:phone" width={18} />
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <Icon icon="lucide:message-circle" width={18} />
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
              >
                <Icon icon="lucide:map-pin" width={18} />
              </a>
            </div>
            <Link href="/contact" className={styles.bookBtn}>
              Book Now
            </Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {year} {SITE_CONFIG.name}. Designed &amp; Developed By{" "}
            <a
              href="https://www.credencesoft.in/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              CredenceSoft
            </a>
            .
          </p>
          <div className={styles.legal}>
            <Link href="/privacy-policy" className={styles.legalLink}>
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className={styles.legalLink}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
