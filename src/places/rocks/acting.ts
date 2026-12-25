import { between, ease } from '@/engine/tools/math'
import type { Acting } from '@/places/types'

/** How cross the rocks are, 0 to 1. */
export const crossAt = (p: number) => ease(0.325, 0.36, p) * (1 - ease(0.55, 0.6, p))

/** Pip shakes while they rumble, then waves twice: to explain, and to say thank you. */
export const acting = (p: number): Acting => ({
  tremble: crossAt(p),
  wave: between(0.52, 0.55, 0.61, 0.64, p) + between(0.72, 0.75, 0.82, 0.86, p),
})
