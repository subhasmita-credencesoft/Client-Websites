'use client';

import { Fragment } from 'react';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import type { HeroSlideData } from '@features/hero/data/slides';
import { cssVars, cx } from '@shared/lib/cx';
import s from './HeroSlide.module.scss';

interface Props {
  slide: HeroSlideData;
  ready: boolean;
  first: boolean;
  rootRef: (el: HTMLDivElement | null) => void;
  photoRef: (el: HTMLDivElement | null) => void;
}

export function HeroSlide({ slide, ready, first, rootRef, photoRef }: Props) {
  const { assets } = useAppPorts();
  const lines = slide.title.split('\n');
  let wordIndex = 0;

  return (
    <div ref={rootRef} className={s.slide} style={{ visibility: first ? 'visible' : 'hidden', zIndex: first ? 2 : 0 }}>
      <div
        ref={photoRef}
        className={s.photo}
        style={{ backgroundImage: `url("${assets.img(slide.image, 2400)}")`, backgroundPosition: `center ${slide.position}` }}
      />
      <div className={s.tint} />

      <div
        className={s.title}
        aria-hidden="true"
        style={cssVars({
          '--size': `${slide.size}vw`,
          '--left': `${slide.left}vw`,
          '--top': `calc(74px + ${slide.top}vh)`,
          '--lh': slide.lineHeight,
        })}
      >
        {lines.map((line, li) => (
          <span key={li} className={s.line}>
            {line.split(' ').map((word, wi) => {
              const delay = wordIndex++ * 90;
              return (
                <Fragment key={wi}>
                  <span className={s.word}>
                    <span className={cx(s.inner, ready && s.up)} style={{ transitionDelay: `${delay}ms` }}>
                      {word}
                    </span>
                  </span>{' '}
                </Fragment>
              );
            })}
          </span>
        ))}
      </div>
    </div>
  );
}
