import type { Place } from '@/places/types'
import { camera } from './camera'
import { friends } from './friends'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const sea: Place = {
  id: 'sea',
  length: 3.4,
  story,
  rocket,
  camera,
  friends,
  drawing: { kind: 'toy', glsl, far: 34, steps: 96, sharpness: 0.86 },
  sound,
  loudness: 0.66,
  next: { kind: 'clouds', direction: [0.15, 1], colour: [0.5, 0.6, 0.95] },
}
