"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { AMENITIES } from "@/config/site";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./AmenitiesPreview.module.css";

const FILTER_TABS = [
  "All Featured",
  "Comfort",
  "Guest Services",
  "Convenience",
  "Safety & Security",
];

export default function AmenitiesPreview() {
  const [activeTab, setActiveTab] = useState("All Featured");

  const items =
    activeTab === "All Featured"
      ? AMENITIES
      : AMENITIES.filter((a) => a.category === activeTab);

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.leftCol}>
            <Reveal direction="depth">
              <span className="eyebrow">Amenities</span>
              <h2 className="heading-lg">Everything You Need</h2>
              <p className={styles.lead}>
                At Sai Shakti Guest House, we focus on providing essential
                facilities that make travelling simpler and more comfortable.
              </p>

              <div
                className={styles.filterPills}
                role="tablist"
                aria-label="Amenity category filter"
              >
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`${styles.filterPill} ${
                      activeTab === tab ? styles.filterActive : ""
                    }`.trim()}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <Link href="/amenities" className="btn-primary">
                View All Amenities
                <Icon icon="lucide:arrow-right" width={15} />
              </Link>
            </Reveal>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.grid}>
              {items.map((amenity, idx) => (
                <Reveal key={amenity.title} direction="depth" delay={idx * 45}>
                  <TiltCard
                    max={6}
                    glareColor="rgba(243, 148, 25, 0.16)"
                    className={styles.card}
                  >
                    <div className={styles.cardHead} data-depth="1">
                      <div className={styles.iconBox}>
                        <Icon icon={amenity.icon} width={20} />
                      </div>
                      <span className={styles.catChip}>{amenity.category}</span>
                    </div>
                    <h3 className={styles.title} data-depth="1">
                      {amenity.title}
                    </h3>
                    <p className={styles.desc}>{amenity.description}</p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
