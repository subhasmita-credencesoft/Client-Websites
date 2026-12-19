import Image from "next/image";
import styles from "./SubPageHero.module.css";

interface SubPageHeroProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  image: string;
  imageAlt?: string;
}

export default function SubPageHero({
  eyebrow,
  heading,
  subheading,
  image,
  imageAlt,
}: SubPageHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.bgLayer}>
        <Image
          src={image}
          alt={imageAlt || heading}
          fill
          priority
          sizes="100vw"
          className={styles.bgImage}
        />
      </div>

      <div className={styles.topTint} aria-hidden="true" />
      <div className={styles.bottomFade} aria-hidden="true" />

      <div className={styles.heroInner}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1 className={styles.heading}>{heading}</h1>
        <p className={styles.subheading}>{subheading}</p>
      </div>
    </section>
  );
}
