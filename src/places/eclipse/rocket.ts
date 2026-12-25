import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: 0.62, up: -0.1, size: 0.13, facing: 0.45 },
    { at: 0.8, across: 0.66, up: -0.08, size: 0.13, facing: 0.45 },
  ],
  tall: [
    { at: 0.25, across: 0.329, up: -0.02, size: 0.085, facing: 0.5 },
    { at: 0.8, across: 0.35, up: 0, size: 0.085, facing: 0.5 },
  ],
}
