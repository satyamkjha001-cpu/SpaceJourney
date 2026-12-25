import { ease, mix3 } from '@/engine/tools/math'
import { blinkAt } from '@/engine/tools/reactions'
import { wideHill } from '../hill/telescope'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const w = wideHill(s.tall),
    q = ease(0.12, 0.42, p),
    k = ease(0.22, 0.44, p) * (1 - s.back),
    g = q * (1 - s.back)
  w.ro[2] += 1.8 * (1 - s.back)
  const ro = mix3(w.ro, s.tall ? [0.4, 0.75, 5.4] : [0.55, 0.8, 4.7], g),
    ta = mix3(w.ta, s.tall ? [0.36, 1.0, 0] : [0.35, 0.92, 0], g)
  ro[0] += s.mx * 0.5 + Math.sin(s.time * 0.16) * 0.05 * s.back
  ro[1] += s.my * -0.2
  return {
    uRo: ro,
    uTa: ta,
    uZoom: w.z,
    uLens: 1,
    uFar: 1,
    uShift: [0, 0],
    uPose: [Math.atan2(ro[2], ro[0] + 0.08) * k, k, s.wave * k, blinkAt(s.time)],
    uAway: 0,
  }
}
