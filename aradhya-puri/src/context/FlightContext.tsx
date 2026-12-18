'use client';

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { clamp, easeInOutCubic } from '@/lib/utils';
import s from './Flight.module.scss';

export interface FlightRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface FlightRequest {
  src: string;
  rect: FlightRect;
  radius: number;
}

interface FlightApi {
  /** Called by a card just before navigating to the detail page. */
  begin: (request: FlightRequest) => void;
  /**
   * Called by the detail page on mount. Returns true if a flight was pending and has started;
   * `done` fires when the floating photo has landed on the target rectangle.
   */
  land: (getTarget: () => FlightRect, targetRadius: number, done: () => void) => boolean;
}

const FLIGHT_MS = 900;
const FlightContext = createContext<FlightApi | null>(null);

/**
 * Shared-element transition: a floating copy of the card photo flies from the
 * card's rectangle to the detail page's main image rectangle.
 */
export function FlightProvider({ children }: { children: ReactNode }) {
  const pending = useRef<FlightRequest | null>(null);
  const node = useRef<HTMLDivElement>(null);
  const safety = useRef<number>();
  const [active, setActive] = useState<FlightRequest | null>(null);

  const begin = useCallback((request: FlightRequest) => {
    pending.current = request;
    setActive(request);
    window.clearTimeout(safety.current);
    // if navigation never lands (e.g. cancelled), clear the overlay
    safety.current = window.setTimeout(() => {
      pending.current = null;
      setActive(null);
    }, 2500);
  }, []);

  const land = useCallback((getTarget: () => FlightRect, targetRadius: number, done: () => void) => {
    const request = pending.current;
    const el = node.current;
    if (!request || !el) return false;

    window.clearTimeout(safety.current);
    pending.current = null;
    const start = performance.now();

    const step = (now: number) => {
      const p = clamp((now - start) / FLIGHT_MS, 0, 1);
      const e = easeInOutCubic(p);
      const target = getTarget(); // measured live so late scroll resets self-correct
      const mix = (a: number, b: number) => a + (b - a) * e;
      el.style.left = `${mix(request.rect.left, target.left)}px`;
      el.style.top = `${mix(request.rect.top, target.top)}px`;
      el.style.width = `${mix(request.rect.width, target.width)}px`;
      el.style.height = `${mix(request.rect.height, target.height)}px`;
      el.style.borderRadius = `${mix(request.radius, targetRadius)}px`;
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        setActive(null);
        done();
      }
    };
    requestAnimationFrame(step);
    return true;
  }, []);

  const api = useMemo<FlightApi>(() => ({ begin, land }), [begin, land]);

  return (
    <FlightContext.Provider value={api}>
      {children}
      {active && (
        <div
          ref={node}
          className={s.flight}
          aria-hidden="true"
          style={{
            left: active.rect.left,
            top: active.rect.top,
            width: active.rect.width,
            height: active.rect.height,
            borderRadius: active.radius,
            backgroundImage: `url("${active.src}")`,
          }}
        />
      )}
    </FlightContext.Provider>
  );
}

export function useFlight(): FlightApi {
  const ctx = useContext(FlightContext);
  if (!ctx) throw new Error('useFlight must be used inside <FlightProvider>');
  return ctx;
}
