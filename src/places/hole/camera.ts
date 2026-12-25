import { ease, mix } from '@/engine/tools/math'
import { cam } from '@/engine/tools/camera'
import { blinkAt, cheer, gulp, since } from '@/engine/tools/reactions'
import { pullAt } from './acting'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const T = s.time,
    pull = pullAt(p),
    sad = ease(0.57, 0.62, p) * (1 - ease(0.76, 0.8, p)),
    joy = ease(0.78, 0.85, p),
    g = gulp(since(s, 'hole')),
    q = cheer(s, 'hole', 0),
    at = ease(0.5, 0.55, p),
    j = pull * 0.045
  const d =
      (mix(8.8, 5.9, ease(0.05, 0.5, p)) + 0.5 * ease(0.55, 0.7, p) - 0.9 * ease(0.86, 1, p)) *
      (s.tall ? 2.05 : 1),
    eye = p < 0.12 ? 0 : p > 0.5 && p < 0.56 ? 1.25 : g > 0.05 ? 1.3 : 1 - blinkAt(T, 1)
  return cam(s, [Math.sin(T * 43) * j, 0.5 + Math.sin(T * 37) * j, d], [0, s.tall ? -0.8 : -0.05, 0], 1.5, {
    uA: [ease(0, 0.4, p), eye, pull, joy - sad],
    uB: [
      mix(-s.mx * 0.7, 0.22, at * (1 - joy)),
      mix(s.look[0], 0.9, at * (1 - joy)),
      mix(s.look[1], 0.25 - sad * 0.7, at * (1 - joy)),
      ease(0.26, 0.58, p) * 1.9,
    ],
    uC: [
      q[0] + Math.sin(T * 9) * 0.035 * pull + joy * Math.sin(T * 4) * 0.03,
      Math.max(g, 0.32 * ease(0.49, 0.53, p) * (1 - ease(0.57, 0.61, p))),
      q[1] + ease(0.26, 0.58, p) * 16,
      Math.min(1, q[2] + joy * 0.35),
    ],
  })
}
