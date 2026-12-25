import type { Elements } from './elements'
import type { Whereabouts } from './route'
import { ease } from './tools/math'

/** Without live 3D: fades from one still picture to the next. */
export function showPictures(elements: Elements, { stop, next, join }: Whereabouts) {
  for (const id in elements.places) {
    const { picture } = elements.places[id]
    if (!picture) continue
    const opacity = id === stop.id ? 1 : id === next?.id ? ease(0.3, 0.7, join) : 0
    picture.style.opacity = String(opacity)
  }
}
