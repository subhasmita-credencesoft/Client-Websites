'use client';

import { useBooking } from '@/context/BookingContext';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { type AssetKey } from '@/data/assets';
import { Parallax } from '@/components/ui/Parallax';
import { Reveal } from '@/components/ui/Reveal';
import s from './ParallaxBand.module.scss';

interface Props {
  image?: AssetKey;
  width?: number;
  position?: string;
  eyebrow?: string;
  quote: string;
  note?: string;
}

/** Full-bleed photo that drifts slower than the page, with one big line over it. */
export function ParallaxBand({ image = 'slide1', width = 2400, position = '60%', eyebrow, quote, note }: Props) {
  const premium = useBooking().propertySlug === 'the-greenstar-inn-premium';
  const premiumImages: Partial<Record<AssetKey, AssetKey>> = {
    slide1: 'premiumRoom01', slide2: 'balcony:0', slide3: 'premiumHall', hotel3: 'suite:1',
  };
  const cover = premium ? premiumImages[image] ?? image : image;
  return (
    <section className={s.band}>
      <Parallax speed={0.28} className={s.bg}>
        <div className={s.photo} style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={cover} position={`center ${position}`} width={width} />
              </div>
      </Parallax>
      <div className={s.shade} aria-hidden="true" />
      <Reveal className={s.copy}>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        <blockquote className={s.quote}>{quote}</blockquote>
        {note && <p className={s.note}>{note}</p>}
      </Reveal>
    </section>
  );
}
