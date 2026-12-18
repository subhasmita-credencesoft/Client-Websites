import type { RefObject } from 'react';
import { bg } from '@/data/assets';
import s from './Clouds.module.scss';

interface Props {
  bankRef: RefObject<HTMLDivElement>;
  topRef: RefObject<HTMLDivElement>;
}

/**
 * White-on-black cloud art composited with mix-blend-mode: screen, so the black
 * disappears. Masks remove every rectangular edge. Parent <Hero> drives the scroll
 * transforms through the two refs.
 */
export function Clouds({ bankRef, topRef }: Props) {
  const image = bg('cloud');
  return (
    <>
      <div ref={bankRef} className={s.bank} aria-hidden="true">
        <div className={`${s.cloud} ${s.back}`} style={{ backgroundImage: image }} />
        <div className={`${s.cloud} ${s.front}`} style={{ backgroundImage: image }} />
      </div>

      <div ref={topRef} className={s.top} aria-hidden="true">
        <div className={s.topInner} style={{ backgroundImage: image }} />
      </div>
    </>
  );
}
