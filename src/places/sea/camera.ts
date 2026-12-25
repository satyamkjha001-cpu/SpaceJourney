import { clamp } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import { leap, since, wake, wob } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  return cam(
    s,
    [0, 1.75, s.tall ? 8.2 : 6.6],
    [0, s.tall ? 0.9 : 1.35, 0],
    1.3,
    {
      uA: [clamp((p - 0.06) / 0.88), wake(s, 'tide', p % 0.34 <= 0.22), 0, s.tall ? 0.42 : 1],
      uB: [s.tall ? 0.35 : 1.5, ...wob(s, 'tide'), 0],
      uC: leap(since(s, 'whale')),
    },
    0.6,
  )
}
