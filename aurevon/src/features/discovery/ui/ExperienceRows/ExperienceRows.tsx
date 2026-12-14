import type { Experience } from '@features/discovery/data/experiences';
import { cx } from '@shared/lib/cx';
import { Parallax } from '@shared/motion/Parallax/Parallax';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import s from './ExperienceRows.module.scss';

export interface ExperienceRowModel extends Experience {
  backgroundImage: string;
}

export function ExperienceRows({ items }: { items: readonly ExperienceRowModel[] }) {
  return (
    <section className={s.section}>
      {items.map((item, i) => (
        <article key={item.slug} id={item.slug} className={cx(s.row, i % 2 === 1 && s.flip)}>
          <Reveal className={s.media}>
            <Parallax speed={0.12} className={s.frame}>
              <div className={s.photo} style={{ backgroundImage: item.backgroundImage, backgroundPosition: `center ${item.position}` }} />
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
