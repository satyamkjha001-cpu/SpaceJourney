import type { RocketPath } from '@/places/types'
import type { Values } from './render/types'
import { JOIN_LENGTH, ROUTE, type Stop } from './route'
import type { SceneState } from './scene-state'
import { blinkAt } from './tools/reactions'
import { clamp } from './tools/math'
import { smoothPath, type PathPoint } from './tools/smooth-path'

type Shape = keyof RocketPath
const outOfSight = (stop: Stop, shape: Shape) => stop.rocket[shape].every((key) => key.size === 0)

/** One continuous flight: the rocket meets every join in the middle of the screen, then drifts to its place. */
function wholeFlight(shape: Shape) {
  const tall = shape === 'tall'
  const points: PathPoint[] = []
  ROUTE.forEach((stop, i) => {
    if (i > 0) {
      const tiny = outOfSight(ROUTE[i - 1], shape) || outOfSight(stop, shape)
      const size = tiny ? 0.012 : tall ? 0.085 : 0.13
      // It leaves the telescope flying towards you, and crosses every other join facing right.
      points.push({
        at: stop.start - JOIN_LENGTH / 2,
        values: [0, tall ? 0.02 : 0, size, i === 1 ? 0.9 : 0.45],
      })
    }
    for (const { at, across, up, size, facing } of stop.rocket[shape])
      points.push({ at: stop.start + stop.length * at, values: [across, up, size, facing] })
  })
  return smoothPath(points)
}

const FLIGHTS = { wide: wholeFlight('wide'), tall: wholeFlight('tall') }

interface Moment {
  y: number
  /** how fast the visitor scrolls, in screens per second */
  scrollSpeed: number
  here: Stop
  progress: number
  scene: SceneState
  /** width over height */
  ratio: number
}

/** Everything the rocket's drawing needs: uP place and size, uR turn, uF flame, blink, wave and glance. */
export function rocketAt({ y, scrollSpeed, here, progress, scene, ratio }: Moment): Values {
  const { values, speeds } = FLIGHTS[scene.tall ? 'tall' : 'wide'](y)
  const [across, up, size, facing] = values
  const { time } = scene
  const { wave = 0, tremble = 0, pull = 0 } = here.acting?.(progress) ?? {}

  const gliding = clamp(Math.hypot(speeds[0] * 0.8, speeds[1] * 1.5))
  const thrust = clamp(gliding * 0.5 + Math.abs(scrollSpeed) * 0.45)
  const shake = (pull + tremble * 0.45) * 0.004
  // Now and then Pip waves at you, but not when there is something to hold on to.
  const idleWave = (Math.max(0, Math.sin(time * 0.45) - 0.72) / 0.28) * (1 - thrust) * (1 - pull)
  const nose = Math.cos(facing) < 0 ? -1 : 1

  return {
    uP: [
      across * ratio * 0.5 + Math.sin(time * 0.7) * 0.008 + shake * Math.sin(time * 39),
      up + Math.sin(time * 1.3) * 0.012 + shake * Math.sin(time * 33),
      Math.max(0, size) * (1 - scene.visit),
      0,
    ],
    uR: [
      facing + Math.sin(time * 0.5) * 0.08,
      0.1 + Math.sin(time * 0.9) * 0.05,
      clamp(speeds[1] * 0.7, -0.35, 0.35) * nose + Math.sin(time * 1.1) * 0.04,
      0,
    ],
    uF: [
      Math.max(0.35 + thrust * 0.65, pull * 1.25),
      blinkAt(time, 1),
      Math.max(clamp(wave), idleWave),
      clamp(1.57 - facing, -0.9, 0.9) * 0.42,
    ],
  }
}
