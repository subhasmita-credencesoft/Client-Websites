'use client';

import { img } from '@/data/assets';
import { HERO_SLIDES, HERO_THUMBS } from '@/data/slides';
import { clamp, cx } from '@/lib/utils';
import s from './ThumbRail.module.scss';

interface Props {
  active: number;
  /** viewport width (px) */
  w: number;
  /** hero height (px) */
  heroH: number;
  ready: boolean;
  captionOn: boolean;
  onSelect: (slide: number) => void;
}

/** Round destination thumbnails on concentric rings, with connector + caption. */
export function ThumbRail({ active, w, heroH, ready, captionOn, onSelect }: Props) {
  const compact = w <= 640;
  // Reserve space for the booking panel on short landscape & mobile screens.
  const activeSize = compact
    ? Math.min(68, heroH * 0.11)
    : Math.min(clamp(w * 0.11, 76, 176), heroH * 0.18);
  const inactiveSize = compact
    ? Math.min(42, heroH * 0.07)
    : Math.min(clamp(w * 0.052, 44, 88), heroH * 0.09);
  const gap = compact ? 10 : clamp(w * 0.009, 12, 22);
  const centerX = compact ? w - Math.max(46, activeSize / 2 + 18) : w * (w <= 1000 ? 0.87 : 0.855);

  // vertical column: the lit thumbnail swells in place, the others shrink
  let y = (compact ? 64 : 74) + (heroH < 580 ? 18 : heroH * (compact ? 0.045 : 0.08));
  const items = HERO_THUMBS.map((thumb) => {
    const isActive = thumb.slide === active;
    const size = isActive ? activeSize : inactiveSize;
    const top = y;
    y += size + gap;
    return { ...thumb, isActive, size, top, left: centerX - size / 2 };
  });

  const lit = items.find((item) => item.isActive) ?? items[0];
  const centerY = lit.top + lit.size / 2;
  const innerR = lit.size / 2 + w * 0.05;
  const outerR = lit.size / 2 + w * 0.108;

  const connectorW = Math.max(36, w * 0.045);
  const connectorRight = lit.left - w * 0.008;
  const connectorLeft = connectorRight - connectorW;
  const captionRight = w - (connectorLeft - 16);
  const barH = Math.max(80, w * 0.062);
  const caption = HERO_SLIDES[active].caption;

  return (
    <div className={cx(s.rail, ready && s.ready)}>
      {[innerR, outerR].map((r, i) => (
        <span
          key={i}
          className={s.ring}
          style={{ left: centerX - r, top: centerY - r, width: r * 2, height: r * 2 }}
          aria-hidden="true"
        />
      ))}

      <span
        className={cx(s.connector, captionOn && s.on)}
        style={{ left: connectorLeft, top: centerY - 1.5, width: connectorW }}
        aria-hidden="true"
      />

      <div className={s.caption} style={{ right: captionRight, top: centerY }} aria-live="polite">
        <div className={cx(s.captionText, captionOn && s.on)}>
          <h2 className={s.heading}>{caption.heading}</h2>
          <p className={s.desc}>{caption.text}</p>
        </div>
        <span className={cx(s.bar, captionOn && s.on)} style={{ height: barH }} aria-hidden="true" />
      </div>

      {/* Mobile & small tablet caption pill positioned cleanly above the search bar */}
      <div className={cx(s.mobileCaption, captionOn && s.on)} aria-live="polite">
        <span className={s.mobileEyebrow}>{caption.heading}</span>
        <p className={s.mobileDesc}>{caption.text}</p>
      </div>

      {items.map((item, i) => (
        <button
          key={item.key}
          type="button"
          className={cx(s.thumb, item.isActive && s.active)}
          style={{ left: item.left, top: item.top, width: item.size, height: item.size }}
          onClick={() => onSelect(item.slide)}
          aria-label={`Show slide: ${item.label}`}
          aria-current={item.isActive}
        >
          <span
            className={s.photo}
            style={{ backgroundImage: `url("${img(item.key)}")`, animationDelay: `${350 + i * 140}ms` }}
          />
        </button>
      ))}
    </div>
  );
}
