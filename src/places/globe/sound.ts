import { breeze } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** Birds, very far below. */
export const sound: PlaceSound = (k) => {
  for (const [f, v] of [
    [196, 0.04],
    [247, 0.03],
    [294, 0.03],
    [392, 0.018],
  ]) {
    const h = k.hum('sine', f, v)
    k.sway(h.g, rnd(0.07, 0.14), v * 0.5)
  }
  breeze(k, 700, 0.06)
  k.every(1.2, 3.4, (t) => {
    const f = rnd(2300, 3300),
      p = rnd(-0.7, 0.7),
      n = (2 + Math.random() * 3) | 0
    for (let i = 0; i < n; i++)
      k.note(t + i * 0.13, f * rnd(0.92, 1.1), {
        f1: f * rnd(1.1, 1.35),
        dur: 0.09,
        a: 0.012,
        v: 0.028,
        pan: p,
      })
  })
}
