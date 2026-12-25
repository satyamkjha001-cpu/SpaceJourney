import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** Soft and squashy. */
export const sound: PlaceSound = (k) => {
  const p = k.hum('sine', 196, 0.06)
  k.sway(p.f, 0.8, 14)
  k.sway(p.g, 0.8, 0.03)
  k.hum('sine', 294, 0.025)
  k.every(0.7, 1.9, (t) => {
    const f = rnd(180, 420)
    k.note(t, f, { f1: f * rnd(1.4, 2.2), dur: 0.22, a: 0.03, v: 0.08, pan: rnd(-0.5, 0.5) })
  })
}
