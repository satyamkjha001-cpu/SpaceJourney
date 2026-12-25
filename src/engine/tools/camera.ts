import type { CameraValues, Values } from '@/engine/render/types'
import type { SceneState } from '@/engine/scene-state'
import { cross, dot, normalize } from './math'

/** A camera at `from`, looking at `to`. It leans a little with the pointer; `lean` says how much. */
export function cam(
  s: SceneState,
  from: number[],
  to: number[],
  zoom: number,
  more: Partial<CameraValues>,
  lean = 1,
): CameraValues {
  return {
    uRo: [from[0] + s.mx * 0.8 * lean, from[1] - s.my * 0.55 * lean, from[2]],
    uTa: to,
    uZoom: zoom,
    uShift: [0, 0],
    uA: [0, 0, 0, 0],
    uB: [0, 0, 0, 0],
    uC: [0, 0, 0, 0],
    ...more,
  }
}

/** Where a point of the scene is on the screen, in screen heights from the middle, and the scale there. */
export function project(camera: Values, point: number[]) {
  const from = camera.uRo as number[]
  const to = camera.uTa as number[]
  const forward = normalize(to.map((x, i) => x - from[i]))
  const side = normalize(cross(forward, [0, 1, 0]))
  const up = cross(side, forward)
  const ray = point.map((x, i) => x - from[i])
  const scale = (camera.uZoom as number) / dot(ray, forward)
  return { x: dot(ray, side) * scale, y: dot(ray, up) * scale, scale }
}

/** The same in pixels from the top left corner, for a ball of the given radius. */
export function onScreen(camera: Values, point: number[], radius: number, width: number, height: number) {
  const { x, y, scale } = project(camera, point)
  return { x: width / 2 + x * height, y: height / 2 - y * height, radius: radius * scale * height }
}
