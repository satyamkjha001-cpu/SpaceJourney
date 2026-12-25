import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: -0.545, up: 0.22, size: 0.11, facing: 0.45 },
    { at: 0.8, across: -0.58, up: 0.24, size: 0.11, facing: 0.45 },
  ],
  tall: [
    { at: 0.25, across: -0.376, up: 0.36, size: 0.075, facing: 0.45 },
    { at: 0.8, across: -0.4, up: 0.38, size: 0.075, facing: 0.45 },
  ],
}
