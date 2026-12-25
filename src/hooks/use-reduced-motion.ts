import { useSyncExternalStore } from 'react'

const query = matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(listener: () => void) {
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}

/** True when the visitor has asked their device for less movement. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => query.matches)
}
