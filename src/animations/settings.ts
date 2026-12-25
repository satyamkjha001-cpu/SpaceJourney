/**
 * Every timing of the page's own movement, in seconds, in one place.
 * Eases are GSAP names: https://gsap.com/docs/v3/Eases
 */
export const MOTION = {
  /** how long the story takes to catch up with the scroll: more is softer, less is snappier */
  scrollLag: 0.8,

  /** the words */
  words: {
    in: { duration: 0.55, stagger: 0.028, rise: 18, ease: 'back.out(1.7)' },
    out: { duration: 0.22, rise: 10, ease: 'power2.in' },
  },

  /** the "What is this?" card and the card of a world */
  card: {
    in: { duration: 0.5, ease: 'back.out(1.5)', stagger: 0.06 },
    out: { duration: 0.22, ease: 'power2.in' },
  },

  /** the cartoon circle that opens the story and hides long jumps */
  iris: { close: 0.55, open: 0.9, ease: 'power2.inOut' },

  /** flying up to a world, between worlds, and back */
  visit: { duration: 1.2, ease: 'power3.inOut' },
  /** the friend with no shape */
  reshape: { duration: 0.9, ease: 'power3.inOut' },
  /** Pip turning back to the telescope after "Say hello" */
  hello: { delay: 0.4, duration: 2, ease: 'sine.inOut' },
}
