import { ease } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import { since, wake, wob } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  return cam(
    s,
    [0, 0, (6.4 - p * 0.6) * (s.tall ? 1.75 : 1)],
    [s.tall ? 0.5 : 0.1, s.tall ? -0.5 : 0.12, 0],
    1.7,
    {
      uA: [ease(0.05, 0.85, p), wake(s, 'moon', p > 0.55), 0, 0],
      uC: [
        ...wob(s, 'moon'),
        ...((q: number) => [
          Math.sin(Math.min(1, q / 1.5) * Math.PI) * (q < 1.5 ? 1 : 0),
          ease(0, 1.8, q) * 1.178,
        ])(since(s, 'sun')),
      ],
      uB: [-s.mx * 0.35, 0, 0, 0],
    },
  )
}
