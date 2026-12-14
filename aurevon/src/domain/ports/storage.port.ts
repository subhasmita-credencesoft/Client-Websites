export const INTRO_KEY = 'aurevon-intro';
export const INTRO_EXTRA_MS = 1700;

export interface IntroStoragePort {
  isFirstVisitAndMarkSeen: () => boolean;
  consumeIntroDelay: () => number;
}
