import Link from 'next/link';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { ATTRACTIONS } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRightIcon, PinIcon } from '@/components/ui/Icons';
import { cx } from '@/lib/utils';
import s from './ExploreSection.module.scss';

interface Props {
  /** show only the first N attractions (home page) */
  limit?: number;
  /** link to the full page */
  showAll?: boolean;
  title?: string;
}

export function ExploreSection({ limit, showAll = false, title = 'Explore around Puri' }: Props) {
  const items = limit ? ATTRACTIONS.slice(0, limit) : ATTRACTIONS;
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
        {items.map((a, i) => (
          <Reveal key={a.slug} delay={(i % 3) * 90}>
            <article className={s.card}>
              <div className={s.photo}>
                <CoverPhoto asset={a.imageKey} />
              </div>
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
