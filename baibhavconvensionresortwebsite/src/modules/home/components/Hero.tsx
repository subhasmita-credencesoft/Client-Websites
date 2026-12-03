import Head from 'next/head';
import Link from 'next/link';
import styles from '@/styles/Hero.module.scss';
import { SearchWidget } from '@/modules/stay';

const HERO_IMAGES = [
  { src: '/newedit/collage.avif', alt: 'Baibhab Resorts & Conventions luxury property showcase in Phulnakhara' },
  { src: '/newedit/Elegant Nighttime Property Showcase.avif', alt: 'Nighttime illumination of Royal Imperial Hall and wedding lawns at Baibhab Resorts' },
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero">
      <Head>
        <link rel="preload" as="image" href={HERO_IMAGES[0].src} fetchPriority="high" />
      </Head>
      <div className={styles.background} role="img" aria-label="Grand banquet hall and lawns at Baibhab Resorts & Conventions Bhubaneswar">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={i}
            className={styles.slide}
            style={{ backgroundImage: `url('${img.src}')` }}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={styles.eyebrow}>Baibhab Resorts & Conventions</span>
        <h1 className={styles.title}>Where Grand Celebrations Meet Effortless Comfort</h1>
        <p className={styles.subtitle}>
          Premium banquet venues, sprawling open-air lawns, and modern accommodations strategically located on
          the Bhubaneswar–Cuttack NH-16 corridor.
        </p>
        <div className={styles.ctaRow}>
          <Link href="/stay" className="btn btn-light">
            Check Room Availability
          </Link>
          <Link href="/contact?inquiry=Banquets+%2F+Events" className="btn btn-ghost-light">
            Plan Your Event
          </Link>
        </div>
      </div>
      <div className={styles.searchAnchor}>
        <div className={styles.searchWidgetWrapper}>
          <SearchWidget />
        </div>
      </div>
    </section>
  );
}
