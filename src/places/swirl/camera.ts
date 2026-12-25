import { ease, mix } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import { cheer, wake } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const d = mix(4.4, 7.6, ease(0, 1, p)) * (s.tall ? 1.6 : 1)
  return cam(
    s,
    [Math.sin(0.3) * d, d * 0.52, d * 0.86],
    [0, 0, 0],
    1.35,
    { uA: [p, wake(s, 'galaxy', true), 0, 0], uB: [1, 0, 0, 0], uC: cheer(s, 'galaxy', 6.2832) },
    1,
  )
}
