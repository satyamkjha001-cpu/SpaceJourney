import { bubble, song, wave } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** Waves, and now and then a whale. */
export const sound: PlaceSound = (k) => {
  const w = k.air('pink', 'lowpass', 900, 0.4, 0.05)
  k.sway(w.g, 0.13, 0.02)
  k.every(4.4, 5.4, (t) => wave(k, t, 0.62, rnd(-0.6, 0.6)), 0)
  k.every(7, 12, (t) => song(k, t, 0.07), 4)
  k.every(0.5, 2, (t) => bubble(k, t, rnd(500, 900), 0.018, rnd(-0.7, 0.7)))
}
