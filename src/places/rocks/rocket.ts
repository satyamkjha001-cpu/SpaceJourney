import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.04, across: -0.42, up: 0.02, size: 0.14, facing: 0.75 },
    { at: 0.33, across: -0.24, up: 0.02, size: 0.14, facing: 0.75 },
    { at: 0.46, across: -0.56, up: 0, size: 0.125, facing: 0.6 },
    { at: 0.8, across: -0.52, up: 0.02, size: 0.125, facing: 0.75 },
    { at: 0.97, across: 0.4, up: 0.09, size: 0.1, facing: 0.7 },
  ],
  tall: [
    { at: 0.04, across: -0.25, up: -0.13, size: 0.08, facing: 0.8 },
    { at: 0.33, across: -0.1, up: -0.07, size: 0.08, facing: 0.9 },
    { at: 0.46, across: -0.15, up: -0.17, size: 0.075, facing: 0.6 },
    { at: 0.8, across: -0.15, up: -0.16, size: 0.075, facing: 0.9 },
    { at: 0.97, across: 0, up: 0.06, size: 0.065, facing: 0.8 },
  ],
}
