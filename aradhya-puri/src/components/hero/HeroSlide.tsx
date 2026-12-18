import { Fragment } from 'react';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import type { AssetKey } from '@/data/assets';
import type { HeroSlideData } from '@/data/slides';
import { cssVars, cx } from '@/lib/utils';
import s from './HeroSlide.module.scss';

const portraitPhotos: Partial<Record<AssetKey, AssetKey>> = {
  slide1: 'front',
  slide2: 'room4_2',
  slide3: 'night',
};

interface Props {
  slide: HeroSlideData;
  /** intro finished → words rise from their masks */
  ready: boolean;
  first: boolean;
  rootRef: (el: HTMLDivElement | null) => void;
  photoRef: (el: HTMLDivElement | null) => void;
}

export function HeroSlide({ slide, ready, first, rootRef, photoRef }: Props) {
  const lines = slide.title.split('\n');
  let wordIndex = 0;

  return (
    // visibility / z-index are then driven imperatively by <Hero> during the wipe
    <div ref={rootRef} className={s.slide} style={{ visibility: first ? 'visible' : 'hidden', zIndex: first ? 2 : 0 }}>
      <div ref={photoRef} className={s.photo}>
        <CoverPhoto
          asset={slide.image}
          portrait={portraitPhotos[slide.image]}
          position={slide.position}
          critical={first}
          eager
        />
      </div>
      <div className={s.tint} />

      {/* the title lives inside the slide so the wipe reveals it together with the photo */}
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
