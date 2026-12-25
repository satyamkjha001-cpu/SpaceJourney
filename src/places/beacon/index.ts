import type { Place } from '@/places/types'
import { camera } from './camera'
import { friends } from './friends'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const beacon: Place = {
  id: 'beacon',
  length: 2,
  story,
  rocket,
  camera,
  friends,
  drawing: { kind: 'toy', glsl, far: 20 },
  sound,
  loudness: 1.42,
  next: { kind: 'clouds', direction: [1, 0.1], colour: [0.8, 0.68, 1] },
}
