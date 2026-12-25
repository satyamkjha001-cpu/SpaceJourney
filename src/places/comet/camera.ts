import { mix } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import { cheer, since, wake } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  return cam(s, [0, 0, (9.4 - p) * (s.tall ? 1.5 : 1)], [mix(-0.6, 2.4, p), s.tall ? 0 : 0.75, 0], 1.5, {
    uA: [1, 0.9, 0, 0],
    uB: [p > 0.75 && since(s, 'comet') > 3 ? 0 : wake(s, 'comet', true), 0, 0, 0],
    uC: ((q: number[]) => [q[0], q[2], -q[1], q[3]])(cheer(s, 'comet', 6.2832)),
  })
}
