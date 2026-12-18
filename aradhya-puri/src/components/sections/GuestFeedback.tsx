import { FEEDBACK_THEMES } from '@/data/content';
import { SITE } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { Stars } from '@/components/ui/Stars';
import { ArrowRightIcon } from '@/components/ui/Icons';
import s from './GuestFeedback.module.scss';

export function GuestFeedback() {
  return (
    <section className={s.section} aria-labelledby="feedback-title">
      <Reveal>
        <div className={s.panel}>
          <div className={s.score}>
            <p className={s.eyebrow}>Guest feedback</p>
            <h2 id="feedback-title" className={s.big}>
              {SITE.rating.toFixed(1)}
              <span>/5</span>
            </h2>
            <Stars value={SITE.rating} size={20} track="rgba(29,26,28,.16)" />
            <p className={s.count}>Based on {SITE.reviewCount} Google reviews</p>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.link}>
              Read reviews on Google <ArrowRightIcon size={16} />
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
