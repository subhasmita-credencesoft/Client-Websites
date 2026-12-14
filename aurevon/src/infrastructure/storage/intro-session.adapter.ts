import { INTRO_EXTRA_MS, INTRO_KEY, type IntroStoragePort } from '@domain/ports/storage.port';

type IntroWindow = Window & { __introFirst?: boolean };

export const markIntroFirst = (): void => {
  (window as IntroWindow).__introFirst = true;
};

export const consumeIntroDelay = (): number => {
  const w = window as IntroWindow;
  const first = Boolean(w.__introFirst);
  w.__introFirst = false;
  return first ? INTRO_EXTRA_MS : 0;
};

export const introStorageAdapter: IntroStoragePort = {
  isFirstVisitAndMarkSeen: () => {
    try {
      if (sessionStorage.getItem(INTRO_KEY)) return false;
      sessionStorage.setItem(INTRO_KEY, '1');
      markIntroFirst();
      return true;
    } catch {
      markIntroFirst();
      return true;
    }
  },
  consumeIntroDelay,
};
