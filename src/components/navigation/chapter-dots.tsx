import { ChapterLink } from '@/components/navigation/chapter-link'
import { useJourneyState } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'
import { CHAPTERS } from '@/places'

/** The dotted line at the bottom: one dot for every chapter. */
export function ChapterDots() {
  const chapter = useJourneyState('chapter')

  return (
    <nav
      aria-label="Chapters"
      className="fixed inset-x-[calc(var(--gutter)-15px)] bottom-4 z-5 flex h-11 justify-between before:absolute before:inset-x-[15px] before:top-[21px] before:border-t-2 before:border-dotted before:border-white/50"
    >
      {CHAPTERS.map(({ id, story }) => (
        <ChapterLink
          key={id}
          id={id}
          aria-label={story.title}
          aria-current={id === chapter || undefined}
          className="group relative w-7.5 justify-center"
        >
          <i
            className={cn(
              'size-[15px] rounded-full transition-[scale,background-color] duration-300 ease-out motion-reduce:transition-none',
              id === chapter ? 'bg-primary' : 'scale-60 bg-white group-hover:scale-80',
            )}
          />
          <span className="pointer-events-none absolute bottom-9.5 left-1/2 -translate-x-1/2 rounded-xl bg-card px-2.5 py-0.5 text-sm whitespace-nowrap opacity-0 transition-opacity group-first:left-0 group-first:translate-x-0 group-last:right-0 group-last:left-auto group-last:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            {story.title}
          </span>
        </ChapterLink>
      ))}
    </nav>
  )
}
