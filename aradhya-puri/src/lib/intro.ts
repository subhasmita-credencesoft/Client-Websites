/**
 * Coordinates the loading curtain with the hero title intro, so the titles
 * rise only after the curtain has lifted (first visit of a session only).
 */
type IntroWindow = Window & { __introFirst?: boolean };

export const INTRO_KEY = 'aradhya-intro';
export const INTRO_EXTRA_MS = 1700;

export const markIntroFirst = (): void => {
  (window as IntroWindow).__introFirst = true;
};

/** Extra delay (ms) the hero should wait; consumed once. */
export const consumeIntroDelay = (): number => {
  const w = window as IntroWindow;
  const first = Boolean(w.__introFirst);
  w.__introFirst = false;
  return first ? INTRO_EXTRA_MS : 0;
};
