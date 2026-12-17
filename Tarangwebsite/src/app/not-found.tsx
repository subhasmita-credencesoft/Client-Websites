import React from 'react';
import Link from 'next/link';
import { RESORT_DATA } from '@/data/resortData';
import { HOTEL_API_CONFIG } from '@/services/hotelApi';
import styles from './NotFoundPage.module.scss';

function TropicalLeafCluster({
  className,
  flip = false,
  idPrefix,
}: {
  className?: string;
  flip?: boolean;
  idPrefix: string;
}) {
  const lightId = `leafLight-${idPrefix}`;
  const darkId = `leafDark-${idPrefix}`;
  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: 'scaleX(-1) rotate(-8deg)' } : undefined}
    >
      <defs>
        <linearGradient id={lightId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B9B54" />
          <stop offset="55%" stopColor="#1D6633" />
          <stop offset="100%" stopColor="#0A3317" />
        </linearGradient>
        <linearGradient id={darkId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#072812" />
          <stop offset="65%" stopColor="#144F27" />
          <stop offset="100%" stopColor="#2A8042" />
        </linearGradient>
      </defs>

      {/* Secondary shaded frond */}
      <path
        d="M126 196 C106 144, 62 110, 14 108 C42 84, 88 86, 124 128 C118 76, 140 28, 178 10 C176 54, 158 104, 134 146 Z"
        fill={`url(#${darkId})`}
      />
      {/* Main lush botanical leaf cluster */}
      <path
        d="M128 206 C132 146, 102 92, 46 58 C88 46, 124 72, 138 118 C154 68, 198 34, 246 42 C216 84, 172 116, 144 152 C176 132, 214 134, 244 156 C206 174, 166 174, 138 198 Z"
        fill={`url(#${lightId})`}
      />
      {/* Subtle central leaf veins */}
      <path
        d="M132 198 C126 146, 98 104, 58 68 M136 168 C158 122, 192 78, 232 52 M138 184 C168 164, 200 156, 232 156"
        stroke="rgba(167, 233, 180, 0.28)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className={styles.notFoundSection} aria-labelledby="not-found-title">
      <div className={styles.bgPhoto} aria-hidden="true" />
      <div className={styles.bgVignette} aria-hidden="true" />

      <div className={styles.centerStage}>
        <div className={styles.codeStage}>
          <TropicalLeafCluster className={styles.leafBackLeft} idPrefix="bl" />
          <TropicalLeafCluster className={styles.leafBackTop} flip idPrefix="bt" />

          <div className={styles.errorCode} aria-label="404">
            <span className={styles.digit}>4</span>
            <span className={styles.digit}>0</span>
            <span className={styles.digit}>4</span>
          </div>

          <TropicalLeafCluster className={styles.leafFrontCenter} idPrefix="fc" />
          <TropicalLeafCluster className={styles.leafFrontRight} flip idPrefix="fr" />
        </div>

        <h1 id="not-found-title" className={styles.headline}>
          Something went wrong, or this page could not be found...
        </h1>

        <p className={styles.subtext}>
          The coastal path you followed doesn&apos;t exist. Return to Tarangan Resort in Nagaon, Alibag to explore our cottages, pool, and dining.
        </p>

        <Link href="/" className={styles.glassHomeBtn}>
          Back to Homepage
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
    </section>
  );
}
