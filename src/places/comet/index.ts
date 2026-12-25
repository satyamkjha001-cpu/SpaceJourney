import type { Place } from '@/places/types'
import { camera } from './camera'
import { friends } from './friends'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const comet: Place = {
  id: 'comet',
  length: 2,
  story,
  rocket,
  camera,
  friends,
  drawing: { kind: 'toy', glsl, far: 22 },
  sound,
  loudness: 1.62,
  next: { kind: 'clouds', direction: [1, 0], colour: [0.66, 0.8, 1] },
}
