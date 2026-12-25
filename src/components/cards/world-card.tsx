import { useLayoutEffect, useRef } from 'react'
import { useGSAP } from '@/animations/gsap'
import { useCardMotion } from '@/animations/use-card-motion'
import { wordsIn } from '@/animations/words'
import { Corner, CornerTitle } from '@/components/story/corner'
import { Words } from '@/components/story/words'
import { Button } from '@/components/ui/button'
import { useJourney, useJourneyState } from '@/hooks/use-journey'
import { WORLDS } from '@/places/worlds/worlds'

/** What a world says while you are visiting it. */
export function WorldCard() {
  const { still, visit, leaveWorld, facts, focus } = useJourney()
  const visiting = useJourneyState('visiting')
  const world = useJourneyState('world')
  const asking = useJourneyState('fact') !== null
  const card = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  useCardMotion(card, visiting && !asking, still)
  useGSAP(() => void (visiting && words.current && wordsIn(words.current, { delay: 0.15 })), {
    dependencies: [visiting, world],
  })

  useLayoutEffect(() => {
    if (visiting) next.current?.focus({ preventScroll: true })
    else focus.restore()
  }, [visiting, focus])

  return (
    <Corner
      ref={card}
      id="world"
      role="group"
      aria-label="World"
      className="invisible z-3 w-[min(372px,calc(100vw-40px))] origin-bottom-left"
    >
      <div ref={words}>
        <CornerTitle>
          <Words>{WORLDS[world].name}</Words>
        </CornerTitle>
        <p aria-live="polite" className="max-w-[330px]">
          {visiting && <Words>{WORLDS[world].says}</Words>}
        </p>
      </div>
      <small data-reveal="" className="mt-1.5 block text-base">
        Drag to spin it.
      </small>
      <div data-reveal="" className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 [text-shadow:none]">
        <Button ref={next} onClick={visit.next}>
          Next world
        </Button>
        <Button variant="plain" size="none" onClick={leaveWorld}>
          Back
        </Button>
        <Button variant="soft" onClick={(event) => facts.open('worlds', event.currentTarget)}>
          What is this?
        </Button>
      </div>
    </Corner>
  )
}
