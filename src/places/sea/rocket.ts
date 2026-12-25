import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: 0.047, up: 0.17, size: 0.11, facing: 0.35 },
    { at: 0.8, across: 0.05, up: 0.19, size: 0.11, facing: 0.35 },
  ],
  tall: [
    { at: 0.25, across: -0.094, up: 0.1, size: 0.075, facing: 0.35 },
    { at: 0.8, across: -0.1, up: 0.12, size: 0.075, facing: 0.35 },
  ],
}
