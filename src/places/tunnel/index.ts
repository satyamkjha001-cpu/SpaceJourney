import type { Place } from '@/places/types'
import { camera } from './camera'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const tunnel: Place = {
  id: 'tunnel',
  length: 2.4,
  story,
  rocket,
  camera,
  drawing: { kind: 'toy', glsl, far: 34, steps: 90, sharpness: 0.72 },
  sound,
  loudness: 1.24,
  next: { kind: 'clouds', direction: [0, 1], colour: [1, 0.86, 0.7] },
}
