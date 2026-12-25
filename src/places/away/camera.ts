import { wideHill } from '../hill/telescope'
import type { Camera } from '@/places/types'

export const camera: Camera = (p, s) => {
  const w = wideHill(s.tall)
  w.ro[2] += 1.2 - p * 1.6
  w.ro[0] += s.mx * 0.5
  return {
    uRo: w.ro,
    uTa: w.ta,
    uZoom: w.z,
    uLens: 0,
    uFar: 0.9,
    uShift: [0, 0],
    uPose: [0, 0, 0, 0],
    uAway: 0.15 + p * 0.85,
  }
}
