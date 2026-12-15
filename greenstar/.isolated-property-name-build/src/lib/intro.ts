/**
 * Coordinates the first-visit loading curtain with hero entrance animations,
 * so hero headlines and controls reveal right as the curtain lifts.
 */
export const INTRO_KEY = 'greenstar-intro';
export const INTRO_LIFT_MS = 900;
export const INTRO_DONE_MS = 1600;

export function finishIntro(): void {
  try {
    sessionStorage.setItem(INTRO_KEY, '1');
  } catch {
    // storage unavailable
  }
  delete document.documentElement.dataset.introPlaying;
}
