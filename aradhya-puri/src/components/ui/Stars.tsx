import { cssVars } from '@/lib/utils';
import { StarIcon } from './Icons';
import s from './Stars.module.scss';

interface Props {
  /** 0 – 5, fractions allowed */
  value?: number;
  size?: number;
  color?: string;
  track?: string;
  className?: string;
}

export function Stars({ value = 5, size = 12, color = '#f7c325', track = 'rgba(255,255,255,.35)', className }: Props) {
  const row = [0, 1, 2, 3, 4].map((i) => <StarIcon key={i} size={size} />);
  return (
    <span
      className={[s.stars, className].filter(Boolean).join(' ')}
      style={cssVars({ '--c': color, '--t': track })}
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      <span className={s.track}>{row}</span>
      <span className={s.fill} style={{ width: `${(Math.min(5, Math.max(0, value)) / 5) * 100}%` }}>
        {row}
      </span>
    </span>
  );
}
