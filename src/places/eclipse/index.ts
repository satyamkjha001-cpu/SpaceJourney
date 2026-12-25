import type { Place } from '@/places/types'
import { camera } from './camera'
import { friends } from './friends'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const eclipse: Place = {
  id: 'eclipse',
  length: 2.8,
  story,
  rocket,
  camera,
  friends,
  drawing: { kind: 'toy', glsl, far: 14 },
  sound,
  loudness: 0.92,
  next: { kind: 'clouds', direction: [1, 0.12], colour: [1, 0.8, 0.45] },
}
