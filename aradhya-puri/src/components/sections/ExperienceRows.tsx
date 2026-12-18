import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { EXPERIENCES } from '@/data/experiences';
import { cx } from '@/lib/utils';
import { Parallax } from '@/components/ui/Parallax';
import { Reveal } from '@/components/ui/Reveal';
import s from './ExperienceRows.module.scss';

/** Alternating full-width feature rows, one per experience. */
export function ExperienceRows() {
  return (
    <section className={s.section}>
      {EXPERIENCES.map((item, i) => (
        <article key={item.slug} id={item.slug} className={cx(s.row, i % 2 === 1 && s.flip)}>
          <Reveal className={s.media}>
            <Parallax speed={0.12} className={s.frame}>
              <div className={s.photo}>
                <CoverPhoto asset={item.image} position={item.position} />
              </div>
            </Parallax>
          </Reveal>

          <Reveal delay={120} className={s.copy}>
            <span className={s.no}>{String(i + 1).padStart(2, '0')}</span>
            <p className={s.tag}>
              {item.tag} · {item.when}
            </p>
            <h2>{item.title}</h2>
            <p className={s.blurb}>{item.blurb}</p>
            <ul>
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </Reveal>
        </article>
      ))}
    </section>
  );
}
