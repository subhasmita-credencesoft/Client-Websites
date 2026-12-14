import type { CSSProperties } from 'react';

/** Join class names, skipping falsy values. */
export const cx = (...classes: Array<string | false | null | undefined>): string =>
  classes.filter(Boolean).join(' ');

/** Typed helper for passing CSS custom properties through `style`. */
export const cssVars = (vars: Record<string, string | number>): CSSProperties =>
  vars as unknown as CSSProperties;
