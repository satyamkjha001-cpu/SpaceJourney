/** The parts of one place that the engine moves. */
interface PlaceElements {
  root: HTMLElement | null
  caption: HTMLElement | null
  title: HTMLElement | null
  actions: HTMLElement | null
  picture: HTMLElement | null
  lines: (HTMLElement | null)[]
  friends: (HTMLElement | null)[]
}

type Part = Exclude<keyof PlaceElements, 'lines' | 'friends'>
type Ref = (node: HTMLElement | null) => void

/** Page elements that move on every frame. Components hand them over as refs, so React need not render each frame. */
export class Elements {
  canvasHolder: HTMLElement | null = null
  /** gives the page its length */
  space: HTMLElement | null = null
  iris: HTMLElement | null = null
  readonly places: Record<string, PlaceElements>

  constructor(ids: string[]) {
    this.places = Object.fromEntries(
      ids.map((id) => [
        id,
        { root: null, caption: null, title: null, actions: null, picture: null, lines: [], friends: [] },
      ]),
    )
  }

  ref =
    (part: 'canvasHolder' | 'space' | 'iris'): Ref =>
    (node) => {
      this[part] = node
    }

  placeRef =
    (id: string, part: Part): Ref =>
    (node) => {
      this.places[id][part] = node
    }

  itemRef =
    (id: string, list: 'lines' | 'friends', index: number): Ref =>
    (node) => {
      this.places[id][list][index] = node
    }
}
