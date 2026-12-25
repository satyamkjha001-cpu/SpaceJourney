import { createContext, useContext, useSyncExternalStore } from 'react'
import type { Journey } from '@/engine/journey'
import type { JourneyState } from '@/engine/store'

export const JourneyContext = createContext<Journey | null>(null)

/** The running journey: its actions, and the elements it moves. */
export function useJourney() {
  const journey = useContext(JourneyContext)
  if (!journey) throw new Error('useJourney must be used inside <Story>')
  return journey
}

/** One piece of the journey's state. The component renders again only when that piece changes. */
export function useJourneyState<K extends keyof JourneyState>(key: K): JourneyState[K] {
  const { store } = useJourney()
  return useSyncExternalStore(store.subscribe, () => store.get()[key])
}
