import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: 0.113, up: -0.02, size: 0.15, facing: -1.05 },
    { at: 0.8, across: 0.12, up: 0, size: 0.15, facing: -1.05 },
  ],
  tall: [
    { at: 0.25, across: 0.047, up: 0.02, size: 0.1, facing: -1.05 },
    { at: 0.8, across: 0.05, up: 0.04, size: 0.1, facing: -1.05 },
  ],
}
