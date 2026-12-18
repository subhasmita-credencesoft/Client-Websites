import { CoverPhoto } from '@/components/ui/CoverPhoto';
import type { AssetKey } from '@/data/assets';
import { Parallax } from '@/components/ui/Parallax';
import { Reveal } from '@/components/ui/Reveal';
import s from './ParallaxBand.module.scss';

interface Props {
  image?: AssetKey;

  position?: string;
  eyebrow?: string;
  quote: string;
  note?: string;
}

/** Full-bleed photo that drifts slower than the page, with one big line over it. */
export function ParallaxBand({ image = 'slide1', position = '60%', eyebrow, quote, note }: Props) {
  return (
    <section className={s.band}>
      <Parallax speed={0.28} className={s.bg}>
        <div className={s.photo}>
          <CoverPhoto asset={image} position={position} />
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
