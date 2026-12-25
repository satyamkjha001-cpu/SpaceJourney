import { cam } from '@/engine/tools/camera'
import { cheer } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const a = -0.5 + p * 0.8,
    d = s.tall ? 11 : 6.2
  return cam(s, [Math.sin(a) * d, 1.2, Math.cos(a) * d], [0, s.tall ? -0.2 : 0.45, 0], 1.6, {
    uC: cheer(s, 'lighthouse', 12.5664),
  })
}
