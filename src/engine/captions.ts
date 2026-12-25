import { gsap } from '@/animations/gsap'
import { MOTION } from '@/animations/settings'
import { wordsIn, wordsOut } from '@/animations/words'
import type { Elements } from './elements'
import { FIRST, LAST, ROUTE, type Stop } from './route'

/** Words arrive a little before their place fills the screen, and leave as the join begins. */
const EARLY = 0.12
const LATE = 0.1

function lineAt(stop: Stop, y: number) {
  const { lines, breaks } = stop.story
  const through = (y - stop.start) / stop.length
  let line = 0
  lines.forEach((_, i) => {
    if (through >= (breaks?.[i] ?? i / lines.length)) line = i
  })
  return line
}

/**
 * Shows one line of the story at a time. The scroll only chooses the line; the words then move at their own pace,
 * so they always finish and are never left half visible.
 */
export class Captions {
  private elements: Elements
  private stop: Stop | null = null
  private line = 0
  private lastY = 0
  /** what is on its way out. Only one at a time, so that fast scrolling never piles up words */
  private leaving: gsap.core.Tween | null = null

  constructor(elements: Elements) {
    this.elements = elements
  }

  update(y: number) {
    const direction = y < this.lastY ? -1 : 1
    this.lastY = y
    const stop =
      ROUTE.find((s) => (s === FIRST || y > s.start - EARLY) && (s === LAST || y < s.end + LATE)) ?? null
    if (stop !== this.stop) {
      this.hide(direction)
      if (stop) this.show(stop, lineAt(stop, y), direction)
    } else if (stop) {
      const line = lineAt(stop, y)
      if (line !== this.line) this.changeLine(stop, line, direction)
    }
  }

  private show(stop: Stop, line: number, direction: number) {
    const { root, caption, title, actions, lines } = this.elements.places[stop.id]
    if (!root || !caption) return
    this.stop = stop
    this.line = line
    if (this.leaving?.targets().includes(caption)) this.leaving.kill()
    root.style.visibility = 'visible'
    gsap.set(caption, { autoAlpha: 1, y: 0 })
    if (title) wordsIn(title, { direction })
    lines.forEach((element, i) => {
      if (!element) return
      if (i === line) wordsIn(element, { delay: title ? 0.12 : 0, direction })
      else {
        gsap.killTweensOf(element)
        gsap.set(element, { autoAlpha: 0 })
      }
    })
    if (actions) {
      const { duration, ease } = MOTION.words.in
      gsap.fromTo(
        actions.children,
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, duration, ease, delay: 0.25, stagger: 0.07, clearProps: 'scale' },
      )
    }
  }

  private changeLine(stop: Stop, line: number, direction: number) {
    const { lines } = this.elements.places[stop.id]
    const before = lines[this.line]
    const after = lines[line]
    this.line = line
    this.leaving?.progress(1)
    if (before) this.leaving = wordsOut(before, direction)
    if (after) wordsIn(after, { delay: MOTION.words.out.duration * 0.6, direction })
  }

  hide(direction = 1) {
    if (!this.stop) return
    const { root, caption } = this.elements.places[this.stop.id]
    this.stop = null
    if (!root || !caption) return
    const { duration, rise, ease } = MOTION.words.out
    this.leaving?.progress(1)
    this.leaving = gsap.to(caption, {
      autoAlpha: 0,
      y: -rise * direction,
      duration,
      ease,
      onComplete: () => void (root.style.visibility = 'hidden'),
    })
  }

  stopAll() {
    for (const { caption, title, actions, lines } of Object.values(this.elements.places)) {
      gsap.killTweensOf([caption, title, ...lines, ...(actions?.children ?? [])].filter(Boolean))
      if (caption) gsap.killTweensOf(caption.querySelectorAll('[data-word]'))
    }
    this.stop = null
  }
}
