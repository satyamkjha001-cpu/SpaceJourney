import type { PlaceSound } from '@/places/types'

/** Slow, turning light. */
export const sound: PlaceSound = (k) => {
  for (const [i, f] of [220, 277, 330, 415].entries()) {
    const p = k.pan(0),
      h = k.hum('triangle', f, 0.03, p)
    k.sway(p.pan, 0.09 + i * 0.02, 0.8)
    k.sway(h.g, 0.12 + i * 0.05, 0.02)
  }
  const s = k.air('white', 'bandpass', 2400, 5, 0.05)
  k.sway(s.f, 0.1, 1500)
}
