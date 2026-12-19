"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Image from "next/image";
import { IMAGES, ROOMS, SITE_CONFIG } from "@/config/site";
import styles from "./Hero.module.css";

interface SlideItem {
  id: number;
  photo: string;
  alt: string;
  photoPos: string;
  titleLines: string[];
  wideVariant: boolean;
  captionTitle: string;
  captionBody: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 0,
    photo: IMAGES.heroBg,
    alt: "Sai Shakti Guest House in Saheed Nagar, Bhubaneswar",
    photoPos: "center 58%",
    titleLines: ["SAI SHAKTI", "GUEST HOUSE"],
    wideVariant: false,
    captionTitle: SITE_CONFIG.name,
    captionBody: `${SITE_CONFIG.tagline} — ${SITE_CONFIG.address.line2}, ${SITE_CONFIG.address.city}`,
  },
  {
    id: 1,
    photo: IMAGES.doubleRoom,
    alt: ROOMS[0].title,
    photoPos: "center 52%",
    titleLines: ["DOUBLE BED", "AC ROOM"],
    wideVariant: false,
    captionTitle: ROOMS[0].title,
    captionBody: `${ROOMS[0].size} · ${ROOMS[0].beds} · ${ROOMS[0].bestFor}`,
  },
  {
    id: 2,
    photo: IMAGES.tripleRoom,
    alt: ROOMS[1].title,
    photoPos: "center 50%",
    titleLines: ["TRIPLE BED", "AC ROOM"],
    wideVariant: false,
    captionTitle: ROOMS[1].title,
    captionBody: `${ROOMS[1].size} · ${ROOMS[1].beds} · ${ROOMS[1].bestFor}`,
  },
];

const RAIL_ORDER = [
  {
    slideIdx: 2,
    thumb: IMAGES.tripleRoom,
    label: ROOMS[1].title,
  },
  {
    slideIdx: 1,
    thumb: IMAGES.doubleRoom,
    label: ROOMS[0].title,
  },
  {
    slideIdx: 0,
    thumb: IMAGES.heroBg,
    label: SITE_CONFIG.name,
  },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const incomingRef = useRef<HTMLDivElement | null>(null);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [isWiping, setIsWiping] = useState(false);
  const [captionVisible, setCaptionVisible] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

  const wipeRafRef = useRef<number>(0);
  const captionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setIntroReady(true), 220);
    const t2 = setTimeout(() => setCaptionVisible(true), 780);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const sy = window.scrollY;
      const vh = window.innerHeight || 1;
      el.style.setProperty("--sy", `${sy}px`);
      el.style.setProperty(
        "--rail-op",
        `${Math.max(0, 1 - sy / (0.55 * vh)).toFixed(3)}`
      );
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  const triggerSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex === currentIdx || isWiping) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      setPrevIdx(currentIdx);
      setCurrentIdx(nextIndex);

      if (reduced) {
        setPrevIdx(null);
        setCaptionVisible(true);
        return;
      }

      setIsWiping(true);
      setCaptionVisible(false);

      if (captionTimerRef.current) clearTimeout(captionTimerRef.current);
      captionTimerRef.current = setTimeout(() => {
        setCaptionVisible(true);
      }, 600);

      const duration = 1150;
      const start = performance.now();

      const step = (now: number) => {
        const raw = Math.min(1, (now - start) / duration);
        const p = easeInOutCubic(raw);
        const leftClip = (1 - p) * 100;

        if (incomingRef.current) {
          const clipVal = `inset(0 0 0 ${leftClip.toFixed(2)}%)`;
          incomingRef.current.style.clipPath = clipVal;
          incomingRef.current.style.setProperty("-webkit-clip-path", clipVal);

          const inScale = (1.09 - 0.05 * p).toFixed(4);
          const inX = (1.6 * (1 - p)).toFixed(3);
          const photoEl =
            incomingRef.current.querySelector<HTMLElement>("[data-photo]");
          if (photoEl) {
            photoEl.style.transform = `scale(${inScale}) translate3d(${inX}%, 0, 0)`;
          }
        }

        if (raw < 1) {
          wipeRafRef.current = window.requestAnimationFrame(step);
        } else {
          if (incomingRef.current) {
            incomingRef.current.style.clipPath = "";
            incomingRef.current.style.removeProperty("-webkit-clip-path");
          }
          setIsWiping(false);
          setPrevIdx(null);
        }
      };

      if (wipeRafRef.current) window.cancelAnimationFrame(wipeRafRef.current);
      wipeRafRef.current = window.requestAnimationFrame(step);
    },
    [currentIdx, isWiping]
  );

  useEffect(() => {
    autoTimerRef.current = setInterval(() => {
      triggerSlide((currentIdx + 1) % SLIDES.length);
    }, 5200);
    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    };
  }, [currentIdx, triggerSlide]);

  useEffect(() => {
    return () => {
      if (wipeRafRef.current) window.cancelAnimationFrame(wipeRafRef.current);
      if (captionTimerRef.current) clearTimeout(captionTimerRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerShift({
      x: Number((nx * 0.6).toFixed(3)),
      y: Number((ny * 0.5).toFixed(3)),
    });
  };

  const activeSlide = SLIDES[currentIdx];
  const activeRailSlot = RAIL_ORDER.findIndex((r) => r.slideIdx === currentIdx);

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      onMouseMove={handleMouseMove}
    >
      <div className={styles.slideStack}>
        {SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentIdx;
          const isPrev = idx === prevIdx;
          if (!isCurrent && !isPrev) return null;

          return (
            <div
              key={slide.id}
              ref={isCurrent ? incomingRef : undefined}
              className={`${styles.slide} ${
                isCurrent ? styles.slideCurrent : styles.slideOutgoing
              }`.trim()}
            >
              <div
                data-photo="true"
                className={`${styles.photoLayer} ${
                  !isWiping && isCurrent ? styles.kenBurns : ""
                }`.trim()}
                style={
                  !isWiping && isCurrent
                    ? {
                        transform: `scale(1.04) translate3d(${pointerShift.x}%, ${pointerShift.y}%, 0)`,
                      }
                    : undefined
                }
              >
                <Image
                  src={slide.photo}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className={styles.photoImg}
                  style={{ objectPosition: slide.photoPos }}
                />
              </div>

              <div className={styles.topTint} aria-hidden="true" />

              <div
                className={`${styles.giantTitleWrap} ${
                  slide.wideVariant ? styles.titleWide : styles.titleStacked
                }`.trim()}
              >
                {slide.id === 0 ? (
                  <h1 className={styles.giantTitle}>
                    {slide.titleLines.map((line, lIdx) => (
                      <span key={line} className={styles.wordMask}>
                        <span
                          className={`${styles.wordGradient} ${
                            introReady ? styles.wordVisible : ""
                          }`.trim()}
                          style={{ transitionDelay: `${lIdx * 90}ms` }}
                        >
                          {line}
                        </span>
                      </span>
                    ))}
                  </h1>
                ) : (
                  <p className={styles.giantTitle} aria-hidden={!isCurrent}>
                    {slide.titleLines.map((line, lIdx) => (
                      <span key={line} className={styles.wordMask}>
                        <span
                          className={`${styles.wordGradient} ${styles.wordVisible}`}
                          style={{ transitionDelay: `${lIdx * 90}ms` }}
                        >
                          {line}
                        </span>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Clean crisp peach transition strip only along very bottom border */}
      <div className={styles.bottomFade} aria-hidden="true" />

      <div
        className={styles.rail}
        style={{ "--active-slot": activeRailSlot } as CSSProperties}
      >
        <div
          className={`${styles.ring} ${styles.ringInner} ${
            introReady ? styles.railReady : ""
          }`.trim()}
          aria-hidden="true"
        />
        <div
          className={`${styles.ring} ${styles.ringOuter} ${
            introReady ? styles.railReady : ""
          }`.trim()}
          aria-hidden="true"
        />

        <div
          className={`${styles.connector} ${
            captionVisible ? styles.connectorVisible : ""
          }`.trim()}
          aria-hidden="true"
        />

        <div
          className={`${styles.captionBlock} ${
            captionVisible ? styles.captionVisible : ""
          }`.trim()}
        >
          <span className={styles.captionBar} aria-hidden="true" />
          <div className={styles.captionCopy}>
            <h2 className={styles.captionTitle}>{activeSlide.captionTitle}</h2>
            <p className={styles.captionDesc}>{activeSlide.captionBody}</p>
          </div>
        </div>

        <div className={styles.thumbColumn}>
          {RAIL_ORDER.map((item, slotIdx) => {
            const lit = item.slideIdx === currentIdx;
            return (
              <button
                key={item.slideIdx}
                type="button"
                aria-label={item.label}
                aria-pressed={lit}
                onClick={() => triggerSlide(item.slideIdx)}
                className={`${styles.thumbBtn} ${
                  lit ? styles.thumbLit : styles.thumbIdle
                } ${introReady ? styles.thumbIntroIn : ""}`.trim()}
                style={{
                  transitionDelay: introReady ? "0ms" : `${320 + slotIdx * 130}ms`,
                }}
              >
                <Image
                  src={item.thumb}
                  alt={item.label}
                  fill
                  sizes="190px"
                  className={styles.thumbImg}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
