'use client';

import { useEffect, useRef, useState } from 'react';
import { img } from '@/data/assets';
import { HERO_DIVE_CHAPTERS, HERO_DIVE_IMAGES } from './heroDiveImages';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import s from './EndlessDive.module.scss';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function loadPhoto(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load hero photo: ${source}`));
    image.src = source;
  });
}

export function EndlessDive({ onReady, trackRef }: {
  onReady?: () => void;
  trackRef: { current: HTMLElement | null };
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const reducedRef = useRef(reducedMotion);
  const onReadyRef = useRef(onReady);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    let cancelled = false;
    let revealed = false;
    const loadedPhotos: Array<HTMLImageElement | null> = Array.from({ length: HERO_DIVE_IMAGES.length }, () => null);

    const revealReady = () => {
      if (cancelled || revealed) return;
      revealed = true;
      setReady(true);
      onReadyRef.current?.();
    };

    const showPhoto = (index: number) => {
      const photo = loadedPhotos[index];
      if (cancelled || !photo) return;
      setActive(index);
      revealReady();
    };

    const safetyTimer = window.setTimeout(() => {
      const firstLoaded = loadedPhotos.findIndex(Boolean);
      if (firstLoaded >= 0) showPhoto(firstLoaded);
      else revealReady();
    }, 900);

    const loadAllPhotos = async () => {
      await Promise.all(HERO_DIVE_IMAGES.map(async (entry, index) => {
        try {
          const photo = await loadPhoto(img(entry.key, 1800));
          if (cancelled) return;
          loadedPhotos[index] = photo;
          if (index === 0) showPhoto(0);
        } catch {
          // Keep the scroll sequence usable when an individual local image is missing.
        }
      }));

      if (cancelled) return;
      const sourceIndices = loadedPhotos.flatMap((photo, index) => photo ? [index] : []);
      if (!sourceIndices.length) {
        revealReady();
        return;
      }

      // Keep every photo in source order so its image, title, and next card agree.
      revealReady();
    };

    void loadAllPhotos();
    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, []);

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
      const sequencePosition = progress * (HERO_DIVE_IMAGES.length - 1);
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
  }, [trackRef]);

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

  const current = HERO_DIVE_IMAGES[active] ?? HERO_DIVE_IMAGES[0];
  const nextIndex = (active + 1) % HERO_DIVE_IMAGES.length;
  const next = HERO_DIVE_IMAGES[nextIndex] ?? HERO_DIVE_IMAGES[0];
  const chapter = HERO_DIVE_CHAPTERS[current.chapter] ?? HERO_DIVE_CHAPTERS[0];
  const lines = chapter.title.split('\n');
  const navigateToNext = () => {
    const track = trackRef.current;
    if (!track) return;
    const count = HERO_DIVE_IMAGES.length;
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
      className={s.wrap}
      style={{ backgroundImage: `url("${img(HERO_DIVE_IMAGES[0].key, 1800)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className={s.imageStack} aria-hidden="true">
        {HERO_DIVE_IMAGES.map((entry, index) => (
          <div
            key={entry.key}
            className={s.photoLayer}
            style={{
              backgroundImage: `url("${img(entry.key, 1800)}")`,
              opacity: active === index ? 1 : 0,
              zIndex: active === index ? 1 : 0,
            }}
          />
        ))}
      </div>
      <div className={s.glow} aria-hidden="true" />
      <div className={s.shade} aria-hidden="true" />

      <p className={s.location}>THE GREENSTAR INN PREMIUM | BHUBANESWAR, ODISHA</p>

      <div className={`${s.copy} ${ready ? s.visible : ''}`}>
        <p className={s.chapter}>{chapter.label}</p>
        <h1>{lines.map((line) => <span key={line}>{line}</span>)}</h1>
      </div>

      <div className={`${s.ruler} ${ready ? s.visible : ''}`} aria-hidden="true">
        <span className={s.rulerLabel}>EXPLORE THE INN</span>
        <span className={s.rulerLine}><i style={{ top: `${((active + 1) / HERO_DIVE_IMAGES.length) * 100}%` }} /></span>
        <span className={s.rulerCount}>{String(active + 1).padStart(2, '0')} / {String(HERO_DIVE_IMAGES.length).padStart(2, '0')}</span>
      </div>

      <div className={`${s.cards} ${ready ? s.visible : ''}`}>
        <button
          type="button"
          className={s.nextCard}
          onClick={navigateToNext}
          aria-label={`Explore next: ${next.title}`}
        >
          <span className={s.nextPhoto} style={{ backgroundImage: `url("${img(next.key, 640)}")` }} />
          <span className={s.nextCopy}>
            <small>NEXT HIGHLIGHT</small>
            <strong>{next.title}</strong>
            <em>{next.line}</em>
          </span>
          <span className={s.arrow} aria-hidden="true">→</span>
        </button>
        <div className={s.stayCard}>
          <strong>2 <small>stays</small></strong>
          <span>Airport Road<br />Near SUM Hospital</span>
        </div>
      </div>

      {hint && ready && <div className={s.hint}><span className={s.mouse}><i /></span><span>SCROLL TO EXPLORE</span><small>KEEP SCROLLING TO SEE EVERY PHOTO</small></div>}
    </div>
  );
}
