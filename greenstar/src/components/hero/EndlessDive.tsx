'use client';

import { useEffect, useRef, useState } from 'react';
import { img, photoAlt } from '@/data/assets';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import {
  AIRPORT_HERO_DIVE_CHAPTERS,
  AIRPORT_HERO_DIVE_IMAGES,
  BRAND_HERO_DIVE_CHAPTERS,
  BRAND_HERO_DIVE_IMAGES,
  HERO_DIVE_CHAPTERS,
  HERO_DIVE_IMAGES,
} from './heroDiveImages';
import { cx } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SearchBar } from './SearchBar';
import s from './EndlessDive.module.scss';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function loadPhoto(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.fetchPriority = 'high';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load hero photo: ${source}`));
    image.src = source;
  });
}

export function EndlessDive({ trackRef }: {
  trackRef: { current: HTMLElement | null };
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const isPremium = scoped && booking.propertySlug === PROPERTIES[1].slug;
  const images = !scoped ? BRAND_HERO_DIVE_IMAGES : isPremium ? HERO_DIVE_IMAGES : AIRPORT_HERO_DIVE_IMAGES;
  const chapters = !scoped ? BRAND_HERO_DIVE_CHAPTERS : isPremium ? HERO_DIVE_CHAPTERS : AIRPORT_HERO_DIVE_CHAPTERS;
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let revealed = false;
    setReady(false);
    setActive(0);

    const revealReady = () => {
      if (cancelled || revealed) return;
      revealed = true;
      setReady(true);
    };

    // Loading controls the overlay only. Scroll position owns the active slide.
    const safetyTimer = window.setTimeout(revealReady, 900);
    void loadPhoto(img(images[0].key, 1800)).then(revealReady, revealReady);
    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, [images]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const syncToScroll = () => {
      // The sticky stage, rather than the browser viewport, defines the travel
      // distance. This stays correct when mobile browser chrome changes height.
      const stickyStage = track.firstElementChild as HTMLElement | null;
      const range = Math.max(0, track.offsetHeight - (stickyStage?.offsetHeight ?? window.innerHeight));
      const trackStart = window.scrollY + track.getBoundingClientRect().top;
      const progress = range ? clamp((window.scrollY - trackStart) / range, 0, 1) : 0;
      const sequencePosition = progress * (images.length - 1);
      setActive(Math.round(sequencePosition));
    };

    syncToScroll();
    window.addEventListener('scroll', syncToScroll, { passive: true });
    window.addEventListener('resize', syncToScroll, { passive: true });
    const observer = new ResizeObserver(syncToScroll);
    observer.observe(track);
    if (track.firstElementChild) observer.observe(track.firstElementChild);
    return () => {
      window.removeEventListener('scroll', syncToScroll);
      window.removeEventListener('resize', syncToScroll);
      observer.disconnect();
    };
  }, [trackRef, images.length]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || reducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    let px = 0;
    let py = 0;
    const paint = () => {
      raf = 0;
      el.style.setProperty('--px', `${px.toFixed(2)}px`);
      el.style.setProperty('--py', `${py.toFixed(2)}px`);
    };
    const onMove = (event: globalThis.PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      px = ((event.clientX - rect.left) / rect.width - 0.5) * -16;
      py = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  const current = images[active] ?? images[0];
  const nextIndex = (active + 1) % images.length;
  const next = images[nextIndex] ?? images[0];
  const chapter = chapters[current.chapter] ?? chapters[0];
  const lines = chapter.title.split('\n');
  const navigateToNext = () => {
    const track = trackRef.current;
    if (!track) return;
    const count = images.length;
    const nextPosition = (active + 1) % count;
    const stickyStage = track.firstElementChild as HTMLElement | null;
    const range = Math.max(0, track.offsetHeight - (stickyStage?.offsetHeight ?? window.innerHeight));
    const trackStart = window.scrollY + track.getBoundingClientRect().top;
    window.scrollTo({
      top: trackStart + (range * nextPosition) / Math.max(1, count - 1),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    setHint(false);
  };

  return (
    <div
      ref={wrapRef}
      className={cx(s.wrap, isPremium && s.premiumWrap)}
      style={{
        backgroundImage: `url("${img(images[0].key, 1800)}")`,
        backgroundSize: 'cover',
        backgroundPosition: images[0].key === 'airportFront:2' ? '45% 60%' : images[0].key === 'premiumHeroOpening' ? 'center 35%' : 'center',
      }}
    >
      <div className={s.imageStack} role="img" aria-label={photoAlt(current.key)}>
        {images.map((entry, index) => (
          <div
            key={entry.key}
            className={s.photoLayer}
            style={{
              backgroundImage: index === active || index === nextIndex || index === active - 1
                ? `url("${img(entry.key, 1800)}")` : undefined,
              backgroundPosition: entry.key === 'airportFront:2' ? '45% 60%' : entry.key === 'premiumHeroOpening' ? 'center 35%' : undefined,
              opacity: active === index ? 1 : 0,
              zIndex: active === index ? 1 : 0,
            }}
          />
        ))}
      </div>
      <div className={s.glow} aria-hidden="true" />
      <div className={s.shade} aria-hidden="true" />

      <p className={s.location}>
        {!scoped
          ? 'THE GREENSTAR INN & PREMIUM | AIRPORT ROAD · SUM HOSPITAL, BHUBANESWAR'
          : isPremium
            ? 'THE GREENSTAR INN PREMIUM | BHUBANESWAR, ODISHA'
            : 'THE GREENSTAR INN | AIRPORT ROAD, BHUBANESWAR'}
      </p>

      <div className={`${s.copy} ${ready ? s.visible : ''}`}>
        <p className={s.chapter}>{chapter.label}</p>
        <h1>{lines.map((line) => <span key={line}>{line}</span>)}</h1>
      </div>

      <SearchBar ready={ready} />

      <div className={`${s.ruler} ${ready ? s.visible : ''}`} aria-hidden="true">
        <span className={s.rulerLabel}>EXPLORE THE INN</span>
        <span className={s.rulerLine}><i style={{ top: `${((active + 1) / images.length) * 100}%` }} /></span>
        <span className={s.rulerCount}>{String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
      </div>

      <div className={`${s.cards} ${ready ? s.visible : ''}`}>
        <button
          type="button"
          className={s.nextCard}
          onClick={navigateToNext}
          aria-label={`Explore next: ${next.title}`}
        >
          <span className={s.nextPhoto} style={{ backgroundImage: `url("${img(next.key, 320)}")` }} />
          <span className={s.nextCopy}>
            <small>NEXT HIGHLIGHT</small>
            <strong>{next.title}</strong>
            <em>{next.line}</em>
          </span>
          <span className={s.arrow} aria-hidden="true">→</span>
        </button>
        <div className={s.stayCard}>
          <strong>{!scoped ? '2 Hotels' : isPremium ? 'Premium' : 'Airport'} <small>{!scoped ? 'Bhubaneswar' : 'stay'}</small></strong>
          <span>{!scoped ? 'Airport · SUM Hospital' : isPremium ? 'Near SUM Hospital' : 'Forest Park · Bhubaneswar'}</span>
        </div>
      </div>

      {hint && ready && <div className={s.hint}><span className={s.mouse}><i /></span><span>SCROLL TO EXPLORE</span><small>KEEP SCROLLING TO SEE EVERY PHOTO</small></div>}
    </div>
  );
}
