import { cam } from '@/engine/tools/camera'
import { blinkAt } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'

export const camera: Camera = (_, s) => {
  return cam(s, [0, 0.3, s.tall ? 13.5 : 6.6], [0, s.tall ? -0.9 : -0.1, 0], 1.6, {
    uA: [s.shape, 1 - blinkAt(s.time, 2), s.turn[0], s.turn[1]],
    uB: [0, 0, 1, s.poke],
  })
}
