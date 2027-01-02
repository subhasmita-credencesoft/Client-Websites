import type { Metadata } from "next";
import { ArrowRight, Award, Download, MessageCircle } from "lucide-react";
import styles from "./satte.module.scss";

const BROCHURE_URL = "/documents/taksonz-brochure.pdf";
const BROCHURE_FILENAME = "Hotel-The-Taksonz-SATTE-2027-Fact-Sheet.pdf";
const WHATSAPP_URL =
  "https://wa.me/919041133384?text=Hello%20Stephen%2C%20I%20would%20like%20to%20connect%20and%20schedule%20a%20meeting%20with%20Hotel%20The%20Taksonz%2C%20Ludhiana%20at%20SATTE%202027%20(19%E2%80%9321%20Jan%202027%2C%20New%20Delhi).";

const HIGHLIGHTS = [
  {
    index: "01",
    title: "Prime Central Location",
    text: "Directly opposite Ludhiana Junction Railway Station, in the heart of the wholesale markets, and very close to CMC & DMC Hospitals.",
  },
  {
    index: "02",
    title: "75 Rooms Across Three Categories",
    text: "Deluxe, Business Class & Luxury Suites with King, Twin & Family options crafted for FITs, corporate travelers, and group series.",
  },
  {
    index: "03",
    title: "MICE, Banquets & Guest Comfort",
    text: "Dedicated halls for 30 to 200 pax paired with lavish buffet breakfast, 24-hour room service & solar-powered eco hospitality.",
  },
  {
    index: "04",
    title: "Recognised Excellence",
    text: "Proud MakeMyTrip One Circle Founding Member & Ministry of Tourism / HRANI Awardee delivering trusted 3-star hospitality.",
  },
] as const;

export const metadata: Metadata = {
  title: { absolute: "SATTE 2027 | Hotel The Taksonz, Ludhiana" },
  description:
    "Hotel The Taksonz, Ludhiana is visiting SATTE 2027 from 19–21 January 2027 in New Delhi. For any queries, kindly download our B2B Fact Sheet.",
  alternates: { canonical: "/satte-2027/" },
  openGraph: {
    type: "website",
    siteName: "Hotel The Taksonz",
    title: "SATTE 2027 | Hotel The Taksonz, Ludhiana",
    description:
      "Hotel The Taksonz, Ludhiana is visiting SATTE 2027 from 19–21 January 2027 in New Delhi. For any queries, kindly download our B2B Fact Sheet.",
    url: "/satte-2027/",
    locale: "en_IN",
    images: [{ url: "/taksonzhome.avif", width: 1600, height: 1000, alt: "Hotel The Taksonz, Ludhiana" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SATTE 2027 | Hotel The Taksonz, Ludhiana",
    description:
      "Hotel The Taksonz, Ludhiana is visiting SATTE 2027 from 19–21 January 2027 in New Delhi. For any queries, kindly download our B2B Fact Sheet.",
    images: ["/taksonzhome.avif"],
  },
};

export default function Satte2027Page() {
  return (
    <div className={styles.page}>
      {/* 01. CINEMATIC HERO */}
      <section className={styles.hero} aria-labelledby="satte-hero-heading">
        <div className={styles.heroMedia}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/taksonzhome.avif"
            alt="Hotel The Taksonz exterior facade on Grand Trunk Road, Ludhiana"
            width={1600}
            height={1000}
            fetchPriority="high"
          />
        </div>
        <div className={styles.heroScrim} aria-hidden="true" />

        <div className={styles.wrap}>
          <div className={styles.heroContent}>
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>
              B2B Trade Invitation · New Delhi
            </p>
            <h1 id="satte-hero-heading" className={styles.heroTitle}>
              SATTE <span className={styles.heroYear}>2027</span>
            </h1>
            <p className={styles.heroLead}>
              Hotel The Taksonz, Ludhiana is visiting SATTE 2027 from 19–21 January 2027 in New
              Delhi. For any queries, kindly download our B2B Fact Sheet.
            </p>

            <dl className={styles.heroMeta}>
              <div className={styles.metaBlock}>
                <dt>Event Dates</dt>
                <dd>19–21 January 2027</dd>
              </div>
              <span className={styles.metaSep} aria-hidden="true" />
              <div className={styles.metaBlock}>
                <dt>Venue</dt>
                <dd>Yashobhoomi, New Delhi</dd>
              </div>
              <span className={styles.metaSep} aria-hidden="true" />
              <div className={styles.metaBlock}>
                <dt>Tariffs</dt>
                <dd>2027–28 Net B2B</dd>
              </div>
            </dl>

            <div className={styles.heroActions}>
              <a href={BROCHURE_URL} download={BROCHURE_FILENAME} className={styles.btnGold}>
                <Download size={16} aria-hidden="true" />
                <span>Download B2B Fact Sheet</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGhost}
              >
                <MessageCircle size={16} className={styles.waDot} aria-hidden="true" />
                <span>Schedule on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02. EDITORIAL LETTER & NUMBERED HIGHLIGHTS */}
      <section className={styles.editorialDark} aria-labelledby="why-partner-heading">
        <div className={styles.wrap}>
          <div className={styles.editorialGrid}>
            <div className={styles.letterColumn}>
              <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>
                Why Partner With Us
              </p>
              <h2 id="why-partner-heading" className={styles.letterHeading}>
                Greetings from <span>Hotel The Taksonz</span>, Ludhiana.
              </h2>
              <blockquote className={styles.pullQuote}>
                I will be attending SATTE 2027 in New Delhi (Jan 19–21 at Yashobhoomi) and would
                love to connect for a quick 10-minute meeting to share our 2027–28 Net B2B Tariffs.
              </blockquote>
              <div className={styles.signature}>
                <strong>Stephen Rodrigues</strong>
                <span>General Manager · Hotel The Taksonz, Ludhiana</span>
              </div>
            </div>

            <ol className={styles.highlightList}>
              {HIGHLIGHTS.map((item) => (
                <li key={item.index} className={styles.highlightRow}>
                  <span className={styles.rowIndex}>{item.index}</span>
                  <div className={styles.rowBody}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.recognition} aria-label="Awards and recognition">
            <div className={styles.recognitionItem}>
              <div className={styles.recognitionBadge} aria-hidden="true">
                <Award size={26} />
              </div>
              <div>
                <strong>MakeMyTrip One Circle Founding Member</strong>
                <span>Recognised for consistently memorable stays</span>
              </div>
            </div>

            <div className={styles.recognitionItem}>
              <div className={styles.recognitionBadge}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/awardimg2.png" alt="Punjab Tourism and PHDCCI award" loading="lazy" />
              </div>
              <div>
                <strong>Best Energy Conservation Enterprise</strong>
                <span>Punjab Tourism &amp; PHDCCI</span>
              </div>
            </div>

            <div className={styles.recognitionItem}>
              <div className={styles.recognitionBadge}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/awardimage1.png" alt="Ministry of Tourism and HRANI Award of Excellence" loading="lazy" />
              </div>
              <div>
                <strong>Award of Excellence</strong>
                <span>Ministry of Tourism (Govt. of India) &amp; HRANI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. LUXURY IVORY CONVERSION SPREAD */}
      <section className={styles.spreadSection} id="schedule-meeting" aria-labelledby="connect-heading">
        <div className={styles.wrap}>
          <div className={styles.spreadGrid}>
            <a
              href={BROCHURE_URL}
              download={BROCHURE_FILENAME}
              className={styles.dossierStage}
              aria-label="Download Hotel The Taksonz 2-Page B2B Fact Sheet PDF"
            >
              <div className={styles.dossierCover}>
                <div className={styles.dossierTop}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.png" alt="Hotel The Taksonz logo" width={42} height={42} loading="lazy" />
                  <span className={styles.dossierBadge}>
                    SATTE 2027
                    <br />
                    19–21 Jan · New Delhi
                  </span>
                </div>

                <div className={styles.dossierPhoto}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/taksonzhome.avif" alt="Hotel The Taksonz, Ludhiana facade" width={400} height={250} loading="lazy" />
                </div>

                <div className={styles.dossierContent}>
                  <span className={styles.dossierRule} aria-hidden="true" />
                  <div>
                    <p className={styles.dossierTitle}>Hotel The Taksonz</p>
                    <p className={styles.dossierSub}>
                      3-Star Business &amp; Leisure Hotel · Ludhiana, Punjab
                    </p>
                  </div>

                  <div className={styles.dossierStats}>
                    <div>
                      <strong>75</strong>
                      <span>Rooms</span>
                    </div>
                    <div>
                      <strong>30–200</strong>
                      <span>MICE Pax</span>
                    </div>
                    <div>
                      <strong>2027–28</strong>
                      <span>Net B2B</span>
                    </div>
                  </div>
                </div>

                <div className={styles.dossierFoot}>
                  <span>B2B Fact Sheet</span>
                  <span>2 Pages · PDF</span>
                </div>
              </div>
            </a>

            <div className={styles.actionColumn}>
              <p className={styles.eyebrow}>2-Page B2B Fact Sheet &amp; Connect</p>
              <h2 id="connect-heading">Lock in a 10-minute meeting at SATTE 2027.</h2>
              <p className={styles.actionLead}>
                Download our 2-Page B2B Fact Sheet for a quick look, and reply on WhatsApp with
                your preferred date and time slot at SATTE so we can lock in a meeting.
              </p>

              <ul className={styles.contactList}>
                <li>
                  <span>Representative</span>
                  <strong>Stephen Rodrigues · General Manager</strong>
                </li>
                <li>
                  <span>Direct / WhatsApp</span>
                  <a href="tel:+919041133384">+91 90411 33384</a>
                </li>
                <li>
                  <span>Email</span>
                  <a href="mailto:taksonzgm@gmail.com">taksonzgm@gmail.com</a>
                </li>
                <li>
                  <span>Website</span>
                  <a href="https://thetaksonz.com/">thetaksonz.com</a>
                </li>
              </ul>

              <div className={styles.ctaStack}>
                <a href={BROCHURE_URL} download={BROCHURE_FILENAME} className={styles.btnGold}>
                  <Download size={16} aria-hidden="true" />
                  <span>Download B2B Fact Sheet</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnWhatsapp}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Schedule on WhatsApp</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
