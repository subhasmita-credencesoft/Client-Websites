import Link from 'next/link';
import type { StayPackage } from '@features/packages/data/packages.repo';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { ArrowRightIcon, CheckIcon } from '@shared/ui/Icons/Icons';
import { SectionHeading } from '@shared/ui/SectionHeading/SectionHeading';
import s from './PackagesSection.module.scss';

export interface PackageCardModel extends StayPackage {
  backgroundImage: string;
  ctaHref: string;
}

interface Props {
  items: readonly PackageCardModel[];
  showAll?: boolean;
  heading?: boolean;
}

export function PackagesSection({ items, showAll = false, heading = true }: Props) {
  return (
    <section className={s.section} aria-labelledby="packages-title">
      {heading && (
        <div className={s.head}>
          <SectionHeading
            id="packages-title"
            eyebrow="Stay packages"
            title="Stays shaped around your trip"
            lead="No fixed price tags here: rates change with the season, so ask the front desk for today's best offer."
          />
          {showAll && (
            <Link href="/packages" className={s.more}>
              All packages <ArrowRightIcon size={16} />
            </Link>
          )}
        </div>
      )}

      <div className={s.grid}>
        {items.map((pkg, i) => (
          <Reveal key={pkg.slug} delay={i * 90}>
            <article className={s.card}>
              <div className={s.media} style={{ backgroundImage: pkg.backgroundImage }}>
                <span className={s.nights}>{pkg.nights}</span>
              </div>
              <div className={s.body}>
                <h3>{pkg.name}</h3>
                <p className={s.tagline}>{pkg.tagline}</p>
                <ul>
                  {pkg.perks.map((perk) => (
                    <li key={perk}>
                      <CheckIcon size={14} /> {perk}
                    </li>
                  ))}
                </ul>
                <a className={s.cta} href={pkg.ctaHref} target="_blank" rel="noopener noreferrer">
                  Book Now
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
