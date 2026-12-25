import type { RocketPath } from '@/places/types'

/** Where Pip's rocket flies here. Size 0 means it is out of sight. See RocketKey for what the numbers mean. */
export const rocket: RocketPath = {
  wide: [{ at: 0.5, across: 0.1, up: 0.35, size: 0, facing: 0.2 }],
  tall: [{ at: 0.5, across: 0.1, up: 0.35, size: 0, facing: 0.2 }],
}
