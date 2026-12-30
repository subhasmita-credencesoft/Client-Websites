'use client';

import { useEffect, useRef, useState } from 'react';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { EXPERIENCES } from '@/data/experiences';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { Parallax } from '@/components/ui/Parallax';
import { Reveal } from '@/components/ui/Reveal';
import s from './ExperienceRows.module.scss';

/** Alternating full-width feature rows, one per experience. */
export function ExperienceRows() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = !scoped || selectedProperty.slug === PROPERTIES[1].slug;
  const items = isPremium ? EXPERIENCES : EXPERIENCES.filter((item) => item.slug !== 'sky-lantern');
  const sectionRef = useRef<HTMLElement>(null);
  const [trail, setTrail] = useState<{
    width: number;
    height: number;
    links: Array<{ path: string; nodes: Array<{ x: number; y: number }> }>;
  } | null>(null);
  const [visibleLinks, setVisibleLinks] = useState<boolean[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const measure = () => {
      const sectionRect = section.getBoundingClientRect();
      const width = section.clientWidth;
      const height = section.scrollHeight;
      const rows = Array.from(section.querySelectorAll<HTMLElement>('[data-experience-row]'));
      const stacked = window.matchMedia('(max-width: 1000px)').matches;
      const points = rows.map((row, index) => {
        const rowRect = row.getBoundingClientRect();
        const photo = row.querySelector<HTMLElement>('[data-experience-media]');
        const photoRect = photo?.getBoundingClientRect();
        const x = stacked
          ? width * (index % 2 === 0 ? 0.1 : 0.9)
          : (photoRect ? photoRect.left + photoRect.width / 2 - sectionRect.left : width / 2);
        return {
          x,
          top: rowRect.top - sectionRect.top,
          bottom: rowRect.bottom - sectionRect.top,
        };
      });
      const links = points.slice(0, -1).map((point, index) => {
        const next = points[index + 1];
        const gap = Math.max(0, next.top - point.bottom);
        const bend = Math.max(12, gap * 0.42);
        return {
          path: `M ${point.x} ${point.bottom} C ${point.x} ${point.bottom + bend}, ${next.x} ${next.top - bend}, ${next.x} ${next.top}`,
          nodes: [{ x: point.x, y: point.bottom }, { x: next.x, y: next.top }],
        };
      });
      setTrail({ width, height, links });
      setVisibleLinks((previous) => previous.length === links.length ? previous : links.map((_, index) => previous[index] ?? false));
    };

    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(section);
    section.querySelectorAll('[data-experience-row]').forEach((row) => observer?.observe(row));
    window.addEventListener('resize', measure, { passive: true });
    const rowObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const rowIndex = Number((entry.target as HTMLElement).dataset.experienceIndex);
          if (rowIndex > 0) setVisibleLinks((previous) => previous.map((visible, index) => visible || index === rowIndex - 1));
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -12% 0px' });
    const rows = Array.from(section.querySelectorAll<HTMLElement>('[data-experience-row]'));
    if (rowObserver) rows.forEach((row) => rowObserver.observe(row));
    else setVisibleLinks(rows.slice(1).map(() => true));

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleLinks(rows.slice(1).map(() => true));
    }

    return () => {
      observer?.disconnect();
      rowObserver?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isPremium]);

  return (
    <section ref={sectionRef} className={s.section}>
      {trail && trail.links.length > 0 && (
        <svg
          className={s.trail}
          viewBox={`0 0 ${trail.width} ${trail.height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="experienceRopeGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5d7a2" />
              <stop offset="48%" stopColor="#ad7447" />
              <stop offset="100%" stopColor="#e5bd82" />
            </linearGradient>
          </defs>
          {trail.links.map((link, index) => (
            <g key={index} className={cx(s.trailLink, visibleLinks[index] && s.trailLinkVisible)}>
              <path className={s.ropeGlow} pathLength="1" d={link.path} />
              <path className={s.ropeShadow} pathLength="1" d={link.path} />
              <path className={s.rope} pathLength="1" d={link.path} />
              <path className={s.ropeBraid} pathLength="1" d={link.path} />
              <path className={s.ropeShimmer} pathLength="1" d={link.path} style={{ animationDelay: `${index * 0.32}s` }} />
              {link.nodes.map((node, nodeIndex) => (
                <g key={nodeIndex} className={s.waypoint} transform={`translate(${node.x} ${node.y})`}>
                  <circle className={s.waypointPulse} r="19" />
                  <circle className={s.waypointOrbit} r="12" />
                  <circle className={s.waypointRing} r="8" />
                  <circle className={s.waypointCore} r="3.5" />
                </g>
              ))}
            </g>
          ))}
        </svg>
      )}
      {items.map((item, i) => (
        <article key={item.slug} id={item.slug} data-experience-row data-experience-index={i} className={cx(s.row, i % 2 === 1 && s.flip)}>
          <Reveal className={s.media}>
            <Parallax speed={0.12} className={s.frame}>
              <div data-experience-media className={s.photo} style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={item.image} position={`center ${item.position}`} />
              </div>
            </Parallax>
          </Reveal>

          <Reveal delay={120} className={s.copy}>
            <span className={s.no}>{String(i + 1).padStart(2, '0')}</span>
            <p className={s.tag}>
              {item.tag} · {isPremium ? item.when : `${item.when.split(' · ')[0]} · check route`}
            </p>
            <h2>{item.title}</h2>
            <p className={s.blurb}>{item.blurb}</p>
            <ul>
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </Reveal>
        </article>
      ))}
    </section>
  );
}
