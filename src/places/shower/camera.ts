import { ease } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import { since } from '@/engine/tools/reactions'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  return cam(s, [0, 0, s.tall ? 9 : 6.5], [0, 0, 0], 1.3, {
    uA: [p, 0, 0, 0],
    uC: ((q: number) => [
      s.star,
      q < 1.7 ? Math.sin((q / 1.7) * Math.PI) * 0.75 : 0,
      ease(0, 1.7, q) * 12.566,
      q < 1.1 ? 0.02 + (q / 1.1) * 0.98 : 0,
    ])(since(s, 'star')),
  })
}
