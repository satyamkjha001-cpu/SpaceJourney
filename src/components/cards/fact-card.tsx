import { useLayoutEffect, useRef, useState } from 'react'
import { useCardMotion } from '@/animations/use-card-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { useJourney, useJourneyState } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'

/** "What is this?" The true thing behind a place, and one special fact about it. */
export function FactCard() {
  const { still, facts, focus } = useJourney()
  const fact = useJourneyState('fact')
  const card = useRef<HTMLDivElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  // Keeps the words in place while the card leaves.
  const [last, setLast] = useState(fact)
  if (fact && fact !== last) setLast(fact)

  useCardMotion(card, fact !== null, still)

  useLayoutEffect(() => {
    if (!fact) return focus.restore()
    card.current?.scrollTo(0, 0)
    close.current?.focus({ preventScroll: true })
  }, [fact, focus])

  return (
    <Card
      ref={card}
      id="fact"
      role="dialog"
      aria-labelledby="fact-name"
      aria-describedby="fact-what fact-special"
      className={cn(
        'invisible fixed bottom-19 left-[calc(var(--gutter)-4px)] z-4 max-h-[calc(100dvh-140px)] w-[min(372px,calc(100vw-32px))]',
        'origin-bottom-left gap-0 overflow-auto rounded-3xl bg-card/96 px-5.5 py-4.5 text-[1em] ring-0',
        'phone:bottom-17 phone:left-4 short:bottom-14.5 short:max-h-[calc(100dvh-116px)] short:w-[min(560px,calc(100vw-32px))]',
      )}
    >
      <CardHeader data-reveal="" className="block p-0">
        <CardTitle className="mb-1.5 text-2xl leading-[1.15] font-semibold text-primary">
          <h2 id="fact-name">{last?.name}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2.5 p-0">
        <p id="fact-what" data-reveal="">
          {last?.what}
        </p>
        <p id="fact-special" data-reveal="">
          <strong className="font-semibold text-primary">Special:</strong> {last?.special}
        </p>
      </CardContent>
      <CardFooter data-reveal="" className="mt-3.5 border-0 bg-transparent p-0">
        <Button ref={close} onClick={() => facts.close(true)}>
          Back to the story
        </Button>
      </CardFooter>
    </Card>
  )
}
