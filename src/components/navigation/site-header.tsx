import { ChapterLink } from '@/components/navigation/chapter-link'
import { ChaptersDialog } from '@/components/navigation/chapters-dialog'
import { Button } from '@/components/ui/button'
import { useJourney, useJourneyState } from '@/hooks/use-journey'
import { PLACES } from '@/places'

export function SiteHeader() {
  const { toggleSound } = useJourney()
  const sound = useJourneyState('sound')

  return (
    <header className="night-shadow fixed inset-x-0 top-0 z-5 flex items-center gap-6.5 px-(--gutter) py-3.5 text-base font-medium">
      <ChapterLink id={PLACES[0].id} className="mr-auto text-[22px] font-semibold">
        SpaceJourney
      </ChapterLink>
      <Button variant="plain" size="none" aria-pressed={sound} onClick={toggleSound}>
        {sound ? 'Sound off' : 'Sound on'}
      </Button>
      <ChaptersDialog />
    </header>
  )
}
