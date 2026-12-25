import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: -0.583, up: 0.2, size: 0.12, facing: 0.5 },
    { at: 0.8, across: -0.62, up: 0.22, size: 0.12, facing: 0.5 },
  ],
  tall: [
    { at: 0.25, across: -0.329, up: 0.33, size: 0.08, facing: 0.5 },
    { at: 0.8, across: -0.35, up: 0.35, size: 0.08, facing: 0.5 },
  ],
}
