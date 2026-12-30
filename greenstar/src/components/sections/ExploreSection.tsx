 'use client';

import Link from 'next/link';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { attractionsForProperty } from '@/data/content';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { Reveal } from '@/components/ui/Reveal';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { ArrowRightIcon, PinIcon } from '@/components/ui/Icons';
import { cx } from '@/lib/utils';
import s from './ExploreSection.module.scss';

interface Props {
  /** Show only the first N attractions on the home page. */
  limit?: number;
  /** Link to the full guide. */
  showAll?: boolean;
  title?: string;
}

export function ExploreSection({ limit, showAll = false, title = 'Explore around Bhubaneswar' }: Props) {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isGuide = !limit;
  const items = scoped
    ? attractionsForProperty(selectedProperty.slug, isGuide || selectedProperty.slug === PROPERTIES[1].slug)
    : attractionsForProperty(PROPERTIES[1].slug, true);
  const visibleItems = limit ? items.slice(0, limit) : items;

  return (
    <section className={cx(s.section, isGuide && s.guide)} aria-labelledby="explore-title">
      <Reveal>
        <div className={s.head}>
          <div>
            <p className={s.eyebrow}>{isGuide ? 'A local guide' : 'Where to go'}</p>
            <h2 id="explore-title" className={s.title}>{title}</h2>
          </div>
          {showAll && (
            <Link href={booking.hrefFor('/where-to-go')} className={s.more}>
              All places <ArrowRightIcon size={16} />
            </Link>
          )}
          {isGuide && (
            <p className={s.intro}>
              {scoped
                ? `Distances and routes are from ${selectedProperty.name}; check current directions before setting out.`
                : 'Distances from our SUM Hospital Road hotel and key spots around Bhubaneswar; confirm current travel times before setting out.'}
            </p>
          )}
        </div>
      </Reveal>

      <div className={cx(s.grid, isGuide && s.full)}>
        {visibleItems.map((attraction, index) => (
          <Reveal key={attraction.slug} delay={(index % 3) * 90} className={s.revealCard}>
            <Tilt3D maxTilt={isGuide ? 2 : 3.5}>
              <article className={cx(s.card, isGuide && s.editorialCard, isGuide && index === 0 && s.featured)}>
                <div
                  className={s.photo}
                  style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={attraction.imageKey} />
              </div>
                <div className={s.shade} />
                <div className={s.cardTop}>
                  {isGuide && <span className={s.index}>{String(index + 1).padStart(2, '0')} <i>/ {String(visibleItems.length).padStart(2, '0')}</i></span>}
                  <span className={s.badge}><PinIcon size={12} /> {attraction.distance}</span>
                </div>
                <div className={s.body}>
                  <h3>{attraction.name}</h3>
                  <p>{attraction.blurb}</p>
                </div>
              </article>
            </Tilt3D>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
