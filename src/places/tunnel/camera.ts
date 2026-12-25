import { ease } from '@/engine/tools/math'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const z = -(p * 26 + s.time * 0.7),
    P = (z: number) => [Math.sin(z * 0.16) * 1.5, Math.cos(z * 0.13) * 0.8],
    a = P(z),
    b = P(z - 4)
  return {
    uRo: [a[0] + s.mx * 0.5, a[1] - s.my * 0.4, z],
    uTa: [b[0], b[1], z - 4],
    uZoom: s.tall ? 0.95 : 1.0,
    uShift: [0, 0],
    uA: [p, ease(0.35, 1, p), 0, 0],
    uB: [0, 0, 0, 0],
  }
}
