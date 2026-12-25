import type { Place } from '@/places/types'
import { acting } from './acting'
import { camera } from './camera'
import { friends } from './friends'
import { withRockSpots } from './positions'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const rocks: Place = {
  id: 'rocks',
  length: 4.2,
  story,
  rocket,
  acting,
  camera,
  friends,
  drawing: { kind: 'toy', glsl: withRockSpots(glsl), far: 30, steps: 90, sharpness: 0.78 },
  sound,
  loudness: 0.64,
  next: { kind: 'clouds', direction: [1, -0.2], colour: [0.95, 0.62, 0.85] },
}
