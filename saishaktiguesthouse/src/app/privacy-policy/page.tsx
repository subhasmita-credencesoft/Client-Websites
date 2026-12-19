import { buildPageMetadata, PageSchema } from "@/lib/seo";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { IMAGES, SITE_CONFIG } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import Reveal from "@/components/common/Reveal";
import styles from "./page.module.css";

const page = {
  title: "Privacy Policy | Sai Shakti Guest House Bhubaneswar",
  description:
    "Read the Privacy Policy for Sai Shakti Guest House in Saheed Nagar, Bhubaneswar covering booking enquiries, guest check-in verification, and contact details.",
  path: "/privacy-policy",
  label: "Privacy policy",
  keywords: ["guest enquiry privacy policy"],
  image: IMAGES.reception,
};

export const metadata = buildPageMetadata(page);

const SECTIONS = [
  { id: "collect", title: "1. Information We Collect" },
  { id: "use", title: "2. How We Use Your Information" },
  { id: "sharing", title: "3. Data Sharing & Third-Party Links" },
  { id: "security", title: "4. Security & Retention" },
  { id: "contact", title: "5. Contact Us About Privacy" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageSchema {...page} />
      <SubPageHero
        eyebrow="Legal Information"
        heading="Privacy Policy"
        subheading="How Sai Shakti Guest House handles guest enquiries and personal information"
        image={IMAGES.reception}
        imageAlt="Privacy Policy — Sai Shakti Guest House"
      />

      <section className={`section ${styles.section}`}>
        <div className="container">
          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <div className={styles.tocCard}>
                <span className={styles.tocLabel}>Policy Sections</span>
                <ul className={styles.tocList}>
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className={styles.tocLink}>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className={styles.document}>
              <Reveal direction="depth">
                <div className={styles.metaPill}>
                  <Icon icon="lucide:shield-check" width={15} />
                  <span>
                    Last Updated: September 2026 · {SITE_CONFIG.name},{" "}
                    {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}
                  </span>
                </div>

                <div id="collect" className={styles.block}>
                  <h2 className={styles.heading}>1. Information We Collect</h2>
                  <p className={styles.paragraph}>
                    When you contact {SITE_CONFIG.name} by phone, WhatsApp,
                    email, or our website booking enquiry form, we may collect
                    your name, mobile number, email address, preferred check-in
                    and check-out dates, guest count, room preference, and any
                    special requests you share.
                  </p>
                  <p className={styles.paragraph}>
                    At physical check-in, guests are required to present valid
                    government-issued photo identification as mandated under
                    local hospitality regulations in Odisha, India.
                  </p>
                </div>

                <div id="use" className={styles.block}>
                  <h2 className={styles.heading}>
                    2. How We Use Your Information
                  </h2>
                  <ul className={styles.list}>
                    <li>
                      To check room availability, quote daily tariffs, and
                      confirm reservations.
                    </li>
                    <li>
                      To respond to questions about amenities, directions, early
                      check-in, or stay requirements.
                    </li>
                    <li>
                      To maintain mandatory front-desk guest registers and
                      ensure property safety.
                    </li>
                  </ul>
                </div>

                <div id="sharing" className={styles.block}>
                  <h2 className={styles.heading}>
                    3. Data Sharing &amp; Third-Party Links
                  </h2>
                  <p className={styles.paragraph}>
                    We do not sell or rent guest contact information to
                    third-party marketers. Our website contains links to
                    external services such as Google Maps and WhatsApp to assist
                    you with directions and direct communication; interactions
                    on those platforms are governed by their respective privacy
                    policies.
                  </p>
                </div>

                <div id="security" className={styles.block}>
                  <h2 className={styles.heading}>4. Security &amp; Retention</h2>
                  <p className={styles.paragraph}>
                    Common areas of the property are monitored via 24/7 CCTV
                    surveillance solely for guest and premises safety.
                    Front-desk records are retained only as long as needed for
                    guest service and statutory compliance.
                  </p>
                </div>

                <div id="contact" className={styles.contactBox}>
                  <h2 className={styles.contactHeading}>
                    5. Contact Us About Privacy
                  </h2>
                  <p className={styles.contactText}>
                    If you have questions regarding this Privacy Policy or wish
                    to update enquiry details you shared with us, please contact{" "}
                    {SITE_CONFIG.name} at{" "}
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className={styles.contactLink}
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>{" "}
                    or{" "}
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className={styles.contactLink}
                    >
                      {SITE_CONFIG.email}
                    </a>
                    , or visit our{" "}
                    <Link href="/contact" className={styles.contactLink}>
                      Contact page
                    </Link>
                    .
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
