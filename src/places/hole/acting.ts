import { between, ease } from '@/engine/tools/math'
import type { Acting } from '@/places/types'

/** How hard the void is pulling, 0 to 1. */
export const pullAt = (p: number) => ease(0.28, 0.44, p) * (1 - ease(0.5, 0.56, p))

export const acting = (p: number): Acting => ({
  pull: pullAt(p),
  wave: between(0.52, 0.55, 0.62, 0.66, p) + ease(0.8, 0.84, p),
})
