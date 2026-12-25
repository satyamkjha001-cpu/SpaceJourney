import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: -0.517, up: 0.26, size: 0.11, facing: 0.4 },
    { at: 0.8, across: -0.55, up: 0.28, size: 0.11, facing: 0.4 },
  ],
  tall: [
    { at: 0.25, across: -0.282, up: 0.33, size: 0.08, facing: 0.4 },
    { at: 0.8, across: -0.3, up: 0.35, size: 0.08, facing: 0.4 },
  ],
}
