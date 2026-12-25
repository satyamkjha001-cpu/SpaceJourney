import type { Place } from '@/places/types'
import { camera } from './camera'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const globe: Place = {
  id: 'globe',
  length: 2,
  story,
  rocket,
  camera,
  drawing: { kind: 'toy', glsl, far: 14 },
  sound,
  loudness: 0.89,
  next: { kind: 'clouds', direction: [0, -1], colour: [0.92, 0.95, 1] },
}
