import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: 0.338, up: 0.1, size: 0.13, facing: 0.5 },
    { at: 0.8, across: 0.36, up: 0.12, size: 0.13, facing: 0.5 },
  ],
  tall: [
    { at: 0.25, across: 0.282, up: -0.1, size: 0.085, facing: 0.5 },
    { at: 0.8, across: 0.3, up: -0.08, size: 0.085, facing: 0.5 },
  ],
}
