import { useSyncExternalStore } from 'react';

/**
 * Whether the page should hold still. The visitor's own choice from the motion toggle wins and
 * is remembered; until they make one, it follows their system's reduced-motion setting.
 * `calm` has the same shape as a MediaQueryList, so animations can listen to it the same way.
 */
const KEY = 'motion';
const system = matchMedia('(prefers-reduced-motion: reduce)');
const events = new EventTarget();

let choice: 'on' | 'off' | null = (() => {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === 'on' || saved === 'off' ? saved : null;
  } catch {
    return null;
  }
})();

export const calm = {
  get matches() {
    return choice ? choice === 'off' : system.matches;
  },
  addEventListener(_type: 'change', fn: () => void) {
    events.addEventListener('change', fn);
  },
  removeEventListener(_type: 'change', fn: () => void) {
    events.removeEventListener('change', fn);
  },
};

/** Marks the page so CSS can stop its own animations too (see index.css). */
const mark = () => {
  document.documentElement.dataset.motion = calm.matches ? 'off' : 'on';
};

const changed = () => {
  mark();
  events.dispatchEvent(new Event('change'));
};

system.addEventListener('change', () => {
  if (!choice) changed();
});
mark();

export function setMotion(on: boolean) {
  choice = on ? 'on' : 'off';
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Private browsing can refuse storage; the choice still holds for this visit.
  }
  changed();
}

const subscribe = (fn: () => void) => {
  calm.addEventListener('change', fn);
  return () => calm.removeEventListener('change', fn);
};

/** True while the page should hold still; re-renders when that changes. */
export function useCalm() {
  return useSyncExternalStore(subscribe, () => calm.matches);
}
