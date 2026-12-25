import type { RefObject } from 'react'
import { gsap, useGSAP } from './gsap'
import { MOTION } from './settings'

/** Pops a card up when `open` turns true and tucks it away when it turns false. Children with data-reveal follow one by one. */
export function useCardMotion(card: RefObject<HTMLElement | null>, open: boolean, still: boolean) {
  useGSAP(
    () => {
      const element = card.current
      if (!element) return
      const parts = element.querySelectorAll('[data-reveal]')
      // Visible at once, so that a button inside can take the keyboard focus straight away.
      if (open) gsap.set(element, { visibility: 'visible' })
      if (still) return void gsap.set(element, { autoAlpha: open ? 1 : 0 })
      if (!open) {
        gsap.to(element, { autoAlpha: 0, y: 14, scale: 0.97, ...MOTION.card.out })
        return
      }
      const { duration, ease, stagger } = MOTION.card.in
      gsap.fromTo(element, { opacity: 0, y: 26, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration, ease })
      gsap.fromTo(parts, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration, stagger, delay: 0.08 })
    },
    { dependencies: [open, still] },
  )
}
