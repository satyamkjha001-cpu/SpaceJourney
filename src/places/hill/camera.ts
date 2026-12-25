import { clamp, ease, mix3 } from '@/engine/tools/math'
import { wideHill, GLASS, AXIS } from './telescope'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const w = wideHill(s.tall),
    a = ease(0.14, 0.46, p),
    b = ease(0.42, 0.72, p),
    d = 1.3 * Math.exp(-clamp((p - 0.66) / 0.34) * Math.log(1.3 / 0.05)),
    f = 1 - b
  const ro = mix3(
      mix3(w.ro, s.tall ? [1.35, 0.95, 3.9] : [1.55, 0.95, 2.9], a),
      GLASS.map((x, i) => x + AXIS[i] * d),
      b,
    ),
    ta = mix3(mix3(w.ta, s.tall ? [0.55, 0.85, 0] : [0.62, 0.85, 0], a), GLASS, b)
  ro[0] += (s.mx * 0.5 + Math.sin(s.time * 0.16) * 0.05) * f
  ro[1] += s.my * -0.22 * f + Math.sin(p * Math.PI) * 0.12 * f
  return { uRo: ro, uTa: ta, uZoom: w.z, uLens: 1, uFar: 1, uShift: [0, 0], uPose: [0, 0, 0, 0], uAway: 0 }
}
