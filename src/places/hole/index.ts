import type { Place } from '@/places/types'
import { acting } from './acting'
import { camera } from './camera'
import { friends } from './friends'
import { rocket } from './rocket'
import glsl from './shader.glsl?raw'
import { sound } from './sound'
import { story } from './story'

export const hole: Place = {
  id: 'hole',
  length: 4.8,
  rest: 0.1,
  story,
  rocket,
  acting,
  camera,
  friends,
  drawing: { kind: 'toy', glsl, far: 20, steps: 90 },
  sound,
  loudness: 0.89,
  next: { kind: 'swirl' },
}
