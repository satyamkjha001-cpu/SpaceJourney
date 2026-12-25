import { useJourney } from '@/hooks/use-journey'

/** The cartoon circle that closes over one chapter and opens on another. `engine/travel.ts` plays it. */
export function Iris() {
  const { elements } = useJourney()
  return (
    <div
      ref={elements.ref('iris')}
      className="iris pointer-events-none invisible fixed inset-0 z-4 bg-card"
    />
  )
}
