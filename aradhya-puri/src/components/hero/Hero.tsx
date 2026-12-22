'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '@/data/slides';
import { clamp, easeInOutCubic } from '@/lib/utils';
import { consumeIntroDelay } from '@/lib/intro';
import { useViewport } from '@/hooks/useViewport';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SITE } from '@/data/site';
import { HeroSlide } from './HeroSlide';
import { Clouds } from './Clouds';
import { ThumbRail } from './ThumbRail';
import { SearchBar } from './SearchBar';
import s from './Hero.module.scss';

const WIPE_MS = 1250;
const AUTO_MS = 5200;
const CAPTION_RETURN_MS = 650;

interface SlideEls {
  root: HTMLDivElement | null;
  photo: HTMLDivElement | null;
}

interface AnimState {
  cur: number;
  from: number;
  to: number;
  t0: number;
  running: boolean;
  idleSince: number;
  /** smoothed pointer parallax, −1…1 */
  px: number;
  py: number;
  /** raw pointer target */
  tx: number;
  ty: number;
}

const setMask = (el: HTMLElement, value: string) => {
  el.style.setProperty('-webkit-mask-image', value);
  el.style.setProperty('mask-image', value);
};

const clearMask = (el: HTMLElement) => {
  el.style.removeProperty('-webkit-mask-image');
  el.style.removeProperty('mask-image');
};

export function Hero() {
  const { w, h } = useViewport();
  const heroH = clamp(h, w <= 820 ? 620 : 458, 1100);
  const reduced = useReducedMotion();

  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [captionOn, setCaptionOn] = useState(false);
  const [paused, setPaused] = useState(false);

  const stackRef = useRef<HTMLDivElement>(null);
  const mistRef = useRef<HTMLDivElement>(null);
  const bankRef = useRef<HTMLDivElement>(null);
  const topCloudRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const slideEls = useRef<SlideEls[]>(HERO_SLIDES.map(() => ({ root: null, photo: null })));
  const reducedRef = useRef(reduced);
  const captionTimer = useRef<number>();
  const introExtra = useRef<number | null>(null);
  const anim = useRef<AnimState>({
    cur: 0,
    from: 0,
    to: 0,
    t0: 0,
    running: false,
    idleSince: 0,
    px: 0,
    py: 0,
    tx: 0,
    ty: 0,
  });

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // ───────── slide switching (masked misty wipe) ─────────
  const goTo = useCallback((next: number) => {
    const a = anim.current;
    if (a.running || next === a.cur) return;
    const incoming = slideEls.current[next];
    const outgoing = slideEls.current[a.cur];
    if (!incoming?.root || !outgoing?.root) return;

    a.from = a.cur;
    a.to = next;
    a.t0 = performance.now();
    a.running = true;

    outgoing.root.style.zIndex = '1';
    outgoing.root.style.visibility = 'visible';
    incoming.root.style.zIndex = '2';
    incoming.root.style.visibility = 'visible';
    setMask(incoming.root, 'linear-gradient(to left, transparent 0%, transparent 100%)');

    setActive(next);
    setCaptionOn(false);
    window.clearTimeout(captionTimer.current);
    captionTimer.current = window.setTimeout(() => setCaptionOn(true), CAPTION_RETURN_MS);
  }, []);

  // ───────── one rAF loop: wipe while running, Ken Burns while idle ─────────
  useEffect(() => {
    let raf = 0;
    anim.current.idleSince = performance.now();

    const tick = (now: number) => {
      const a = anim.current;
      const heroVisible = !document.hidden && window.scrollY < window.innerHeight * 1.15;

      if (a.running) {
        const duration = reducedRef.current ? 1 : WIPE_MS;
        const p = clamp((now - a.t0) / duration, 0, 1);
        const e = easeInOutCubic(p);
        const incoming = slideEls.current[a.to];
        const outgoing = slideEls.current[a.from];

        if (incoming?.root && incoming.photo && outgoing?.root && outgoing.photo) {
          const opaqueUntil = e * 135 - 35;
          const transparentAt = e * 135;
          const mid = (opaqueUntil + transparentAt) / 2;
          setMask(
            incoming.root,
            `linear-gradient(to left, #000 0%, #000 ${opaqueUntil}%, rgba(0,0,0,.6) ${mid}%, transparent ${transparentAt}%)`,
          );
          incoming.photo.style.transform = `translate3d(${2 * (1 - e)}%, 0, 0) scale(${1.12 - 0.08 * e})`;
          outgoing.photo.style.transform = `translate3d(${-2 * e}%, 0, 0) scale(${1.04 + 0.05 * e})`;

          const mist = mistRef.current;
          if (mist) {
            mist.style.left = `${100 - mid}%`;
            mist.style.opacity = String(Math.min(0.95, Math.sin(Math.PI * p) * 0.95));
          }
        }

        if (p >= 1) {
          if (incoming?.root) clearMask(incoming.root);
          if (outgoing?.root) outgoing.root.style.visibility = 'hidden';
          if (outgoing?.photo) outgoing.photo.style.transform = 'scale(1.04)';
          if (mistRef.current) mistRef.current.style.opacity = '0';
          a.cur = a.to;
          a.running = false;
          a.idleSince = now;
        }
      } else if (!reducedRef.current && heroVisible) {
        // very slow Ken Burns + eased pointer parallax on the live photo
        a.px += (a.tx - a.px) * 0.06;
        a.py += (a.ty - a.py) * 0.06;
        const photo = slideEls.current[a.cur]?.photo;
        if (photo) {
          const seconds = Math.min(12, (now - a.idleSince) / 1000);
          const scale = 1.04 + 0.0035 * seconds;
          photo.style.transform = `translate3d(${a.px * 0.6}%, ${a.py * 0.5}%, 0) scale(${scale})`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // pointer parallax target
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      anim.current.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      anim.current.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // auto advance 1 → 2 → 3 → 1 (paused while user interacts with search popovers)
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => goTo((active + 1) % HERO_SLIDES.length), AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [active, goTo, paused]);

  // intro choreography
  useEffect(() => {
    // first visit: wait for the loading curtain to lift (computed once, survives strict-mode re-runs)
    if (introExtra.current === null) introExtra.current = consumeIntroDelay();
    const extra = introExtra.current;
    const t1 = window.setTimeout(() => setReady(true), 250 + extra);
    const t2 = window.setTimeout(() => setCaptionOn(true), 900 + extra);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(captionTimer.current);
    };
  }, []);

  // ───────── scroll choreography ─────────
  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (stackRef.current) stackRef.current.style.transform = `translate3d(0, ${y * 0.42}px, 0)`;
      if (bankRef.current) {
        bankRef.current.style.transform = `translate3d(0, ${-y * 0.38}px, 0) scale(${1 + (0.35 * y) / vh})`;
      }
      if (topCloudRef.current) {
        topCloudRef.current.style.opacity = String(clamp(y / (0.45 * vh), 0, 1));
        topCloudRef.current.style.transform = `translate3d(0, ${-y * 0.2}px, 0)`;
      }
      if (railRef.current) {
        railRef.current.style.transform = `translate3d(0, ${y * 0.2}px, 0)`;
        railRef.current.style.opacity = String(clamp(1 - y / (0.5 * vh), 0, 1));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={s.wrap}>
      <section className={s.hero} aria-label={`Welcome to ${SITE.name}`}>
        <h1 className={s.srOnly}>
          {SITE.name}, Puri: {SITE.tagline}
        </h1>

        <div ref={stackRef} className={s.stack}>
          {HERO_SLIDES.map((slide, i) => (
            <HeroSlide
              key={slide.id}
              slide={slide}
              ready={ready}
              first={i === 0}
              rootRef={(el) => {
                slideEls.current[i].root = el;
              }}
              photoRef={(el) => {
                slideEls.current[i].photo = el;
              }}
            />
          ))}
          <div ref={mistRef} className={s.mist} aria-hidden="true" />
        </div>

        <Clouds bankRef={bankRef} topRef={topCloudRef} />
        <div className={s.fade} aria-hidden="true" />

        <div ref={railRef} className={s.rail}>
          <ThumbRail active={active} w={w} heroH={heroH} ready={ready} captionOn={captionOn} onSelect={goTo} />
        </div>
      </section>

      <SearchBar ready={ready} onOpenChange={setPaused} />
    </div>
  );
}
