import { breeze, chime, crickets } from '@/audio/instruments'
import type { PlaceSound } from '@/places/types'

/** The night again, with a music box. */
export const sound: PlaceSound = (k) => {
  breeze(k, 420, 0.13)
  crickets(k, 0.022, 1.2, 2.8)
  let i = 0
  const T = [659, 784, 1047, 0, 988, 784, 880, 0, 784, 659, 587, 0, 659, 0, 523, 0]
  k.every(
    0.55,
    0.555,
    (t) => {
      const f = T[i++ % 16]
      if (f) chime(k, t, f, 0.042, 0.15)
    },
    1,
  )
}
