import Link from 'next/link';
import { FEEDBACK_THEMES } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRightIcon } from '@/components/ui/Icons';
import s from './GuestFeedback.module.scss';

export function GuestFeedback() {
  return (
    <section className={s.section} aria-labelledby="feedback-title">
      <Reveal>
        <div className={s.panel}>
          <div className={s.score}>
            <p className={s.eyebrow}>Google rating</p>
            <h2 id="feedback-title" className={s.big}>
              3.7
              <span>/5</span>
            </h2>
            <p className={s.count}>
              The Greenstar Inn, Airport Road · 1,555 Google reviews
            </p>
            <Link href="/reviews" className={s.link}>
              See all ratings <ArrowRightIcon size={16} />
            </Link>
          </div>

          <ul className={s.themes}>
            {FEEDBACK_THEMES.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
