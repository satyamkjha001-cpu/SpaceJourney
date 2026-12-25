import { CaptionActions } from '@/components/story/caption-actions'
import { Corner, CornerTitle } from '@/components/story/corner'
import { Words } from '@/components/story/words'
import { useJourney, useJourneyState } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'
import type { Story } from '@/places/types'

/** The words of one place. `engine/captions.ts` decides which line shows. */
export function Caption({ id, story }: { id: string; story: Story }) {
  const { still, elements } = useJourney()
  const visiting = useJourneyState('visiting')
  const asking = useJourneyState('fact') !== null

  return (
    <Corner
      ref={elements.placeRef(id, 'caption')}
      className={cn(
        'z-1 w-[min(330px,calc(100vw-40px))]',
        (visiting || (asking && !still)) && 'invisible! opacity-0!',
      )}
    >
      {story.title && (
        <CornerTitle level={id === 'eclipse' ? 'h1' : 'h2'} ref={elements.placeRef(id, 'title')}>
          <Words>{story.title}</Words>
        </CornerTitle>
      )}
      <div className={still ? 'space-y-1.5' : 'grid'}>
        {story.lines.map((line, index) => (
          <p
            key={line}
            ref={elements.itemRef(id, 'lines', index)}
            className={cn('text-pretty', !still && 'col-start-1 row-start-1 self-start')}
          >
            <Words>{line}</Words>
          </p>
        ))}
      </div>
      <CaptionActions id={id} action={story.action} />
    </Corner>
  )
}
