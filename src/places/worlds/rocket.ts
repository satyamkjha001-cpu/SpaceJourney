import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.03, across: 0.62, up: 0.16, size: 0.11, facing: 2.5 },
    { at: 0.2, across: 0.6, up: 0.12, size: 0.115, facing: 2.5 },
    { at: 0.29, across: 0.46, up: 0.2, size: 0.1, facing: 0.5 },
    { at: 0.37, across: 0.6, up: 0.1, size: 0.115, facing: 2.5 },
    { at: 0.44, across: 0.6, up: 0.1, size: 0.115, facing: 2.5 },
    { at: 0.5, across: 0.8, up: 0.21, size: 0.09, facing: 2.7 },
    { at: 0.57, across: 0.8, up: 0.2, size: 0.09, facing: 2.6 },
    { at: 0.65, across: 0.66, up: 0.14, size: 0.105, facing: 2.4 },
    { at: 0.72, across: 0.44, up: 0.2, size: 0.1, facing: 0.5 },
    { at: 0.8, across: 0.5, up: 0.02, size: 0.125, facing: 2.5 },
    { at: 0.97, across: 0.6, up: 0.16, size: 0.11, facing: 2.5 },
  ],
  tall: [
    { at: 0.03, across: 0.35, up: 0.31, size: 0.07, facing: 2.5 },
    { at: 0.2, across: 0.32, up: 0.29, size: 0.075, facing: 2.5 },
    { at: 0.29, across: 0.1, up: 0.33, size: 0.065, facing: 0.5 },
    { at: 0.37, across: 0.32, up: 0.29, size: 0.075, facing: 2.5 },
    { at: 0.44, across: 0.32, up: 0.29, size: 0.075, facing: 2.5 },
    { at: 0.5, across: 0.56, up: 0.37, size: 0.06, facing: 2.7 },
    { at: 0.57, across: 0.56, up: 0.37, size: 0.06, facing: 2.6 },
    { at: 0.65, across: 0.35, up: 0.31, size: 0.07, facing: 2.4 },
    { at: 0.72, across: 0.1, up: 0.33, size: 0.065, facing: 0.5 },
    { at: 0.8, across: 0.28, up: 0.27, size: 0.075, facing: 2.5 },
    { at: 0.97, across: 0.35, up: 0.31, size: 0.07, facing: 2.5 },
  ],
}
