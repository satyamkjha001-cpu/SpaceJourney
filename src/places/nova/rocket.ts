import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.25, across: 0.658, up: -0.2, size: 0.12, facing: 2.6 },
    { at: 0.8, across: 0.7, up: -0.18, size: 0.12, facing: 2.6 },
  ],
  tall: [
    { at: 0.25, across: 0.423, up: -0.1, size: 0.08, facing: 2.6 },
    { at: 0.8, across: 0.45, up: -0.08, size: 0.08, facing: 2.6 },
  ],
}
