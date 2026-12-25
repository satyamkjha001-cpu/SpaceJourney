import { breeze, chime, wave } from '@/audio/instruments'
import { rnd } from '@/audio/random'
import type { PlaceSound } from '@/places/types'

/** A foghorn on a very small shore. */
export const sound: PlaceSound = (k) => {
  breeze(k, 380, 0.16)
  k.every(
    7,
    8.5,
    (t) => {
      for (const [f, v] of [
        [147, 0.1],
        [220, 0.06],
        [294, 0.025],
      ])
        k.note(t, f, { f1: f * 0.97, dur: 3.2, a: 0.35, v, type: 'triangle' })
    },
    1.2,
  )
  k.every(3.9, 3.95, (t) => chime(k, t, 880, 0.03, 0.3))
  k.every(3, 5, (t) => wave(k, t, 0.1, rnd(-0.5, 0.5)))
}
