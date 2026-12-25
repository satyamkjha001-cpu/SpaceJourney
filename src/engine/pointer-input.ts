import type { PointerEvent as ReactPointerEvent } from 'react'
import { gsap } from '@/animations/gsap'
import type { Now } from './route'
import type { SceneState } from './scene-state'
import type { Spinning } from './spinning'
import type { Travel } from './travel'
import type { WorldVisit } from './world-visit'

/** A press that moves less than this, in pixels, is a tap. */
const TAP = 8

interface Needs {
  scene: SceneState
  travel: Travel
  spinning: Spinning
  visit: WorldVisit
  now: Now
  onTap: (x: number, y: number) => void
}

/** Mouse and finger: looking around, spinning things, and tapping them. */
export class PointerInput {
  private needs: Needs
  private drag: { x: number; y: number; distance: number } | null = null

  constructor(needs: Needs) {
    this.needs = needs
  }

  get dragging() {
    return this.drag !== null
  }

  listen(signal: AbortSignal) {
    addEventListener('pointermove', this.move, { signal })
    addEventListener('pointerup', this.up, { signal })
    addEventListener('pointercancel', () => (this.drag = null), { signal })
  }

  /** The stage calls this; only the worlds and the shapeless friend can be turned. */
  down = ({ target, clientX, clientY }: ReactPointerEvent) => {
    const { id } = this.needs.now.here
    if ((target as Element).closest('button') || (id !== 'worlds' && id !== 'blob')) return
    this.drag = { x: clientX, y: clientY, distance: 0 }
  }

  private move = ({ clientX, clientY }: PointerEvent) => {
    const { scene, travel, spinning, visit, now } = this.needs
    gsap.to(scene, {
      mx: (clientX / travel.width) * 2 - 1,
      my: (clientY / travel.height) * 2 - 1,
      duration: 0.9,
      ease: 'power3.out',
    })
    const { drag } = this
    if (!drag) return
    const [dx, dy] = [clientX - drag.x, clientY - drag.y]
    drag.x = clientX
    drag.y = clientY
    drag.distance += Math.abs(dx) + Math.abs(dy)
    if (now.here.id === 'worlds') spinning.dragWorld(visit.nearest, dx, dy)
    else spinning.dragShape(dx, dy)
  }

  private up = () => {
    const { drag } = this
    this.drag = null
    if (drag && drag.distance < TAP) this.needs.onTap(drag.x, drag.y)
  }
}
