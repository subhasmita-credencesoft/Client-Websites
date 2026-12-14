import { FEEDBACK_THEMES } from '@features/reviews/data/reviews.repo';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { ArrowRightIcon } from '@shared/ui/Icons/Icons';
import s from './GuestFeedback.module.scss';

export function GuestFeedback({ mapsUrl }: { mapsUrl: string }) {
  return (
    <section className={s.section} aria-labelledby="feedback-title">
      <Reveal>
        <div className={s.panel}>
          <div className={s.score}>
            <p className={s.eyebrow}>Find us on</p>
            <h2 id="feedback-title" className={s.big}>
              AIIMS Road
            </h2>
            <p className={s.count}>Patrapada, near Biju Patnaik State Police Academy</p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={s.link}>
              Open in Google Maps <ArrowRightIcon size={16} />
            </a>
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
