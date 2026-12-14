'use client';

import { useAppPorts } from '@features/_shared/AppPortsContext';
import { HERO_SLIDES, HERO_THUMBS } from '@features/hero/data/slides';
import { cx } from '@shared/lib/cx';
import { clamp } from '@shared/lib/math';
import s from './ThumbRail.module.scss';

interface Props {
  active: number;
  w: number;
  heroH: number;
  ready: boolean;
  captionOn: boolean;
  onSelect: (slide: number) => void;
}

export function ThumbRail({ active, w, heroH, ready, captionOn, onSelect }: Props) {
  const { assets } = useAppPorts();
  const isMobile = w <= 640;
  const activeSize = isMobile ? 58 : clamp(w * 0.113, 96, 190);
  const inactiveSize = isMobile ? 36 : clamp(w * 0.054, 46, 92);
  const gap = isMobile ? 8 : Math.max(8, w * 0.009);
  const centerX = isMobile ? w - 46 : w * 0.855;

  let y = isMobile ? 74 + 16 : 74 + heroH * 0.085;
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

  const connectorW = Math.max(40, w * 0.047);
  const connectorRight = lit.left - w * 0.008;
  const connectorLeft = connectorRight - connectorW;
  const captionRight = w - (connectorLeft - 16);
  const barH = Math.max(84, w * 0.065);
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
            style={{ backgroundImage: `url("${assets.img(item.key, 400)}")`, animationDelay: `${350 + i * 140}ms` }}
          />
        </button>
      ))}
    </div>
  );
}
