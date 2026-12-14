import Link from 'next/link';
import type { Attraction } from '@features/discovery/data/attractions';
import { cx } from '@shared/lib/cx';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { ArrowRightIcon, PinIcon } from '@shared/ui/Icons/Icons';
import s from './ExploreSection.module.scss';

export interface AttractionCardModel extends Attraction {
  imageUrl: string;
}

interface Props {
  items: readonly AttractionCardModel[];
  limit?: number;
  showAll?: boolean;
  title?: string;
}

export function ExploreSection({ items, limit, showAll = false, title = 'Explore around Bhubaneswar' }: Props) {
  const list = limit ? items.slice(0, limit) : items;
  return (
    <section className={s.section} aria-labelledby="explore-title">
      <Reveal>
        <div className={s.head}>
          <div>
            <p className={s.eyebrow}>Where to go</p>
            <h2 id="explore-title" className={s.title}>
              {title}
            </h2>
          </div>
          {showAll && (
            <Link href="/where-to-go" className={s.more}>
              All places <ArrowRightIcon size={16} />
            </Link>
          )}
        </div>
      </Reveal>

      <div className={cx(s.grid, !limit && s.full)}>
        {list.map((a, i) => (
          <Reveal key={a.slug} delay={(i % 3) * 90}>
            <article className={s.card}>
              <div className={s.photo} style={{ backgroundImage: `url("${a.imageUrl}")` }} />
              <div className={s.shade} />
              <span className={s.badge}>
                <PinIcon size={12} /> {a.distance}
              </span>
              <div className={s.body}>
                <h3>{a.name}</h3>
                <p>{a.blurb}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
