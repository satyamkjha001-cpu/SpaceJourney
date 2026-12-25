import { gsap } from '@/animations/gsap'
import { MOTION } from '@/animations/settings'
import { WORLDS } from '@/places/worlds/worlds'
import type { FocusMemory } from './focus-memory'
import { stopById, yAtProgress, type Now } from './route'
import type { SceneState } from './scene-state'
import type { Store } from './store'
import { clamp } from './tools/math'
import type { Travel } from './travel'

interface Needs {
  scene: SceneState
  store: Store
  travel: Travel
  focus: FocusMemory
  now: Now
  react: (sound: string) => void
}

/** Flying up to one of the three worlds, on to the next, and back to the story. */
export class WorldVisit {
  private needs: Needs
  /** where the page was scrolled to when the visit began */
  private scrolledTo = 0

  constructor(needs: Needs) {
    this.needs = needs
  }

  get visiting() {
    return this.needs.store.get().visiting
  }

  /** The world being visited, or else the one the camera is passing. */
  get nearest() {
    if (this.visiting) return this.needs.scene.world
    return Math.round(clamp((this.needs.now.progress - 0.2) / 0.6) * 2)
  }

  start = () => {
    const { scene } = this.needs
    const world = this.nearest
    this.scrolledTo = scrollY
    // Straight to this world, instead of past the others.
    if (scene.visit < 0.05) scene.worldAt = world
    this.flyTo(world)
  }

  next = () => this.flyTo((this.needs.scene.world + 1) % WORLDS.length)

  private flyTo(world: number) {
    const { scene, store, react } = this.needs
    scene.world = world
    gsap.to(scene, { visit: 1, worldAt: world, ...MOTION.visit })
    store.set({ world, visiting: true })
    react('world')
  }

  /** The story goes on from the world you visited last. `opener` gets the keyboard focus back. */
  leave = (opener?: HTMLElement | null) => {
    if (!this.visiting) return
    const { scene, store, travel, focus } = this.needs
    focus.keep(opener)
    store.set({ visiting: false, fact: null })
    gsap.to(scene, { visit: 0, ...MOTION.visit })
    if (!this.scrolledAway) travel.moveTo(yAtProgress(stopById('worlds'), 0.2 + 0.3 * scene.world))
  }

  private get scrolledAway() {
    return Math.abs(scrollY - this.scrolledTo) > this.needs.travel.height * 0.3
  }

  /** Scrolling on ends the visit. */
  tick() {
    if (this.visiting && (this.scrolledAway || this.needs.now.here.id !== 'worlds')) this.leave()
  }
}
