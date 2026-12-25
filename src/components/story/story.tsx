import { useEffect, useState } from 'react'
import { FactCard } from '@/components/cards/fact-card'
import { WorldCard } from '@/components/cards/world-card'
import { ChapterDots } from '@/components/navigation/chapter-dots'
import { SiteHeader } from '@/components/navigation/site-header'
import { PlaceScene } from '@/components/story/place-scene'
import { ScrollCue } from '@/components/story/scroll-cue'
import { Iris } from '@/components/transitions/iris'
import { LoadingScreen } from '@/components/transitions/loading-screen'
import { Journey } from '@/engine/journey'
import { JourneyContext } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'
import { PLACES } from '@/places'

/** The whole site: a fixed stage that the scroll flies through, or stacked pages when motion is turned off. */
export function Story({ still }: { still: boolean }) {
  const [journey] = useState(() => new Journey(still))
  useEffect(() => journey.start(), [journey])

  return (
    <JourneyContext value={journey}>
      <SiteHeader />
      <main
        id="stage"
        onPointerDown={still ? undefined : journey.pointer.down}
        className={cn(!still && 'fixed inset-0 touch-pan-y overflow-hidden select-none')}
      >
        {!still && (
          <div
            ref={journey.elements.ref('canvasHolder')}
            role="img"
            aria-label="A child flies a toy rocket through a cartoon universe"
            className="absolute inset-0"
          />
        )}
        {PLACES.map((place) => (
          <PlaceScene key={place.id} place={place} />
        ))}
        {!still && (
          <>
            <WorldCard />
            <ScrollCue />
            <div className="vignette pointer-events-none absolute inset-0" />
          </>
        )}
      </main>
      <ChapterDots />
      {/* gives the page its length */}
      <div ref={journey.elements.ref('space')} />
      <FactCard />
      {!still && (
        <>
          <Iris />
          <LoadingScreen />
        </>
      )}
    </JourneyContext>
  )
}
