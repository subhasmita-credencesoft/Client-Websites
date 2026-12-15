import Link from 'next/link';
import { bg } from '@/data/assets';
import { PACKAGES } from '@/data/packages';
import { SITE, whatsappLink } from '@/data/site';
import { CheckIcon, ArrowRightIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './PackagesSection.module.scss';

interface Props {
  showAll?: boolean;
  heading?: boolean;
}

export function PackagesSection({ showAll = false, heading = true }: Props) {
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
        {PACKAGES.map((pkg, i) => (
          <Reveal key={pkg.slug} delay={i * 90}>
            <Tilt3D maxTilt={3}>
            <article className={s.card}>
              <div className={s.media} style={{ backgroundImage: bg(pkg.image, pkg.width) }}>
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
                <a
                  className={s.cta}
                  href={whatsappLink(`Hello ${SITE.name}, I am interested in the ${pkg.name} package. Please share availability and rates.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask for rates
                </a>
              </div>
            </article>
            </Tilt3D>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
