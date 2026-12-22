'use client';

import { Fragment, type ReactNode } from 'react';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { type AssetKey } from '@/data/assets';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { Parallax } from '@/components/ui/Parallax';
import s from './PageHeader.module.scss';

interface Props {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  /** hero photo */
  image?: AssetKey;
  /** background-position-y, e.g. "40%" */
  position?: string;
  actions?: ReactNode;
  /** Use the selected hotel's own image for a property-specific page. */
  propertyAware?: boolean;
}

/** Cinematic inner-page hero: parallax photo, mauve tint, words rising from a mask. */
export function PageHeader({ eyebrow, title, lead, image = 'slide1', position = '50%', actions, propertyAware = false }: Props) {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const heroImage = propertyAware
    ? selectedProperty.slug === PROPERTIES[1].slug ? 'premiumReception' : 'propAirport'
    : image;
  const words = title.split(' ');
  return (
    <header className={s.header}>
      <Parallax speed={0.2} className={s.bg}>
        <div className={s.photo} style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={heroImage} position={`center ${position}`} eager />
              </div>
      </Parallax>
      <div className={s.orb} aria-hidden="true" />
      <div className={s.tint} aria-hidden="true" />
      <div className={s.fade} aria-hidden="true" />

      <div className={s.content}>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        <h1 className={s.title} aria-label={title}>
          {words.map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              <span className={s.word} aria-hidden="true">
                <span className={s.inner} style={{ animationDelay: `${200 + i * 90}ms` }}>
                  {word}
                </span>
              </span>{' '}
            </Fragment>
          ))}
        </h1>
        {lead && <p className={s.lead}>{lead}</p>}
        {actions && <div className={s.actions}>{actions}</div>}
      </div>
    </header>
  );
}
