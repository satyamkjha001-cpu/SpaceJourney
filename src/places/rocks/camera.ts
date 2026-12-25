import { ease, mix } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import { blinkAt, since, wob } from '@/engine/tools/reactions'
import { crossAt } from './acting'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const T = s.time,
    cross = crossAt(p),
    glad = ease(0.66, 0.72, p),
    slam = Math.max(0, 1 - Math.abs(p - 0.465) / 0.035),
    j = slam * 0.07 + cross * 0.008,
    d = p - 0.445,
    other = p > 0.612 && p < 0.668,
    a = since(s, 'rock'),
    w = s.tall ? 1.7 : 1
  const eye =
    p < 0.31
      ? 0
      : (p < 0.335 ? ease(0.31, 0.33, p) * 1.1 : p > 0.55 && p < 0.6 ? 1.15 : 1) * (1 - blinkAt(T, 1))
  return cam(
    s,
    [
      Math.sin(T * 43) * j,
      Math.sin(T * 37) * j,
      (7.9 - 0.3 * ease(0.3, 0.47, p) - 0.2 * ease(0.8, 1, p)) * w,
    ],
    [s.tall ? 0 : 0.15, s.tall ? 0.2 : 0, 0],
    1.5,
    {
      uA: [ease(0.33, 0.46, p), eye, cross - glad, ease(0.665, 0.78, p)],
      uB: [
        other ? 9 : s.tall ? -0.1 : mix(-1, 0.3, ease(0.72, 0.8, p)) + s.look[0] * 0.15,
        s.tall ? mix(-1, 0.3, ease(0.72, 0.8, p)) : -0.12,
        d > 0 && d < 0.1 ? 0.01 + d * 9.8 : 0,
        s.tall ? 1 : 0,
      ],
      uC: [
        s.rock ?? 0,
        wob(s, 'rock')[0] * 1.3,
        a < 1.6 ? ease(0, 1.6, a) * 6.2832 : 0,
        a < 1.2 ? 0.02 + (a / 1.2) * 0.98 : 0,
      ],
    },
    0.5,
  )
}
