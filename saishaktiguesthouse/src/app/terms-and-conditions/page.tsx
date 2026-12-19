import { buildPageMetadata, PageSchema } from "@/lib/seo";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { IMAGES, SITE_CONFIG } from "@/config/site";
import SubPageHero from "@/components/sections/SubPageHero";
import Reveal from "@/components/common/Reveal";
import styles from "../privacy-policy/page.module.css";

const page = {
  title: "Terms & Conditions | Sai Shakti Guest House Bhubaneswar",
  description:
    "Review check-in/check-out timings, identification rules, room tariffs, and guest stay policies for Sai Shakti Guest House in Saheed Nagar, Bhubaneswar.",
  path: "/terms-and-conditions",
  label: "Terms and conditions",
  keywords: ["check-in ID requirements","guest house booking terms"],
  image: IMAGES.aboutBg,
};

export const metadata = buildPageMetadata(page);

const SECTIONS = [
  { id: "timings", title: "1. Check-in & Check-out" },
  { id: "id", title: "2. Identification & Guest Eligibility" },
  { id: "tariffs", title: "3. Room Tariffs & Enquiries" },
  { id: "conduct", title: "4. Property Care & Conduct" },
  { id: "help", title: "5. Need Clarification?" },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageSchema {...page} />
      <SubPageHero
        eyebrow="Guest Policies"
        heading="Terms & Conditions"
        subheading="Standard booking, check-in, and stay guidelines at Sai Shakti Guest House"
        image={IMAGES.aboutBg}
        imageAlt="Terms & Conditions — Sai Shakti Guest House"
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
                  <Icon icon="lucide:file-text" width={15} />
                  <span>
                    Last Updated: September 2026 · {SITE_CONFIG.name},{" "}
                    {SITE_CONFIG.address.full}
                  </span>
                </div>

                <div id="timings" className={styles.block}>
                  <h2 className={styles.heading}>1. Check-in &amp; Check-out</h2>
                  <ul className={styles.list}>
                    <li>
                      Standard check-in time is{" "}
                      <strong>{SITE_CONFIG.checkIn}</strong> and standard
                      check-out time is <strong>{SITE_CONFIG.checkOut}</strong>.
                    </li>
                    <li>
                      Early check-in or late check-out is subject to room
                      availability and should be requested in advance via phone
                      or WhatsApp.
                    </li>
                  </ul>
                </div>

                <div id="id" className={styles.block}>
                  <h2 className={styles.heading}>
                    2. Identification &amp; Guest Eligibility
                  </h2>
                  <p className={styles.paragraph}>
                    All adult guests are required to present a valid
                    government-issued photo ID (such as Aadhaar Card, Passport,
                    Voter ID, or Driving Licence) at the front desk upon
                    check-in.
                  </p>
                  <p className={styles.paragraph}>
                    {SITE_CONFIG.name} welcomes eligible adult couples and
                    families with valid government photo identification.
                    Management reserves the right to verify documents at
                    check-in.
                  </p>
                </div>

                <div id="tariffs" className={styles.block}>
                  <h2 className={styles.heading}>
                    3. Room Tariffs &amp; Enquiries
                  </h2>
                  <p className={styles.paragraph}>
                    Room tariffs are not fixed and may vary based on travel
                    dates, room category (Double Bed AC Room or Triple Bed AC
                    Room), occupancy, and current availability. Submitting an
                    enquiry online expresses booking interest and becomes a
                    confirmed reservation once availability and applicable
                    tariff are confirmed by our team.
                  </p>
                </div>

                <div id="conduct" className={styles.block}>
                  <h2 className={styles.heading}>
                    4. Property Care &amp; Conduct
                  </h2>
                  <ul className={styles.list}>
                    <li>
                      Guests are requested to maintain a peaceful atmosphere for
                      fellow residents and follow safety notices inside the
                      property.
                    </li>
                    <li>
                      Any damage to room furnishings or property equipment may
                      incur reasonable repair or replacement charges.
                    </li>
                    <li>
                      Please confirm cancellation or reschedule terms directly
                      with our reception desk at the time of booking.
                    </li>
                  </ul>
                </div>

                <div id="help" className={styles.contactBox}>
                  <h2 className={styles.contactHeading}>
                    5. Need Clarification?
                  </h2>
                  <p className={styles.contactText}>
                    For current policies, group enquiries, or reservation
                    assistance, please call{" "}
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className={styles.contactLink}
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>{" "}
                    or reach out via our{" "}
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
