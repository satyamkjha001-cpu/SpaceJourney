import type { Place } from '@/places/types'
import { camera } from './camera'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const blob: Place = {
  id: 'blob',
  length: 2.8,
  story,
  rocket,
  camera,
  drawing: { kind: 'toy', glsl, far: 20 },
  sound,
  loudness: 0.75,
  next: { kind: 'clouds', direction: [0.2, -1], colour: [0.55, 0.88, 0.85] },
}
