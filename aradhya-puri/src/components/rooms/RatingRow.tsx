import { img } from '@/data/assets';
import { SITE } from '@/data/site';
import { Stars } from '@/components/ui/Stars';
import s from './RatingRow.module.scss';

/** Hotel-wide rating from Google reviews, with a link to leave a review. */
export function RatingRow() {
  return (
    <div className={s.row}>
      <div className={s.score}>
        <strong>{SITE.rating.toFixed(1)}</strong>
        <div>
          <Stars value={SITE.rating} size={13} color="#ff4d5e" track="rgba(29,26,28,.16)" />
          <p>({SITE.reviewCount} Google reviews)</p>
        </div>
      </div>

      <div className={s.avatars} aria-hidden="true">
        {(['avatar1', 'avatar2', 'avatar3'] as const).map((key) => (
          <span key={key} style={{ backgroundImage: `url("${img(key)}")` }} />
        ))}
      </div>

      <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.rate}>
        Rate Now
      </a>
    </div>
  );
}
