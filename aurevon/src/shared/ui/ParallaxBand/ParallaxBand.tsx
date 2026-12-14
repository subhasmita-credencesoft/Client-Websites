import { Parallax } from '@shared/motion/Parallax/Parallax';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import s from './ParallaxBand.module.scss';

export interface ParallaxBandProps {
  backgroundImage: string;
  position?: string;
  eyebrow?: string;
  quote: string;
  note?: string;
}

export function ParallaxBand({ backgroundImage, position = '60%', eyebrow, quote, note }: ParallaxBandProps) {
  return (
    <section className={s.band}>
      <Parallax speed={0.28} className={s.bg}>
        <div className={s.photo} style={{ backgroundImage, backgroundPosition: `center ${position}` }} />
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
