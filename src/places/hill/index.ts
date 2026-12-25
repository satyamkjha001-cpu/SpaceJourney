import type { Place } from '@/places/types'
import { camera } from './camera'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const hill: Place = {
  id: 'hill',
  length: 3.2,
  story,
  rocket,
  camera,
  drawing: { kind: 'whole', glsl },
  sound,
  loudness: 1.07,
  next: { kind: 'lens' },
}
