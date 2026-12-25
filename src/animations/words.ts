import { gsap } from './gsap'
import { MOTION } from './settings'

/** The words inside an element, as made by the <Words> component. */
const wordsOf = (element: Element) => element.querySelectorAll('[data-word]')

/** Words hop in one after another. `direction` is -1 when the visitor scrolls back. */
export function wordsIn(element: HTMLElement, { delay = 0, direction = 1 } = {}) {
  const { duration, stagger, rise, ease } = MOTION.words.in
  gsap.set(element, { autoAlpha: 1, y: 0 })
  return gsap.fromTo(
    wordsOf(element),
    { opacity: 0, y: rise * direction },
    {
      opacity: 1,
      y: 0,
      duration,
      ease,
      delay,
      stagger: direction > 0 ? stagger : { each: stagger / 2, from: 'end' },
    },
  )
}

/** The whole line slips away at once, so nobody waits for it. */
export function wordsOut(element: HTMLElement, direction = 1) {
  const { duration, rise, ease } = MOTION.words.out
  gsap.killTweensOf(wordsOf(element))
  return gsap.to(element, { autoAlpha: 0, y: -rise * direction, duration, ease })
}
