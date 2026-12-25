import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: 0.517, up: 0.26, size: 0.07, facing: 2.7 },
    { at: 0.8, across: 0.55, up: 0.28, size: 0.07, facing: 2.7 },
  ],
  tall: [
    { at: 0.25, across: 0.376, up: 0.36, size: 0.05, facing: 2.7 },
    { at: 0.8, across: 0.4, up: 0.38, size: 0.05, facing: 2.7 },
  ],
}
