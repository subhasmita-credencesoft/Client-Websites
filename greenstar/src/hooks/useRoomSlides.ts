import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function useRoomSlides(property: string) {
  const reducedMotion = useReducedMotion();
  const [indices, setIndices] = useState<Record<number, number>>({});
  const cards = useRef(new Map<number, { node: HTMLDivElement; count: number }>());
  const pausedUntil = useRef(new Map<number, number>());
  const touch = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    setIndices({});
    pausedUntil.current.clear();
  }, [property]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const ready = [...cards.current].filter(([id, { node, count }]) => {
        if (count < 2 || (pausedUntil.current.get(id) ?? 0) > Date.now()) return false;
        const box = node.getBoundingClientRect();
        return box.bottom > 0 && box.top < window.innerHeight &&
          !node.matches(':focus-within') && node.querySelector('img')?.complete;
      });
      if (!ready.length) return;
      setIndices(prev => {
        const next = { ...prev };
        for (const [id, { count }] of ready) next[id] = ((prev[id] ?? 0) + 1) % count;
        return next;
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [property, reducedMotion]);

  return (id: number, count: number) => {
    const index = (indices[id] ?? 0) % count;
    const select = (value: number) => {
      pausedUntil.current.set(id, Date.now() + 12000);
      setIndices(prev => ({ ...prev, [id]: (value + count) % count }));
    };
    const bind = {
      ref(node: HTMLDivElement | null) {
        if (node) cards.current.set(id, { node, count });
        else cards.current.delete(id);
      },
      onTouchStart(event: TouchEvent) {
        const point = event.touches[0];
        touch.current = event.touches.length === 1 ? { id, x: point.clientX, y: point.clientY } : null;
      },
      onTouchEnd(event: TouchEvent) {
        const start = touch.current;
        touch.current = null;
        if (!start || start.id !== id || count < 2) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - start.x;
        if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(point.clientY - start.y) * 1.5) {
          select(index + (dx < 0 ? 1 : -1));
        }
      },
    };
    return { index, select, bind };
  };
}
