import { Icon } from "@iconify/react";
import { WHY_CHOOSE_US } from "@/config/site";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./WhyChooseUs.module.css";

export default function WhyChooseUs() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className="container">
        <Reveal direction="depth">
          <div className={styles.headerBlock}>
            <span className="eyebrowLight">Why Choose Us</span>
            <h2 className={styles.heading}>
              Why Stay at{" "}
              <span className="display-italic textShimmer">
                Sai Shakti Guest House
              </span>
              ?
            </h2>
          </div>
        </Reveal>

        <div className={styles.bentoGrid}>
          {WHY_CHOOSE_US.map((item, idx) => (
            <Reveal
              key={item.title}
              direction="depth"
              delay={idx * 75}
              className={idx === 0 || idx === 5 ? styles.wideSpan : ""}
            >
              <TiltCard
                max={7}
                glareColor="rgba(247, 217, 198, 0.22)"
                className={styles.card}
              >
                <span className={styles.cardIndex} aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div className={styles.iconRing} data-depth="2">
                  <Icon icon={item.icon} width={22} />
                </div>

                <h3 className={styles.title} data-depth="1">
                  {item.title}
                </h3>
                <p className={styles.desc} data-depth="1">
                  {item.description}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
