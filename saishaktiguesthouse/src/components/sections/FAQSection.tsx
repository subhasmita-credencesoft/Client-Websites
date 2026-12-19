"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { FAQS, SITE_CONFIG } from "@/config/site";
import Reveal from "@/components/common/Reveal";
import styles from "./FAQSection.module.css";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={`section ${styles.section}`} id="faq">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.sidebar}>
            <Reveal direction="depth">
              <span className="eyebrow">Concierge Knowledge</span>
              <h2 className="heading-lg">
                Frequently Asked{" "}
                <span className="display-italic">Questions</span>
              </h2>
              <p className={styles.lead}>
                Clear answers covering location distances, Wi-Fi, AC rooms,
                parking, check-in policy, and direct reservation steps.
              </p>

              <div className={styles.helpCard}>
                <span className={styles.helpEyebrow}>
                  Need Immediate Clarification?
                </span>
                <p className={styles.helpText}>
                  Speak directly with our reception desk for early check-in
                  availability, group stays, or today&apos;s room rate.
                </p>
                <div className={styles.helpActions}>
                  <a href={`tel:${SITE_CONFIG.phone}`} className="btn-gold">
                    <Icon icon="lucide:phone" width={15} />
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <Link href="/contact" className="btn-glass">
                    Send Enquiry
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div className={styles.list}>
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} direction="up" delay={idx * 35}>
                  <div
                    className={`${styles.item} ${
                      isOpen ? styles.itemOpen : ""
                    }`.trim()}
                  >
                    <button
                      type="button"
                      className={styles.question}
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                      <span className={styles.qIndex}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className={styles.qText}>{item.question}</span>
                      <span className={styles.iconWrap} aria-hidden="true">
                        <Icon
                          icon="lucide:plus"
                          width={16}
                          className={`${styles.plus} ${
                            isOpen ? styles.plusOpen : ""
                          }`.trim()}
                        />
                      </span>
                    </button>

                    <div
                      className={`${styles.answerGrid} ${
                        isOpen ? styles.answerOpen : ""
                      }`.trim()}
                    >
                      <div className={styles.answerInner}>
                        <p className={styles.answerText}>{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
