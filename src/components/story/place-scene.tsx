import { Caption } from '@/components/story/caption'
import { FriendButtons } from '@/components/story/friend-buttons'
import { PlacePicture } from '@/components/story/place-picture'
import { useJourney, useJourneyState } from '@/hooks/use-journey'
import type { Place } from '@/places/types'

/** One place: its words, the friends you can tap, and a picture for when live 3D is not running. */
export function PlaceScene({ place }: { place: Place }) {
  const { still, elements } = useJourney()
  const mode = useJourneyState('mode')

  return (
    <>
      {!still && <FriendButtons id={place.id} />}
      <section
        id={place.id}
        ref={elements.placeRef(place.id, 'root')}
        className={still ? 'relative h-svh' : 'pointer-events-none invisible absolute inset-0 z-1'}
      >
        {still && <PlacePicture place={place} />}
        <Caption id={place.id} story={place.story} />
      </section>
      {mode === 'flat' && <PlacePicture place={place} />}
    </>
  )
}
