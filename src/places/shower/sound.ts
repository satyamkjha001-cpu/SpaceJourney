import { BELL, breeze, chime } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** Glitter, and stars rushing by. */
export const sound: PlaceSound = (k) => {
  breeze(k, 1500, 0.05, 0.2)
  k.every(0.16, 0.6, (t) => chime(k, t, BELL[(Math.random() * 8) | 0] * 2, rnd(0.015, 0.045), rnd(-0.8, 0.8)))
  k.every(1.6, 3.2, (t) =>
    k.puff(t, { kind: 'pink', f: 3800, f1: 600, q: 1.2, dur: 1.3, a: 0.15, v: 0.1, pan: rnd(-0.6, 0.6) }),
  )
}
