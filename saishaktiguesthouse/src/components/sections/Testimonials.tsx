import { Icon } from "@iconify/react";
import { SITE_CONFIG, TESTIMONIALS } from "@/config/site";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.glow} aria-hidden="true" />

      <div className="container">
        <Reveal direction="depth">
          <div className={styles.topRow}>
            <div>
              <span className="eyebrowLight">Guest Reviews</span>
              <h2 className={styles.heading}>
                Trusted by Travellers Across{" "}
                <span className="display-italic textShimmer">Bhubaneswar</span>
              </h2>
            </div>

            <div className={styles.ratingPlaque}>
              <div className={styles.ratingValue}>{SITE_CONFIG.rating}</div>
              <div>
                <div className={styles.ratingStars} aria-label={`${SITE_CONFIG.rating} out of 5 stars`}>
                  <Icon icon="lucide:star" width={15} />
                  <Icon icon="lucide:star" width={15} />
                  <Icon icon="lucide:star" width={15} />
                  <Icon icon="lucide:star-half" width={15} />
                </div>
                <p className={styles.ratingMeta}>
                  Based on {SITE_CONFIG.totalReviews} Google Reviews
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.name} direction="depth" delay={idx * 90}>
              <TiltCard
                max={7}
                glareColor="rgba(255, 215, 102, 0.2)"
                className={styles.card}
              >
                <span className={styles.quoteGlyph} aria-hidden="true">
                  &ldquo;
                </span>

                <div className={styles.stars}>
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <Icon key={sIdx} icon="lucide:star" width={14} />
                  ))}
                </div>

                <p className={styles.quote} data-depth="1">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className={styles.author} data-depth="1">
                  <div className={styles.avatar}>
                    {item.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <strong className={styles.name}>{item.name}</strong>
                    <span className={styles.source}>{item.source}</span>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={180}>
          <div className={styles.ctaRow}>
            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              Read Verified Reviews on Google
              <Icon icon="lucide:external-link" width={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
