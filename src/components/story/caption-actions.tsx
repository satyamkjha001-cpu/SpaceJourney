import { Button } from '@/components/ui/button'
import { useJourney } from '@/hooks/use-journey'
import type { Story } from '@/places/types'

/** The buttons under the words: the place's own action, and "What is this?". */
export function CaptionActions({ id, action }: { id: string; action: Story['action'] }) {
  const journey = useJourney()
  const { still, elements } = journey
  const label = still ? action?.stillLabel : action?.label

  return (
    <div ref={elements.placeRef(id, 'actions')} className="mt-3 flex flex-wrap gap-2.5 [text-shadow:none]">
      {action && label && <Button onClick={journey[action.does]}>{label}</Button>}
      <Button variant="soft" onClick={(event) => journey.facts.open(id, event.currentTarget)}>
        What is this?
      </Button>
    </div>
  )
}
