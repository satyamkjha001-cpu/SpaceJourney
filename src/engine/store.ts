import type { Fact } from '@/places/types'

/** What React draws from. Everything that changes on every frame stays out of here. */
export interface JourneyState {
  /** still: a picture book. flat: pictures that follow the scroll. live: real-time 3D */
  mode: 'loading' | 'live' | 'flat' | 'still'
  /** how much is loaded, 0 to 1 */
  progress: number
  /** true once the loading screen may go */
  lit: boolean
  chapter: string
  visiting: boolean
  world: number
  fact: Fact | null
  sound: boolean
}

/** A tiny store: the engine writes, React listens. */
export class Store {
  private state: JourneyState
  private listeners = new Set<() => void>()

  constructor(state: JourneyState) {
    this.state = state
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => void this.listeners.delete(listener)
  }

  get = () => this.state

  set(change: Partial<JourneyState>) {
    this.state = { ...this.state, ...change }
    this.listeners.forEach((listener) => listener())
  }
}
