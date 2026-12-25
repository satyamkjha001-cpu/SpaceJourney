import { away } from './away'
import { beacon } from './beacon'
import { blob } from './blob'
import { comet } from './comet'
import { eclipse } from './eclipse'
import { fall } from './fall'
import { globe } from './globe'
import { hill } from './hill'
import { hole } from './hole'
import { home } from './home'
import { nova } from './nova'
import { rocks } from './rocks'
import { sea } from './sea'
import { shower } from './shower'
import { swirl } from './swirl'
import { tunnel } from './tunnel'
import { worlds } from './worlds'
import type { Place } from './types'

/** The story, in order. To move, add or remove a place, change this list. */
export const PLACES: Place[] = [
  hill,
  eclipse,
  shower,
  rocks,
  swirl,
  fall,
  comet,
  worlds,
  sea,
  away,
  hole,
  nova,
  blob,
  beacon,
  tunnel,
  globe,
  home,
]

/** Places with a title get a dot and a line in the chapter list. */
export const CHAPTERS = PLACES.filter((place) => place.story.title)
