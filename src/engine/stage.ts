import { PLACES } from '@/places'
import { lensAt } from '@/places/hill/telescope'
import { buildDrawings } from './render/drawings'
import { Renderer } from './render/renderer'
import type { Values, View } from './render/types'
import { progressIn, ROUTE, type Stop, type Whereabouts } from './route'
import type { SceneState } from './scene-state'

interface LoadEvents {
  onProgress: (progress: number) => void
  onReady: () => void
  /** the device cannot draw the 3D, now or any more */
  onLost: () => void
}

/** The live 3D: loads it bit by bit, then draws the place you are in. */
export class Stage {
  private scene: SceneState
  private renderer: Renderer | null = null
  private timer = 0

  constructor(scene: SceneState) {
    this.scene = scene
  }

  view(stop: Stop, progress: number): View {
    const { drawing } = stop
    const values = stop.camera(progress, this.scene)
    return [drawing.kind === 'same' ? drawing.as : stop.id, { uT: this.scene.time, ...values }]
  }

  load(holder: HTMLElement | null, { onProgress, onReady, onLost }: LoadEvents) {
    try {
      const canvas = document.createElement('canvas')
      canvas.className = 'size-full'
      this.renderer = Renderer.create(canvas, buildDrawings(PLACES))
      if (this.renderer) holder?.replaceChildren(canvas)
    } catch (error) {
      console.warn(error)
    }
    const { renderer } = this
    if (!renderer) return onLost()
    renderer.onLost = onLost

    let warmed = 0
    const warm = () => {
      if (renderer.dead) return
      if (warmed === ROUTE.length) return onReady()
      try {
        if (!warmed) renderer.warmShared()
        renderer.warm(this.view(ROUTE[warmed++], 0.6))
      } catch (error) {
        return renderer.fail(error)
      }
      this.timer = window.setTimeout(warm)
    }
    const wait = () => {
      const progress = renderer.progress()
      if (renderer.dead) return
      onProgress(progress)
      if (progress < 1) this.timer = window.setTimeout(wait, 30)
      else warm()
    }
    wait()
  }

  destroy() {
    clearTimeout(this.timer)
    this.renderer?.destroy()
    this.renderer = null
  }

  /** Draws this moment. Returns the camera of the place, so that the friends' buttons can follow. */
  draw(
    { stop, next, join }: Whereabouts,
    y: number,
    width: number,
    height: number,
    rocket: Values,
    ms: number,
  ) {
    const from = this.view(stop, progressIn(stop, y))
    const joining = next && join > 0
    const to = joining ? this.view(next, progressIn(next, y)) : null
    this.renderer?.frame(
      width,
      height,
      from,
      to,
      joining ? this.joinValues(stop, from[1], join) : { uMix: 0 },
      rocket,
    )
    this.renderer?.pace(ms)
    return from[1]
  }

  private joinValues({ next }: Stop, camera: Values, amount: number): Values {
    if (next?.kind === 'lens') return { uMix: amount, uKind: 0, uLens: lensAt(camera) }
    if (next?.kind === 'clouds') {
      const length = Math.hypot(...next.direction)
      return { uMix: amount, uKind: 1, uDir: next.direction.map((x) => x / length), uHue: next.colour }
    }
    return { uMix: amount, uKind: 2 }
  }
}
