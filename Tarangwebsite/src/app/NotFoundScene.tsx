'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { RESORT_DATA } from '@/data/resortData';
import { HOTEL_API_CONFIG } from '@/services/hotelApi';
import styles from './NotFoundPage.module.scss';

function TropicalLeafCluster({
  className,
  idPrefix,
  flipped = false,
}: {
  className?: string;
  idPrefix: string;
  flipped?: boolean;
}) {
  const lightId = `leafLight-${idPrefix}`;
  const midId = `leafMid-${idPrefix}`;
  const darkId = `leafDark-${idPrefix}`;

  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      aria-hidden="true"
      className={`${className || ''} ${flipped ? styles.flippedLeaf : ''}`}
    >
      <defs>
        <linearGradient id={lightId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4EC96B" />
          <stop offset="48%" stopColor="#21793B" />
          <stop offset="100%" stopColor="#093015" />
        </linearGradient>
        <linearGradient id={midId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#35A552" />
          <stop offset="60%" stopColor="#16582B" />
          <stop offset="100%" stopColor="#062210" />
        </linearGradient>
        <linearGradient id={darkId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#051D0D" />
          <stop offset="65%" stopColor="#114823" />
          <stop offset="100%" stopColor="#2B8646" />
        </linearGradient>
      </defs>

      {/* Deep rear palm/botanical blades */}
      <path
        d="M158 232 C132 168, 76 128, 16 126 C52 96, 108 100, 154 150 C146 86, 174 28, 224 8 C220 62, 196 122, 166 172 Z"
        fill={`url(#${darkId})`}
      />
      {/* Mid layered leaves */}
      <path
        d="M160 242 C112 214, 58 200, 18 206 C56 172, 106 168, 154 192 C112 132, 82 72, 92 22 C134 52, 162 104, 170 162 Z"
        fill={`url(#${midId})`}
      />
      {/* Primary specular botanical frond */}
      <path
        d="M158 246 C162 172, 126 106, 56 64 C108 50, 152 82, 170 138 C190 78, 244 36, 304 46 C268 98, 214 136, 178 180 C218 156, 264 158, 300 184 C254 206, 204 206, 170 236 Z"
        fill={`url(#${lightId})`}
      />
      {/* High-definition leaf ribs & veins for 4K sharpness */}
      <path
        d="M162 238 C154 174, 120 120, 70 76 M168 200 C196 144, 238 92, 286 60 M170 220 C208 194, 246 184, 284 184 M156 206 C116 178, 72 176, 34 196"
        stroke="rgba(185, 245, 198, 0.34)"
        strokeWidth="2.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const PARTICLES = [
  { id: 1, x: '14%', y: '24%', size: 5, delay: '0s', dur: '7s' },
  { id: 2, x: '26%', y: '68%', size: 4, delay: '1.2s', dur: '9s' },
  { id: 3, x: '44%', y: '18%', size: 6, delay: '2.1s', dur: '8s' },
  { id: 4, x: '62%', y: '74%', size: 4, delay: '0.6s', dur: '7.5s' },
  { id: 5, x: '78%', y: '28%', size: 5, delay: '1.8s', dur: '8.5s' },
  { id: 6, x: '86%', y: '62%', size: 6, delay: '2.8s', dur: '10s' },
  { id: 7, x: '36%', y: '48%', size: 3, delay: '0.9s', dur: '6.5s' },
  { id: 8, x: '70%', y: '42%', size: 4, delay: '3.2s', dur: '9.5s' },
];

export default function NotFoundScene() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof window === 'undefined') return;

    try {
      if (
        typeof window.matchMedia === 'function' &&
        (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
          window.matchMedia('(pointer: coarse)').matches)
      ) {
        return;
      }
    } catch {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let active = true;

    const tick = () => {
      if (!active) return;
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      el.style.setProperty('--tilt-x', `${(currentY * -9).toFixed(3)}deg`);
      el.style.setProperty('--tilt-y', `${(currentX * 11).toFixed(3)}deg`);
      el.style.setProperty('--px', `${(currentX * 26).toFixed(2)}px`);
      el.style.setProperty('--py', `${(currentY * 20).toFixed(2)}px`);

      rafId = window.requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetX = (e.clientX / w - 0.5) * 2;
      targetY = (e.clientY / h - 0.5) * 2;
    };

    const onMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      active = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <section
      ref={stageRef}
      className={styles.notFoundSection}
      aria-labelledby="not-found-title"
    >
      {/* Far Backdrop Depth Layers */}
      <div className={styles.bgPhoto} aria-hidden="true" />
      <div className={styles.bgAurora} aria-hidden="true" />
      <div className={styles.bgVignette} aria-hidden="true" />

      {/* 4DX Floating Ambient Fireflies / Coastal Mist Motes */}
      <div className={styles.particleField} aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className={styles.particle}
            style={
              {
                left: p.x,
                top: p.y,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
                animationDuration: p.dur,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* 3D Perspective Stage */}
      <div className={styles.perspectiveViewport}>
        <div className={styles.scene3D}>
          <div className={styles.codeStage}>
            {/* Z-Back Foliage Plane */}
            <div className={styles.layerBack}>
              <TropicalLeafCluster className={styles.leafBackLeft} idPrefix="bl" />
              <TropicalLeafCluster className={styles.leafBackTop} idPrefix="bt" flipped />
            </div>

            {/* Z-Mid Extruded 3D 404 Centerpiece */}
            <div className={styles.layerMid}>
              <div className={styles.errorCode} aria-label="404">
                <span className={styles.digit} data-char="4">4</span>
                <span className={styles.digit} data-char="0">0</span>
                <span className={styles.digit} data-char="4">4</span>
              </div>
            </div>

            {/* Z-Front Overlapping Foliage Plane */}
            <div className={styles.layerFront}>
              <TropicalLeafCluster className={styles.leafFrontCenter} idPrefix="fc" />
              <TropicalLeafCluster className={styles.leafFrontRight} idPrefix="fr" flipped />
            </div>
          </div>

          <h1 id="not-found-title" className={styles.headline}>
            Something went wrong, or this page could not be found...
          </h1>

          <p className={styles.subtext}>
            The coastal path you followed doesn&apos;t exist. Return to Tarangan Resort in Nagaon, Alibag to explore our cottages, pool, and dining.
          </p>

          <Link href="/" className={styles.glassHomeBtn}>
            <span className={styles.btnSheen} aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>

          <div className={styles.quickLinks}>
            <Link href="/rooms">Cottages &amp; Suites</Link>
            <span className={styles.sep}>•</span>
            <a href={HOTEL_API_CONFIG.bookingEngineUrl}>Book Online</a>
            <span className={styles.sep}>•</span>
            <a href={`tel:${RESORT_DATA.phone.replace(/\s+/g, '')}`}>
              Call {RESORT_DATA.formattedPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
