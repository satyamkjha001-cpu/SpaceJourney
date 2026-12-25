import { PLACES } from '@/places'
import type { Place } from '@/places/types'
import { clamp } from './tools/math'

/** A place with its start and end along the way, in screens of scrolling. */
export interface Stop extends Place {
  start: number
  end: number
}

/** Every join between two places is this many screens long. */
export const JOIN_LENGTH = 1.15

let at = 0
export const ROUTE: Stop[] = PLACES.map((place) => {
  const start = at
  const end = start + place.length
  at = end + JOIN_LENGTH
  return { ...place, start, end }
})

export const FIRST = ROUTE[0]
export const LAST = ROUTE[ROUTE.length - 1]
/** The whole trip, in screens. */
export const TRIP_LENGTH = LAST.end

export const stopById = (id: string) => ROUTE.find((stop) => stop.id === id)!

/** How far through a place we are, 0 to 1, counting the joins on both sides. */
export function progressIn(stop: Stop, y: number) {
  const from = stop === FIRST ? 0 : stop.start - JOIN_LENGTH
  const to = stop === LAST ? stop.end : stop.end + JOIN_LENGTH
  return clamp((y - from) / (to - from))
}

/** Where to be for a given progress: the opposite of `progressIn`, for places in the middle. */
export const yAtProgress = (stop: Stop, progress: number) =>
  stop.start - JOIN_LENGTH + (stop.length + 2 * JOIN_LENGTH) * progress

export interface Whereabouts {
  stop: Stop
  next?: Stop
  /** 0 to 1 through the join to the next place */
  join: number
  /** whichever of the two fills more of the screen */
  here: Stop
}

/** The place that fills the screen, and how far through it we are. Updated on every frame. */
export interface Now {
  here: Stop
  progress: number
}

export function whereAt(y: number): Whereabouts {
  let i = 0
  while (i < ROUTE.length - 1 && y > ROUTE[i].end + JOIN_LENGTH) i++
  const stop = ROUTE[i]
  const next: Stop | undefined = ROUTE[i + 1]
  const join = next ? clamp((y - stop.end) / JOIN_LENGTH) : 0
  return { stop, next, join, here: next && join > 0.5 ? next : stop }
}

/** The best spot to arrive at in a place. */
export function restingPoint(stop: Stop) {
  if (stop === FIRST) return 0
  if (stop === LAST) return TRIP_LENGTH
  return stop.start + stop.length * (stop.rest ?? 0.25)
}

/** The chapter we are in, counted from the middle of the join before it. */
export function chapterAt(y: number) {
  let chapter = FIRST.id
  for (const stop of ROUTE)
    if (stop.story.title && stop.start - JOIN_LENGTH / 2 <= y + 0.001) chapter = stop.id
  return chapter
}
