import { breeze, crickets } from '@/audio/instruments'
import type { PlaceSound } from '@/places/types'

/** A quiet night. */
export const sound: PlaceSound = (k) => {
  breeze(k, 420, 0.16)
  crickets(k, 0.035, 0.9, 2.2)
}
