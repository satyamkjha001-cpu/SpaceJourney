import { BELL, breeze, chime, crickets } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** The hill with nobody on it. */
export const sound: PlaceSound = (k) => {
  breeze(k, 330, 0.24, 0.08)
  breeze(k, 900, 0.07, 0.13)
  crickets(k, 0.014, 3, 6)
  k.every(3.5, 5, (t) => chime(k, t, BELL[(Math.random() * 5) | 0] / 2, 0.035, rnd(-0.5, 0.5)), 1)
}
