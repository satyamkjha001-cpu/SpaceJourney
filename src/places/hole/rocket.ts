import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.02, across: 0.74, up: 0.24, size: 0.11, facing: 0.3 },
    { at: 0.22, across: 0.76, up: 0.2, size: 0.11, facing: 0.3 },
    { at: 0.47, across: 0.36, up: 0.12, size: 0.065, facing: 0.35 },
    { at: 0.58, across: 0.4, up: 0.1, size: 0.07, facing: 2.5 },
    { at: 0.95, across: 0.52, up: 0.16, size: 0.1, facing: 2.45 },
  ],
  tall: [
    { at: 0.02, across: 0.4, up: 0.34, size: 0.07, facing: 0.3 },
    { at: 0.22, across: 0.42, up: 0.32, size: 0.07, facing: 0.3 },
    { at: 0.47, across: 0.3, up: 0.24, size: 0.05, facing: 0.35 },
    { at: 0.58, across: 0.36, up: 0.24, size: 0.05, facing: 2.5 },
    { at: 0.95, across: 0.42, up: 0.3, size: 0.07, facing: 2.45 },
  ],
}
