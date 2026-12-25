import { between } from '@/engine/tools/math'
import type { Acting } from '@/places/types'

/** Pip waves to Ember: hold on! */
export const acting = (p: number): Acting => ({ wave: between(0.48, 0.52, 0.62, 0.66, p) })
