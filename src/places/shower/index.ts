import type { Place } from '@/places/types'
import { camera } from './camera'
import { friends } from './friends'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const shower: Place = {
  id: 'shower',
  length: 2,
  story,
  rocket,
  camera,
  friends,
  drawing: { kind: 'toy', glsl, far: 20 },
  sound,
  loudness: 2.41,
  next: { kind: 'clouds', direction: [0.35, 0.94], colour: [0.62, 0.66, 1] },
}
