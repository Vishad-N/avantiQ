'use client';
import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';
const listeners = new Set();
const notify = () => listeners.forEach(f => f());

export function setPaused(paused) {
  document.documentElement.dataset.motion = paused ? 'off' : 'on';
  try { localStorage.setItem('aq-motion', paused ? 'off' : 'on'); } catch {}
  notify();
}
const subscribe = f => {
  listeners.add(f);
  const mq = matchMedia(QUERY);
  mq.addEventListener('change', f);
  return () => { listeners.delete(f); mq.removeEventListener('change', f); };
};
const snapshot = () => !matchMedia(QUERY).matches && document.documentElement.dataset.motion !== 'off';

/** true when movement is allowed: no reduced-motion preference and not paused on the page */
export const useMotion = () => useSyncExternalStore(subscribe, snapshot, () => true);
