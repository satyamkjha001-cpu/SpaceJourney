import { chime } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** Icy wind. */
export const sound: PlaceSound = (k) => {
  const a = k.air('pink', 'bandpass', 1500, 2.6, 0.2),
    b = k.air('pink', 'bandpass', 700, 1, 0.14)
  k.sway(a.f, 0.19, 600)
  k.sway(a.g, 0.31, 0.09)
  k.sway(b.f, 0.13, 250)
  k.every(0.4, 1.3, (t) => chime(k, t, rnd(2200, 4200), 0.018, rnd(-0.8, 0.8)))
}
