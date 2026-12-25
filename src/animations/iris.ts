import { gsap } from './gsap'
import { MOTION } from './settings'

/** Any element with the `iris` class has a round hole in it. These open and close the hole. */
const OPEN = '80vmax'
const SHUT = '-1vmax'

export function openIris(element: HTMLElement) {
  return gsap.fromTo(
    element,
    { '--iris': SHUT, visibility: 'visible' },
    {
      '--iris': OPEN,
      duration: MOTION.iris.open,
      ease: MOTION.iris.ease,
      onComplete: () => void gsap.set(element, { visibility: 'hidden' }),
    },
  )
}

export function closeIris(element: HTMLElement) {
  return gsap.fromTo(
    element,
    { '--iris': OPEN, visibility: 'visible' },
    { '--iris': SHUT, duration: MOTION.iris.close, ease: MOTION.iris.ease },
  )
}
