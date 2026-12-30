'use client';

import Link from 'next/link';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { PACKAGES } from '@/data/packages';
import { PROPERTIES, whatsappLink } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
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
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = scoped && selectedProperty.slug === PROPERTIES[1].slug;
  const packages = scoped
    ? PACKAGES.filter((pkg) => pkg.slug !== (isPremium ? 'airport-stay' : 'hospital-stay'))
    : PACKAGES;
  return (
    <section className={s.section} aria-labelledby="packages-title">
      {heading && (
        <div className={s.head}>
          <SectionHeading
            id="packages-title"
            eyebrow="Stay packages"
            title={scoped ? `Stays at ${selectedProperty.name}` : 'Stays across Bhubaneswar'}
            lead={scoped
              ? "No fixed price tags here: rates change with the season, so ask your selected hotel for today's best offer."
              : "Packages for Airport Road and SUM Hospital stays. Ask our reservations desk for today's best rate."}
          />
          {showAll && (
            <Link href={booking.hrefFor('/packages')} className={s.more}>
              All packages <ArrowRightIcon size={16} />
            </Link>
          )}
        </div>
      )}

      <div className={s.grid}>
        {packages.map((pkg, i) => {
          const pkgHotel = pkg.slug === 'hospital-stay' ? PROPERTIES[1] : scoped ? selectedProperty : PROPERTIES[0];
          const pkgPremium = pkgHotel.slug === PROPERTIES[1].slug;
          const image = pkg.slug === 'family-stay'
            ? (isPremium ? 'premiumRoom02' : 'hotel2')
            : pkg.slug === 'corporate-stay'
              ? (isPremium ? 'premiumRoom03' : 'hotel3')
              : pkg.image;
          const message = `Hello ${pkgHotel.name}, I am interested in the ${pkg.name} package. Please share availability and rates.`;
          return (
          <Reveal key={pkg.slug} delay={i * 90}>
            <Tilt3D maxTilt={3}>
            <article className={s.card}>
              <div className={s.media} style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={image} />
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
                  href={pkgPremium ? pkgHotel.phoneHref : whatsappLink(message)}
                  target={pkgPremium ? undefined : '_blank'}
                  rel={pkgPremium ? undefined : 'noopener noreferrer'}
                >
                  {pkgPremium ? 'Call for rates' : 'Ask for rates'}
                </a>
              </div>
            </article>
            </Tilt3D>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}
