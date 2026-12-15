'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent, type WheelEvent } from 'react';
import { img } from '@/data/assets';
import { HERO_DIVE_CHAPTERS, HERO_DIVE_IMAGES } from './heroDiveImages';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import s from './EndlessDive.module.scss';

const TEXTURE_SIZE = 1024;
const NESTING_DEPTH = 6;
const DRIFT = 0.085;
const MAX_SPEED = 1.25;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const mod = (value: number, length: number) => ((value % length) + length) % length;
const isControl = (target: EventTarget | null) => target instanceof Element && !!target.closest('a, button, input, select, textarea, [role="dialog"]');

function loadPhoto(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load hero photo: ${source}`));
    image.src = source;
  });
}

function nextFrame() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

function drawSquarePhoto(context: CanvasRenderingContext2D, photo: HTMLImageElement, size: number) {
  const cropSize = Math.min(photo.naturalWidth, photo.naturalHeight);
  const cropX = (photo.naturalWidth - cropSize) / 2;
  const cropY = (photo.naturalHeight - cropSize) / 2;
  context.drawImage(photo, cropX, cropY, cropSize, cropSize, 0, 0, size, size);
}

async function makeNestedRing(photos: HTMLImageElement[]): Promise<CanvasImageSource[]> {
  let layer: CanvasImageSource[] = photos;
  for (let depth = 0; depth < NESTING_DEPTH; depth += 1) {
    layer = photos.map((photo, index) => {
      const canvas = document.createElement('canvas');
      canvas.width = TEXTURE_SIZE;
      canvas.height = TEXTURE_SIZE;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Canvas rendering is unavailable.');
      drawSquarePhoto(context, photo, TEXTURE_SIZE);
      context.drawImage(layer[(index + 1) % photos.length], TEXTURE_SIZE / 4, TEXTURE_SIZE / 4, TEXTURE_SIZE / 2, TEXTURE_SIZE / 2);
      return canvas;
    });
    // Keep texture generation responsive while the loading indicator is visible.
    await nextFrame();
  }
  return layer;
}

export function EndlessDive({ onReady }: { onReady?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<CanvasImageSource[]>([]);
  const photoIndicesRef = useRef<number[]>([]);
  const reducedMotion = useReducedMotion();
  const reducedRef = useRef(reducedMotion);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [availableImageIndices, setAvailableImageIndices] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hint, setHint] = useState(true);
  const pausedRef = useRef(false);
  const speed = useRef(DRIFT);
  const direction = useRef(1);
  const position = useRef(0.14);
  const pointerY = useRef<number | null>(null);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
    if (reducedMotion) speed.current = 0;
  }, [reducedMotion]);

  useEffect(() => {
    let cancelled = false;
    const loadedPhotos: Array<HTMLImageElement | null> = Array.from({ length: HERO_DIVE_IMAGES.length }, () => null);
    let firstShown = false;

    const revealReady = () => {
      if (cancelled || firstShown) return;
      firstShown = true;
      setReady(true);
      onReadyRef.current?.();
    };

    const showPhoto = (index: number) => {
      const photo = loadedPhotos[index];
      if (cancelled || !photo) return;
      imagesRef.current = [photo];
      photoIndicesRef.current = [index];
      setAvailableImageIndices([index]);
      setActive(index);
      revealReady();
    };

    // Never leave the hero stuck behind the dark loader if an asset stalls
    const safetyTimer = window.setTimeout(() => {
      const firstLoadedIndex = loadedPhotos.findIndex(Boolean);
      if (firstLoadedIndex >= 0) showPhoto(firstLoadedIndex);
      else revealReady();
    }, 900);

    const loadRing = async () => {
      await Promise.all(
        HERO_DIVE_IMAGES.map(async (entry, index) => {
          try {
            const photo = await loadPhoto(img(entry.key, TEXTURE_SIZE));
            if (cancelled) return;
            loadedPhotos[index] = photo;
            // The opening frame must match the first chapter, regardless of
            // which image finishes loading first.
            if (index === 0 && photoIndicesRef.current[0] !== 0) showPhoto(index);
          } catch {
            // Continue with the remaining local hotel photos if one asset is missing.
          }
        }),
      );

      if (cancelled) return;
      const photoIndices = loadedPhotos.flatMap((photo, index) => photo ? [index] : []);
      const photos = photoIndices.map((index) => loadedPhotos[index]).filter((photo): photo is HTMLImageElement => photo !== null);
      if (!photos.length) {
        revealReady();
        return;
      }

      setAvailableImageIndices(photoIndices);
      let ring: CanvasImageSource[];
      try {
        ring = await makeNestedRing(photos);
      } catch {
        if (cancelled) return;
        ring = photos;
      }
      if (cancelled) return;
      // Swap the image list and its source-index map together, so labels never
      // get one frame ahead of the texture currently on the canvas.
      photoIndicesRef.current = photoIndices;
      imagesRef.current = ring;
      revealReady();
    };
    void loadRing();
    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      imagesRef.current = [];
      photoIndicesRef.current = [];
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !context) return;

    let frame = 0;
    let last = performance.now();
    let lastImageIndex = -1;
    let lastTextures: CanvasImageSource[] | null = null;
    const render = (now: number) => {
      const elapsed = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(2.5, window.devicePixelRatio || 1);
      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = '#171417';
      context.fillRect(0, 0, width, height);

      const textures = imagesRef.current;
      if (textures.length) {
        if (textures !== lastTextures) {
          lastTextures = textures;
          lastImageIndex = -1;
        }
        const target = pausedRef.current || reducedRef.current ? 0 : direction.current * DRIFT;
        const rate = Math.abs(speed.current) > DRIFT ? 1.6 : 0.8;
        speed.current += (target - speed.current) * (1 - Math.exp(-rate * elapsed));
        position.current += speed.current * elapsed;

        const whole = Math.floor(position.current);
        const imageIndex = mod(whole, textures.length);
        const fraction = position.current - whole;
        const image = textures[imageIndex];
        const side = Math.max(width, height) * 2 ** fraction;
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';
        context.drawImage(image, (width - side) / 2, (height - side) / 2, side, side);
        if (imageIndex !== lastImageIndex) {
          lastImageIndex = imageIndex;
          setActive(photoIndicesRef.current[imageIndex] ?? 0);
        }
      }
      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [ready]);

  const push = useCallback((amount: number) => {
    if (!amount) return;
    direction.current = amount > 0 ? 1 : -1;
    speed.current = clamp(speed.current + amount, -MAX_SPEED, MAX_SPEED);
    setHint(false);
  }, []);

  const onWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (isControl(event.target)) return;
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1;
    const delta = clamp(event.deltaY * unit, -85, 85);
    if (!delta) return;
    direction.current = delta > 0 ? 1 : -1;
    position.current += delta / 85;
    speed.current = DRIFT;
    setHint(false);
  };

  const advanceToNext = () => {
    if (!imagesRef.current.length) return;
    position.current = Math.floor(position.current) + 1;
    direction.current = 1;
    speed.current = DRIFT;
    setHint(false);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isControl(event.target) || event.target !== canvasRef.current) return;
    pointerY.current = event.clientY;
    setDragging(true);
    setHint(false);
    if (event.pointerType === 'mouse') event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerY.current === null) return;
    const delta = pointerY.current - event.clientY;
    pointerY.current = event.clientY;
    push(delta * 0.008);
  };

  const onPointerUp = () => {
    pointerY.current = null;
    setDragging(false);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isControl(event.target)) return;
      if (event.code === 'Space') {
        event.preventDefault();
        const nextPaused = !pausedRef.current;
        pausedRef.current = nextPaused;
        setPaused(nextPaused);
        setHint(false);
      } else if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        push(0.9);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        push(-0.9);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [push]);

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
    const onMove = (event: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      px = ((event.clientX - r.left) / r.width - 0.5) * -16;
      py = ((event.clientY - r.top) / r.height - 0.5) * -10;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    el.addEventListener('pointermove', onMove as unknown as EventListener, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove as unknown as EventListener);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  const current = HERO_DIVE_IMAGES[active] ?? HERO_DIVE_IMAGES[0];
  const currentPosition = availableImageIndices.indexOf(active);
  const nextIndex = availableImageIndices.length > 1
    ? availableImageIndices[(currentPosition + 1 + availableImageIndices.length) % availableImageIndices.length]
    : (active + 1) % HERO_DIVE_IMAGES.length;
  const next = HERO_DIVE_IMAGES[nextIndex] ?? HERO_DIVE_IMAGES[0];
  const chapter = HERO_DIVE_CHAPTERS[current.chapter] ?? HERO_DIVE_CHAPTERS[0];
  const lines = chapter.title.split('\n');

  return (
    <div
      ref={wrapRef}
      className={`${s.wrap} ${dragging ? s.dragging : ''}`}
      style={{ backgroundImage: `url("${img(HERO_DIVE_IMAGES[0].key, 1600)}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <canvas ref={canvasRef} className={s.canvas} aria-hidden="true" />
      <div className={s.glow} aria-hidden="true" />
      <div className={s.shade} aria-hidden="true" />

      <p className={s.location}>THE GREENSTAR INN PREMIUM · BHUBANESWAR, ODISHA</p>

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
          onClick={advanceToNext}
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
          <strong>2 <small>stays</small></strong>
          <span>Airport Road<br />Near SUM Hospital</span>
        </div>
      </div>

      {hint && ready && <div className={s.hint}><span className={s.mouse}><i /></span><span>SCROLL TO EXPLORE</span><small>{paused ? 'SPACE TO RESUME' : 'SPACE TO PAUSE'}</small></div>}
    </div>
  );
}
