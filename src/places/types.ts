import type { Band } from '@/audio/band'
import type { CameraValues, Values } from '@/engine/render/types'
import type { SceneState } from '@/engine/scene-state'

/** The words of a place. */
export interface Story {
  /** places with a title are chapters */
  title?: string
  /** the story, one line at a time */
  lines: string[]
  /** when each line starts, 0 to 1 through the place. Evenly spread when left out */
  breaks?: number[]
  /** the yellow button */
  action?: { label: string; stillLabel?: string; does: 'visitWorld' | 'reshape' | 'sayHello' }
  /** the "What is this?" card */
  fact: Fact
  /** describes the still picture, for versions without live 3D */
  picture: string
}

export interface Fact {
  name: string
  what: string
  special: string
}

/** The rocket at one moment. It glides smoothly from each key to the next. */
export interface RocketKey {
  /** when, 0 to 1 through the place */
  at: number
  /** -1 is the left edge of the screen, 0 the middle, 1 the right edge */
  across: number
  /** in screen heights from the middle; positive is up */
  up: number
  /** in screen heights */
  size: number
  /** 0.4 faces right, 2.6 faces left, -1 flies away from you */
  facing: number
}

/** One flight for wide screens and one for tall screens such as phones. */
export interface RocketPath {
  wide: RocketKey[]
  tall: RocketKey[]
}

/** What Pip and the rocket do besides flying, each 0 to 1. */
export interface Acting {
  wave?: number
  tremble?: number
  /** pulled hard, with the flame at full */
  pull?: number
}

/**
 * Where the camera is and what the drawing should show.
 * `p` runs from 0 to 1 through the place, counting the joins on both sides.
 */
export type Camera = (p: number, s: SceneState) => CameraValues

/** Someone you can tap: a name for the reaction, a label for screen readers, where they are and how big. */
export interface Friend {
  key: string
  label: string
  spot: number[]
  radius: number
}

/** Starts a place's sounds on its own little orchestra. */
export type PlaceSound = (k: Band) => void

export type Drawing =
  /** uses the shared toy sky, light and faces. `far` and `steps` are how far and how carefully it looks */
  | { kind: 'toy'; glsl: string; far?: number; steps?: number; sharpness?: number }
  /** draws everything itself */
  | { kind: 'whole'; glsl: string; sharpness?: number }
  /** uses another place's drawing */
  | { kind: 'same'; as: string }

/** How a place opens into the next one. */
export type Join =
  { kind: 'lens' } | { kind: 'clouds'; direction: number[]; colour: number[] } | { kind: 'swirl' }

export interface Place {
  id: string
  /** how long it lasts, in screens of scrolling */
  length: number
  /** where the chapter menu arrives, 0 to 1 through the place. 0.25 when left out */
  rest?: number
  story: Story
  rocket: RocketPath
  acting?: (p: number) => Acting
  camera: Camera
  friends?: (camera: Values) => Friend[]
  drawing: Drawing
  sound: PlaceSound
  /** evens out the places, so that none is louder than the next */
  loudness: number
  next?: Join
}
