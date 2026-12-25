import type { SceneState } from './scene-state'
import { clamp } from './tools/math'

/** Turning things with a finger. Let go, and a world swings back until its face looks at you. */
export class Spinning {
  private scene: SceneState
  private speeds = [0, 0, 0]

  constructor(scene: SceneState) {
    this.scene = scene
  }

  dragWorld(world: number, dx: number, dy: number) {
    const { spin, tip } = this.scene
    spin[world] += dx * 0.008
    tip[world] = clamp(tip[world] + dy * 0.005, -0.7, 0.7)
    this.speeds[world] = clamp(dx * 0.4, -6, 6)
  }

  dragShape(dx: number, dy: number) {
    const { turn } = this.scene
    turn[0] += dx * 0.009
    turn[1] = clamp(turn[1] + dy * 0.006, -1.1, 1.1)
  }

  /** A soft spring for every world except the one being held. */
  tick(seconds: number, held: number | null) {
    const { spin, tip } = this.scene
    for (const world of [0, 1, 2]) {
      if (world === held) continue
      this.speeds[world] -= (3.4 * Math.sin(spin[world]) + 1.5 * this.speeds[world]) * seconds
      spin[world] += this.speeds[world] * seconds
      tip[world] *= Math.exp(-seconds * 1.6)
    }
  }
}
