import type { Place } from '@/places/types'
import { acting } from './acting'
import { camera } from './camera'
import { friends } from './friends'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const fall: Place = {
  id: 'fall',
  length: 4.6,
  rest: 0.1,
  story,
  rocket,
  acting,
  camera,
  friends,
  drawing: { kind: 'toy', glsl, far: 24 },
  sound,
  loudness: 0.78,
  next: { kind: 'clouds', direction: [0.9, 0.44], colour: [0.6, 0.82, 1] },
}
