import { ease } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  return cam(s, [0, 0, s.tall ? 15 : 7.8], [0, s.tall ? -0.5 : -0.1, 0], 1.5, {
    uA: [ease(0.12, 1, p), p < 0.22 ? 1 : 0, 0, 0],
  })
}
