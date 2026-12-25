import { useRef } from 'react'
import { gsap, useGSAP } from '@/animations/gsap'
import { ChapterLink } from '@/components/navigation/chapter-link'
import { useJourney, useJourneyState } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'
import { CHAPTERS } from '@/places'

/** The chapters in the menu. They slide in one after another each time it opens. */
export function ChapterList({ onChoose }: { onChoose: () => void }) {
  const { still } = useJourney()
  const chapter = useJourneyState('chapter')
  const list = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      if (!still) gsap.from('li', { opacity: 0, x: -18, duration: 0.4, stagger: 0.03 })
    },
    { scope: list },
  )

  return (
    <ol ref={list} className="my-2">
      {CHAPTERS.map(({ id, story }) => (
        <li key={id}>
          <ChapterLink
            id={id}
            onLeave={onChoose}
            aria-current={id === chapter || undefined}
            className={cn('font-medium hover:text-primary', id === chapter && 'text-primary')}
          >
            {story.title}
          </ChapterLink>
        </li>
      ))}
    </ol>
  )
}
