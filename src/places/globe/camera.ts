import { ease, mix } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const d = mix(8.8, 4.6, ease(0, 1, p)) * (s.tall ? 1.95 : 1)
  return cam(s, [0, 0.35, d], [0, s.tall ? -0.7 : -0.05, 0], 1.5, {
    uA: [p, 0, 0, 0],
    uB: [p * 1.2, 0, 0, 0],
  })
}
