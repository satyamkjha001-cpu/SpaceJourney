import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: -0.282, up: 0.26, size: 0.05, facing: 0.2 },
    { at: 0.8, across: -0.3, up: 0.28, size: 0.05, facing: 0.2 },
  ],
  tall: [
    { at: 0.25, across: -0.282, up: 0.3, size: 0.04, facing: 0.2 },
    { at: 0.8, across: -0.3, up: 0.32, size: 0.04, facing: 0.2 },
  ],
}
