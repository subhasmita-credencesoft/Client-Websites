import Image from 'next/image';
import Link from 'next/link';
import styles from '@/styles/HomeSections.module.scss';

export default function LocationAdvantage() {
  return (
    <section className={styles.locationAdvantage} aria-labelledby="location-advantage-heading">
      <div className="container">
        <div className={styles.locationCard}>
          <div data-reveal>
            <p className="caption">Strategic location</p>
            <h2 id="location-advantage-heading" className="h2" style={{ marginTop: 8 }}>
              The perfect midpoint on the Bhubaneswar–Cuttack corridor
            </h2>
            <p className={styles.locationText}>
              Situated right on NH-16 at Phulnakhara, guests and delegates from both cities reach us without
              inner-city traffic — just minutes from Nandankanan and major transit hubs.
            </p>
            <ul className={styles.locationPoints}>
              <li>~18 km from Biju Patnaik International Airport</li>
              <li>~15 km from Bhubaneswar Railway Station</li>
              <li>~16 km from Cuttack Railway Station</li>
            </ul>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/location" className="btn btn-primary">
                Plan Your Visit
              </Link>
              <Link href="/dining" className="btn btn-outline">
                Explore Dining
              </Link>
            </div>
          </div>
          <div className={styles.locationImageWrap} data-reveal>
            <Image
              src="/newedit/Reciption.avif"
              alt="Reception desk at Baibhab Resorts & Conventions on NH-16, Phulnakhara"
              className={styles.locationImage}
              loading="lazy"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
