import type { SceneState } from '@/engine/scene-state'
import { clamp, ease } from './math'

/** Eyelids: 0 open, 1 shut. `offset` keeps two friends from blinking together. */
export const blinkAt = (time: number, offset = 0) => {
  const beat = (time + offset * 1.7) % 3.9
  const blink = (t: number) => Math.max(0, 1 - Math.abs(t) / 0.085)
  return Math.max(blink(beat - 1.2), (time + offset) % 7.8 > 3.9 ? blink(beat - 1.55) : 0)
}

/** Seconds since a friend was tapped. */
export const since = (s: SceneState, name: string) => s.time - (s.hit[name] ?? -99)

/** A jelly wobble after a tap: [squash, tilt]. */
export const wob = (s: SceneState, name: string) => {
  const age = since(s, name)
  const strength = age < 4 ? Math.exp(-age * 1.7) : 0
  return [Math.sin(age * 13) * 0.13 * strength, Math.sin(age * 8) * 0.26 * strength]
}

/** How open the eyes are. Asleep, a tap wakes them; awake, a tap makes them laugh. */
export const wake = (s: SceneState, name: string, awake: boolean) => {
  const age = since(s, name)
  const open = 1 - blinkAt(s.time)
  if (age < 3) return awake && age < 1.3 ? 0 : open
  return awake ? open : 0
}

/** The shape most reactions share: [wobble, turn, swell, sparkles]. */
export const cheer = (s: SceneState, name: string, turn: number) => {
  const age = since(s, name)
  return [
    wob(s, name)[0],
    ease(0, 2.2, age) * (age < 2.3 ? turn : 0),
    age < 2 ? Math.sin((age / 2) * Math.PI) : 0,
    age < 1.2 ? 0.02 + (age / 1.2) * 0.98 : 0,
  ]
}

/** The whale's jump: [height, tilt, how far up, splash]. */
export const leap = (age: number) => {
  const u = clamp(age / 1.7)
  const up = Math.sin(u * Math.PI)
  const splash = age < 0.9 ? age / 0.9 : age > 1.55 && age < 2.45 ? (age - 1.55) / 0.9 : 0
  return u < 1 || splash
    ? [up * 1.75, Math.cos(u * Math.PI) * 0.75 * Math.min(1, up * 3), up, splash]
    : [0, 0, 0, 0]
}

/** The black hole's mouth: open, then shut. */
export const gulp = (age: number) => ease(0, 0.18, age) * (1 - ease(0.75, 0.95, age))
