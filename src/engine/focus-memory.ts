/** Remembers where the keyboard focus was, so that closing a card can put it back. */
export class FocusMemory {
  private element: HTMLElement | null = null

  keep(element: HTMLElement | null | undefined) {
    this.element = element ?? null
  }

  /** Cards call this once they have closed and the button behind them shows again. */
  restore = () => {
    this.element?.focus({ preventScroll: true })
    this.element = null
  }
}
