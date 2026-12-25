import type { Place } from '@/places/types'
import { acting } from './acting'
import { camera } from './camera'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const worlds: Place = {
  id: 'worlds',
  length: 5.4,
  rest: 0.5,
  story,
  rocket,
  acting,
  camera,
  drawing: { kind: 'toy', glsl, far: 30 },
  sound,
  loudness: 0.66,
  next: { kind: 'clouds', direction: [0, -1], colour: [0.62, 0.88, 1] },
}
