import { useJourney } from '@/hooks/use-journey'
import { cn } from '@/lib/utils'
import type { Place } from '@/places/types'

const image = (name: string) => `${import.meta.env.BASE_URL}img/${name}.webp`

/** The still picture of a place, with a taller version for phones. */
export function PlacePicture({ place }: { place: Place }) {
  const { still, elements } = useJourney()

  return (
    <>
      <picture
        ref={elements.placeRef(place.id, 'picture')}
        className={cn('pointer-events-none absolute inset-0', !still && 'opacity-0')}
      >
        <source media="(max-aspect-ratio: 1/1)" srcSet={image(`m_${place.id}`)} />
        <img src={image(place.id)} alt={place.story.picture} className="size-full object-cover" />
      </picture>
      {still && <div className="vignette-still absolute inset-0" />}
    </>
  )
}
