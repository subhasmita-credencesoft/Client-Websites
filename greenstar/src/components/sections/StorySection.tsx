'use client';

import { useEffect, useRef, useState } from 'react';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { AIRPORT_STORY, STORY } from '@/data/experiences';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { clamp, cx } from '@/lib/utils';
import s from './StorySection.module.scss';

/**
 * Pinned scroll story, "A day in Bhubaneswar". The stage sticks to the viewport while the
 * page scrolls through a tall track; each quarter of the track brings the next scene.
 */
export function StorySection() {
  const booking = useBooking();
  const isPremium = !booking.isPropertyScoped || booking.propertySlug === PROPERTIES[1].slug;
  const story = isPremium ? STORY : AIRPORT_STORY;
  const track = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const el = track.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const p = clamp(-r.top / total, 0, 1);
      if (bar.current) bar.current.style.transform = `scaleY(${p})`;
      setActive(Math.min(story.length - 1, Math.floor(p * story.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [story.length]);

  return (
    <section ref={track} className={s.track} style={{ height: `${story.length * 95}vh` }} aria-labelledby="story-title">
      <div className={s.stage}>
        {story.map((step, i) => (
          <div
            key={step.time}
            className={cx(s.scene, i === active && s.on)}
            style={{ isolation: 'isolate' }}
            aria-hidden={i !== active}
          >
            <CoverPhoto asset={step.image} position={`center ${step.position}`} />
          </div>
        ))}
        <div className={s.shade} aria-hidden="true" />

        <div className={s.content}>
          <p className={s.eyebrow}>A day in Bhubaneswar</p>
          <h2 id="story-title" className={s.sr}>
            A day in Bhubaneswar
          </h2>

          <div className={s.steps}>
            {story.map((step, i) => (
              <article key={step.time} className={cx(s.step, i === active && s.on)} aria-hidden={i !== active}>
                <span className={s.time}>{step.time}</span>
                <h3 className={s.title}>{step.title}</h3>
                <p className={s.text}>{step.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={s.rail} aria-hidden="true">
          <span className={s.line}>
            <span ref={bar} className={s.fill} />
          </span>
          <ol className={s.dots}>
            {story.map((step, i) => (
              <li key={step.time} className={cx(i === active && s.on, i < active && s.past)}>
                {step.time}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
