import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [
    { at: 0.04, across: 0.74, up: -0.22, size: 0.11, facing: 2.5 },
    { at: 0.3, across: 0.8, up: -0.06, size: 0.11, facing: 2.6 },
    { at: 0.52, across: 0.44, up: -0.16, size: 0.14, facing: 2.45 },
    { at: 0.72, across: 0.46, up: -0.18, size: 0.14, facing: 2.35 },
    { at: 0.96, across: 0.6, up: -0.02, size: 0.12, facing: 2.5 },
  ],
  tall: [
    { at: 0.04, across: 0.5, up: -0.12, size: 0.07, facing: 2.5 },
    { at: 0.3, across: 0.55, up: -0.02, size: 0.07, facing: 2.6 },
    { at: 0.52, across: 0.44, up: -0.09, size: 0.085, facing: 2.45 },
    { at: 0.72, across: 0.46, up: -0.1, size: 0.085, facing: 2.35 },
    { at: 0.96, across: 0.45, up: -0.02, size: 0.08, facing: 2.5 },
  ],
}
