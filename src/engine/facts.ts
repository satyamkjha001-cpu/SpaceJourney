import { WORLDS } from '@/places/worlds/worlds'
import type { FocusMemory } from './focus-memory'
import { stopById } from './route'
import type { Store } from './store'
import type { WorldVisit } from './world-visit'

interface Needs {
  store: Store
  focus: FocusMemory
  visit: WorldVisit
  react: (sound: string) => void
}

/** Opens and closes the "What is this?" card. */
export class Facts {
  private needs: Needs
  private opener: HTMLElement | null = null
  private scrolledTo = 0

  constructor(needs: Needs) {
    this.needs = needs
  }

  open = (id: string, opener: HTMLElement) => {
    this.opener = opener
    this.scrolledTo = scrollY
    this.needs.store.set({ fact: this.factOf(id) })
    this.needs.react('world')
  }

  private factOf(id: string) {
    const { store, visit } = this.needs
    // The still picture shows the storm world, so without live 3D the story's own fact is the right one.
    if (id === 'worlds' && (visit.visiting || store.get().mode === 'live')) return WORLDS[visit.nearest].fact
    return stopById(id).story.fact
  }

  /** `focus` puts the keyboard focus back on the button that opened the card. */
  close = (focus: boolean) => {
    if (!this.needs.store.get().fact) return
    this.needs.focus.keep(focus ? this.opener : null)
    this.needs.store.set({ fact: null })
  }

  /** Scrolling on closes the card. */
  onScroll = () => {
    if (Math.abs(scrollY - this.scrolledTo) > innerHeight * 0.3) this.close(false)
  }
}
