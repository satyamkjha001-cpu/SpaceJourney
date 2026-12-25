import type { Place } from '@/places/types'
import { camera } from './camera'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const nova: Place = {
  id: 'nova',
  length: 2,
  story,
  rocket,
  camera,
  drawing: { kind: 'toy', glsl, far: 20 },
  sound,
  loudness: 0.75,
  next: { kind: 'clouds', direction: [1, -0.3], colour: [1, 0.7, 0.72] },
}
