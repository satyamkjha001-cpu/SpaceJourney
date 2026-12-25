import type { Place } from '@/places/types'
import { camera } from './camera'
import { friends } from './friends'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const swirl: Place = {
  id: 'swirl',
  length: 2,
  story,
  rocket,
  camera,
  friends,
  drawing: { kind: 'toy', glsl, far: 16 },
  sound,
  loudness: 1.41,
  next: { kind: 'clouds', direction: [0.1, -1], colour: [1, 0.62, 0.48] },
}
