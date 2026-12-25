import type { Values } from '@/engine/render/types'
import { project } from '@/engine/tools/camera'

/** Which way the telescope points, and where the middle of its glass is. */
export const AXIS = [0.848, 0.53, 0]
export const GLASS = [0.245 + 0.848 * 1.115, 0.985 + 0.53 * 1.115, 0]

/** The hill seen from far enough away to fit Pip and the telescope. */
export const wideHill = (tall: boolean) =>
  tall
    ? { ro: [1.0, 0.42, 7.6], ta: [0.75, 1.55, 0], z: 1.15 }
    : { ro: [0.75, 0.42, 6.6], ta: [0.55, 1.35, 0], z: 1.5 }

/** The glass on the screen, for the join that opens inside it: [across, up, size]. */
export function lensAt(camera: Values) {
  const { x, y, scale } = project(camera, GLASS)
  return [x, y, 0.0625 * scale]
}
