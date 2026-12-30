'use client';

import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { EXPERIENCES } from '@/data/experiences';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './ExperiencesRail.module.scss';

/** Horizontal rail of experiences: drag with a mouse, swipe on touch, or use the arrows. */
export function ExperiencesRail() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = !scoped || selectedProperty.slug === PROPERTIES[1].slug;
  const items = isPremium ? EXPERIENCES : EXPERIENCES.filter((item) => item.slug !== 'sky-lantern');
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, scroll: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const onDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !track.current) return;
    drag.current = { down: true, startX: event.clientX, scroll: track.current.scrollLeft, moved: false };
  };
  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down || !track.current) return;
    const dx = event.clientX - d.startX;
    if (Math.abs(dx) > 4) {
      d.moved = true;
      setDragging(true);
    }
    track.current.scrollLeft = d.scroll - dx;
  };
  const onUp = () => {
    drag.current.down = false;
    setDragging(false);
  };

  const nudge = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(420, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <section className={s.section} aria-labelledby="experiences-title">
      <div className={s.head}>
        <SectionHeading
          id="experiences-title"
          eyebrow="Experiences"
          title="Make the most of Bhubaneswar"
          lead={isPremium
            ? 'Caves, temples, a day at Wonderla, the coast and dinner at Sky Lantern. Here is how guests spend their days.'
            : 'Caves, temples, a day at Wonderla and the coast. Here are easy outings to plan from Airport Road.'}
        />
        <div className={s.controls}>
          <button type="button" onClick={() => nudge(-1)} aria-label="Scroll left">
            <ChevronLeftIcon size={20} />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Scroll right">
            <ChevronRightIcon size={20} />
          </button>
        </div>
      </div>

      <div
        ref={track}
        className={cx(s.track, dragging && s.dragging)}
        onScroll={onScroll}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        tabIndex={0}
        role="region"
        aria-label="Experiences, scrollable"
      >
        {items.map((item, i) => (
          <article key={item.slug} className={s.card}>
            <div
              className={s.photo}
              style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={item.image} position={`center ${item.position}`} />
              </div>
            <div className={s.shade} />
            <span className={s.no}>{String(i + 1).padStart(2, '0')}</span>
            <div className={s.body}>
              <p className={s.tag}>{isPremium ? item.when : `${item.when.split(' · ')[0]} · check route`}</p>
              <h3>{item.title}</h3>
              <p className={s.blurb}>{item.tag}</p>
            </div>
          </article>
        ))}
      </div>

      <div className={s.foot}>
        <span className={s.bar} aria-hidden="true">
          <span style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
        </span>
        <Link href={booking.hrefFor('/experiences')} className={s.more}>
          All experiences <ArrowRightIcon size={16} />
        </Link>
      </div>
    </section>
  );
}
